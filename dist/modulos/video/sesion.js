import { crearPares } from '../../assets/pares.js';

const formulario = document.querySelector('#formulario-turn');
const usarTurn = document.querySelector('#usar-turn');
const camposTurn = document.querySelector('#campos-turn');
const entradaUrlTurn = document.querySelector('#turn-url');
const entradaUsuarioTurn = document.querySelector('#turn-usuario');
const entradaCredencialTurn = document.querySelector('#turn-credencial');
const iniciar = document.querySelector('#iniciar-video');
const detener = document.querySelector('#detener-video');
const estado = document.querySelector('#estado-video');
const video = document.querySelector('#recepcion-video');
const canvas = document.querySelector('#origen-video');
const stun = document.querySelector('#datos-stun');
const rtp = document.querySelector('#datos-rtp');
const rtcp = document.querySelector('#datos-rtcp');
const turn = document.querySelector('#datos-turn');
let sesion;

function actualizarVisibilidadTurn() {
  if (!usarTurn || !camposTurn) return;
  const activo = usarTurn.checked;
  camposTurn.hidden = !activo;
  if (entradaUrlTurn) {
    entradaUrlTurn.required = activo;
    if (!activo) entradaUrlTurn.removeAttribute('aria-invalid');
  }
}

usarTurn?.addEventListener('change', actualizarVisibilidadTurn);
entradaUrlTurn?.addEventListener('input', () => {
  entradaUrlTurn.removeAttribute('aria-invalid');
  entradaUrlTurn.setCustomValidity('');
});
actualizarVisibilidadTurn();

function leerConfiguracionTurn() {
  if (!usarTurn?.checked) {
    return { modoTurn: false, configuracion: undefined, urlTurn: null };
  }

  const url = entradaUrlTurn?.value.trim() ?? '';
  if (!/^turns?:.+/.test(url)) {
    if (entradaUrlTurn) {
      entradaUrlTurn.setAttribute('aria-invalid', 'true');
      entradaUrlTurn.focus();
    }
    throw new Error('Ingresa una URL TURN válida (debe empezar por turn: o turns:).');
  }

  const servidor = { urls: url };
  const usuario = entradaUsuarioTurn?.value.trim() ?? '';
  const credencial = entradaCredencialTurn?.value ?? '';
  if (usuario) servidor.username = usuario;
  if (credencial) servidor.credential = credencial;

  return {
    modoTurn: true,
    urlTurn: url,
    configuracion: {
      iceServers: [servidor],
      iceTransportPolicy: 'relay',
    },
  };
}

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
    const candidatoLocal = par ? reportes.get(par.localCandidateId) : null;
    const candidatoRemoto = par ? reportes.get(par.remoteCandidateId) : null;

    if (par && Number.isFinite(par.responsesReceived)) {
      stun.textContent = [
        `Par ICE: ${par.state}`,
        `Solicitudes STUN: ${par.requestsSent ?? 'sin dato'}`,
        `Respuestas STUN: ${par.responsesReceived}`,
        `Transporte del candidato: ${candidatoLocal?.protocol ?? 'sin dato'}`,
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

    if (turn && par) {
      if (prueba.modoTurn) {
        const tipoLocal = candidatoLocal?.candidateType ?? 'sin dato';
        const tipoRemoto = candidatoRemoto?.candidateType ?? 'sin dato';
        turn.textContent = [
          `Par ICE: ${par.state}`,
          `Candidato local: ${tipoLocal} (${candidatoLocal?.protocol ?? 'sin dato'}, relay: ${candidatoLocal?.relayProtocol ?? 'sin dato'})`,
          `Candidato remoto: ${tipoRemoto} (${candidatoRemoto?.protocol ?? 'sin dato'})`,
          `Servidor TURN: ${candidatoLocal?.url ?? prueba.urlTurn}`,
          `Bytes enviados / recibidos: ${par.bytesSent ?? 0} / ${par.bytesReceived ?? 0}`,
          `Paquetes RTP enviados: ${flujo?.packetsSent ?? 0}`,
        ].join('\n');
      } else {
        turn.textContent = `Modo directo (${candidatoLocal?.candidateType ?? 'host'} ↔ ${candidatoRemoto?.candidateType ?? 'host'}). Activa la retransmisión TURN con un servidor de prueba para observar un candidato relay.`;
      }
    }

    prueba.muestreo = setTimeout(() => leerEstadisticas(prueba), 1000);
  } catch (error) {
    if (sesion !== prueba) return;
    finalizar();
    estado.textContent = `No se pudieron leer las estadísticas: ${error.message}`;
  }
}

async function iniciarTransmision() {
  let opcionesTurn;
  try {
    opcionesTurn = leerConfiguracionTurn();
  } catch (error) {
    estado.textContent = error.message;
    return;
  }

  iniciar.disabled = true;
  estado.textContent = opcionesTurn.modoTurn
    ? 'Conectando los pares WebRTC mediante retransmisión TURN…'
    : 'Conectando los pares WebRTC…';
  [stun, rtp, rtcp, turn].forEach((salida) => {
    if (salida) salida.textContent = 'Esperando la primera medición…';
  });
  let prueba;

  try {
    const contexto = canvas.getContext('2d');
    dibujarPatron(contexto, 0);
    const flujo = canvas.captureStream(10);
    try {
      prueba = {
        flujo,
        pares: crearPares(opcionesTurn.configuracion),
        modoTurn: opcionesTurn.modoTurn,
        urlTurn: opcionesTurn.urlTurn,
      };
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

    await prueba.pares.conectar(opcionesTurn.modoTurn ? 12000 : 8000);
    if (sesion !== prueba) return;
    estado.textContent = opcionesTurn.modoTurn
      ? 'Sesión activa por retransmisión TURN. Las lecturas se actualizan cada segundo.'
      : 'Sesión activa. Las lecturas se actualizan cada segundo.';
    leerEstadisticas(prueba);
  } catch (error) {
    if (prueba && sesion !== prueba) return;
    if (prueba) finalizar();
    iniciar.disabled = false;
    estado.textContent = `No se pudo iniciar la sesión: ${error.message}`;
  }
}

if (formulario) {
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    iniciarTransmision();
  });
} else {
  iniciar.addEventListener('click', iniciarTransmision);
}

detener.addEventListener('click', () => {
  finalizar();
  estado.textContent = 'Sesión detenida. Las últimas lecturas siguen disponibles.';
});

window.addEventListener('pagehide', finalizar);
