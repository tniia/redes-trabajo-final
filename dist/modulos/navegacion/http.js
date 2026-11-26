const boton = document.querySelector('#solicitar');
const resultado = document.querySelector('#resultado');

boton.addEventListener('click', async () => {
  const url = new URL('prueba-http.txt', document.baseURI);
  if (url.protocol === 'file:') {
    resultado.textContent = 'Para enviar la solicitud, inicia el servidor y abre http://127.0.0.1:8765/.';
    return;
  }

  boton.disabled = true;
  resultado.textContent = 'Enviando solicitud…';

  url.searchParams.set('prueba', String(Date.now()));
  const inicio = performance.now();

  try {
    const respuesta = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const cuerpo = await respuesta.text();
    const duracion = Math.round(performance.now() - inicio);

    resultado.textContent = [
      `GET ${url.pathname}${url.search}`,
      `Respuesta HTTP ${respuesta.status} ${respuesta.statusText}`.trimEnd(),
      `Tiempo observado: ${duracion} ms`,
      respuesta.ok ? cuerpo.trim() : 'El servidor devolvió un error para este recurso.',
    ].join('\n');
  } catch {
    resultado.textContent = 'La solicitud no se completó. Comprueba el servidor y revisa DevTools → Red.';
  } finally {
    boton.disabled = false;
  }
});
