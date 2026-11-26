const formulario = document.querySelector('#formulario-eco');
const entrada = document.querySelector('#mensaje-eco');
const boton = document.querySelector('#enviar-eco');
const resultado = document.querySelector('#resultado-eco');
const direccion = 'ws://127.0.0.1:8767/eco';

async function recibirEco(mensaje) {
  const conexion = new WebSocket(direccion);
  let limite;

  try {
    return await new Promise((resolver, rechazar) => {
      limite = setTimeout(rechazar, 5000);
      conexion.addEventListener('open', () => conexion.send(mensaje), { once: true });
      conexion.addEventListener('message', (evento) => resolver(evento.data), { once: true });
      conexion.addEventListener('error', rechazar, { once: true });
      conexion.addEventListener('close', rechazar, { once: true });
    });
  } finally {
    clearTimeout(limite);
    conexion.close();
  }
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (location.protocol === 'file:') {
    resultado.textContent = 'Inicia los servidores y abre el laboratorio desde http://127.0.0.1:8765/.';
    return;
  }

  const mensaje = entrada.value;
  boton.disabled = true;
  resultado.textContent = 'Conectando con el servidor de eco…';
  try {
    const respuesta = await recibirEco(mensaje);
    resultado.textContent = `Conexión: ${direccion}\nEnviado: ${mensaje}\nRecibido: ${respuesta}`;
  } catch {
    resultado.textContent = 'No se recibió el eco. Comprueba que esté iniciado el servidor WebSocket y revisa DevTools.';
  } finally {
    boton.disabled = false;
  }
});
