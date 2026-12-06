import { crearPares, esperarHasta } from '../../assets/pares.js';

const boton = document.querySelector('#probar-udp');
const salida = document.querySelector('#estado-udp');

async function leerTransporteUdp(emisor) {
  const reportes = await emisor.getStats();
  const transporte = [...reportes.values()].find(
    (fila) => fila.type === 'transport' && fila.selectedCandidatePairId,
  );
  const par = reportes.get(transporte?.selectedCandidatePairId);
  if (!par) return;

  const local = reportes.get(par.localCandidateId);
  const remoto = reportes.get(par.remoteCandidateId);
  if (!local?.protocol || !remoto?.protocol) return;

  return [
    `Par ICE: ${par.state}`,
    `Transporte local: ${local.protocol} (puerto ${local.port ?? 'sin dato'})`,
    `Transporte remoto: ${remoto.protocol} (puerto ${remoto.port ?? 'sin dato'})`,
    `Solicitudes STUN: ${par.requestsSent ?? 'sin dato'}`,
    `Respuestas STUN: ${par.responsesReceived ?? 'sin dato'}`,
    `Bytes enviados: ${par.bytesSent ?? 'sin dato'}`,
  ].join('\n');
}

boton.addEventListener('click', async () => {
  boton.disabled = true;
  salida.textContent = 'Negociando pares locales WebRTC en Chrome…';
  let pares;

  try {
    pares = crearPares();
    const { emisor, receptor } = pares;
    let recibido;
    receptor.addEventListener('datachannel', ({ channel }) => {
      channel.addEventListener('message', ({ data }) => { recibido = data; }, { once: true });
    }, { once: true });

    const canal = emisor.createDataChannel('prueba-udp');
    await pares.conectar();
    await esperarHasta(() => canal.readyState === 'open', 'El canal WebRTC no llegó a abrirse.');

    canal.send('datagrama-prueba-udp');
    await esperarHasta(() => recibido, 'El par receptor no confirmó el mensaje.');

    salida.textContent = await esperarHasta(
      () => leerTransporteUdp(emisor),
      'Chrome no devolvió el transporte del par ICE seleccionado.',
    );
  } catch (error) {
    salida.textContent = `Prueba UDP inconclusa. ${error.message}`;
  } finally {
    pares?.cerrar();
    boton.disabled = false;
  }
});
