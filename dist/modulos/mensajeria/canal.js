import { crearPares, esperarHasta } from '../../assets/pares.js';

const boton = document.querySelector('#probar-canal');
const dtls = document.querySelector('#estado-dtls');
const sctp = document.querySelector('#estado-sctp');
const mensaje = 'Mensaje por el canal WebRTC';

boton.addEventListener('click', async () => {
  boton.disabled = true;
  dtls.textContent = 'Negociando con los dos pares de Chrome…';
  sctp.textContent = 'Esperando el mensaje…';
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
  } catch (error) {
    dtls.textContent = 'La prueba no pudo completarse.';
    sctp.textContent = error.message;
  } finally {
    pares?.cerrar();
    boton.disabled = false;
  }
});
