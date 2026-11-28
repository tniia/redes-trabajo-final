import { crearPares, esperarHasta } from '../../assets/pares.js';

const boton = document.querySelector('#probar-canal');
const dtls = document.querySelector('#estado-dtls');
const sctp = document.querySelector('#estado-sctp');
const ice = document.querySelector('#estado-ice');
const mensaje = 'Mensaje por el canal WebRTC';

async function leerParIce(emisor) {
  const reportes = await emisor.getStats();
  const transporte = [...reportes.values()].find(
    (reporte) => reporte.type === 'transport' && reporte.selectedCandidatePairId,
  );
  const par = reportes.get(transporte?.selectedCandidatePairId);
  if (!par) return;

  const local = reportes.get(par.localCandidateId);
  const remoto = reportes.get(par.remoteCandidateId);
  if (!local?.candidateType || !remoto?.candidateType) return;

  return [
    `Par seleccionado: ${par.id}`,
    `Estado del par: ${par.state}`,
    `Candidato local: ${local.candidateType}`,
    `Candidato remoto: ${remoto.candidateType}`,
    `Nominado: ${par.nominated ?? 'sin dato'}`,
  ].join('\n');
}

boton.addEventListener('click', async () => {
  boton.disabled = true;
  dtls.textContent = 'Negociando con los dos pares de Chrome…';
  sctp.textContent = 'Esperando el mensaje…';
  ice.textContent = 'Esperando la selección del par ICE…';
  let pares;

  try {
    pares = crearPares();
    const { emisor, receptor } = pares;
    let recibido;
    receptor.addEventListener('datachannel', ({ channel }) => {
      channel.addEventListener('message', ({ data }) => { recibido = data; }, { once: true });
    }, { once: true });
    const canal = emisor.createDataChannel('prueba-redes');
    await pares.conectar();
    await esperarHasta(() => canal.readyState === 'open', 'El canal de datos no llegó a abrirse.');

    const transporte = emisor.sctp;
    dtls.textContent = `DTLS: ${transporte.transport.state}`;
    canal.send(mensaje);
    const respuesta = await esperarHasta(() => recibido, 'El otro par no recibió el mensaje.');
    const lineaSctp = emisor.localDescription.sdp.match(/^a=sctp-port:\d+/m)?.[0];

    sctp.textContent = [
      `SCTP: ${transporte.state}`,
      `SDP: ${lineaSctp ?? 'atributo SCTP no disponible'}`,
      `Enviado: ${mensaje}`,
      `Recibido: ${respuesta}`,
    ].join('\n');

    try {
      ice.textContent = await esperarHasta(
        () => leerParIce(emisor),
        'Chrome no devolvió el par seleccionado y sus dos candidatos.',
      );
    } catch (error) {
      ice.textContent = `Prueba ICE inconclusa. ${error.message}`;
    }
  } catch (error) {
    dtls.textContent = 'La prueba no pudo completarse.';
    sctp.textContent = error.message;
    ice.textContent = 'Prueba ICE inconclusa. El canal de datos no completó la prueba.';
  } finally {
    pares?.cerrar();
    boton.disabled = false;
  }
});
