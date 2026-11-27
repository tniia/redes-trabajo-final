import { crearPares } from '../../assets/pares.js';

const iniciar = document.querySelector('#iniciar-video');
const detener = document.querySelector('#detener-video');
const estado = document.querySelector('#estado-video');
const video = document.querySelector('#recepcion-video');
const canvas = document.querySelector('#origen-video');
const stun = document.querySelector('#datos-stun');
const rtp = document.querySelector('#datos-rtp');
const rtcp = document.querySelector('#datos-rtcp');
let sesion;

function dibujarPatron(contexto, tiempo) {
  contexto.fillStyle = '#102838';
  contexto.fillRect(0, 0, canvas.width, canvas.height);
  const desplazamiento = (tiempo / 18) % (canvas.width + 120) - 60;
  contexto.fillStyle = '#80ecca';
  contexto.fillRect(desplazamiento, 65, 60, 60);
  contexto.fillStyle = '#e8f8f3';
  contexto.font = '19px monospace';
  contexto.fillText('VIDEO DE PRUEBA', 18, 34);
}

function finalizar() {
  if (!sesion) return;
  const prueba = sesion;
  sesion = null;
  clearInterval(prueba.dibujo);
  clearTimeout(prueba.muestreo);
  prueba.flujo.getTracks().forEach((pista) => pista.stop());
  prueba.pares.cerrar();
  video.srcObject = null;
  iniciar.disabled = false;
  detener.disabled = true;
}

async function leerEstadisticas(prueba) {
  if (sesion !== prueba) return;

  try {
    const reportes = await prueba.pares.emisor.getStats();
    if (sesion !== prueba) return;
    const valores = [...reportes.values()];
    const transporte = valores.find((fila) => fila.type === 'transport' && fila.selectedCandidatePairId);
    const par = reportes.get(transporte?.selectedCandidatePairId);
    if (par && Number.isFinite(par.responsesReceived)) {
      const candidato = reportes.get(par.localCandidateId);
      stun.textContent = [
        `Par ICE: ${par.state}`,
        `Solicitudes STUN: ${par.requestsSent ?? 'sin dato'}`,
        `Respuestas STUN: ${par.responsesReceived}`,
        `Transporte del candidato: ${candidato?.protocol ?? 'sin dato'}`,
      ].join('\n');
    }

    const flujo = valores.find((fila) => fila.type === 'outbound-rtp' && fila.kind === 'video');
    if (flujo) {
      const anterior = prueba.lecturaAnterior;
      const incremento = anterior?.id === flujo.id ? flujo.packetsSent - anterior.packetsSent : 0;
      rtp.textContent = [
        `SSRC: ${flujo.ssrc}`,
        `Paquetes enviados: ${flujo.packetsSent}`,
        `Paquetes desde la lectura anterior: ${incremento}`,
      ].join('\n');
      prueba.lecturaAnterior = flujo;

      const informe = valores.find((fila) => fila.type === 'remote-inbound-rtp' && fila.localId === flujo.id);
      if (informe && Number.isFinite(informe.roundTripTime)) {
        rtcp.textContent = [
          `SSRC: ${informe.ssrc}`,
          `Ida y vuelta (RTT): ${(informe.roundTripTime * 1000).toFixed(1)} ms`,
          `Mediciones RTT: ${informe.roundTripTimeMeasurements ?? 'sin dato'}`,
        ].join('\n');
      }
    }

    prueba.muestreo = setTimeout(() => leerEstadisticas(prueba), 1000);
  } catch (error) {
    if (sesion !== prueba) return;
    finalizar();
    estado.textContent = `No se pudieron leer las estadísticas: ${error.message}`;
  }
}

iniciar.addEventListener('click', async () => {
  iniciar.disabled = true;
  estado.textContent = 'Conectando los pares WebRTC…';
  [stun, rtp, rtcp].forEach((salida) => { salida.textContent = 'Esperando la primera medición…'; });
  let prueba;

  try {
    const contexto = canvas.getContext('2d');
    dibujarPatron(contexto, 0);
    const flujo = canvas.captureStream(10);
    try {
      prueba = { flujo, pares: crearPares() };
    } catch (error) {
      flujo.getTracks().forEach((pista) => pista.stop());
      throw error;
    }
    sesion = prueba;
    detener.disabled = false;
    prueba.dibujo = setInterval(() => dibujarPatron(contexto, performance.now()), 100);
    const { emisor, receptor } = prueba.pares;
    receptor.addEventListener('track', ({ streams }) => {
      if (sesion === prueba) video.srcObject = streams[0];
    });
    emisor.addTrack(flujo.getVideoTracks()[0], flujo);

    await prueba.pares.conectar();
    if (sesion !== prueba) return;
    estado.textContent = 'Sesión activa. Las lecturas se actualizan cada segundo.';
    leerEstadisticas(prueba);
  } catch (error) {
    if (prueba && sesion !== prueba) return;
    if (prueba) finalizar();
    iniciar.disabled = false;
    estado.textContent = `No se pudo iniciar la sesión: ${error.message}`;
  }
});

detener.addEventListener('click', () => {
  finalizar();
  estado.textContent = 'Sesión detenida. Las últimas lecturas siguen disponibles.';
});

window.addEventListener('pagehide', finalizar);
