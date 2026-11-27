# Verificación de protocolos de red en Chrome

Trabajo final de Redes y Comunicación de Datos, 2026B. La aplicación genera tráfico reproducible en Chrome y guía las pruebas que se observan con DevTools, los diagnósticos del navegador o Wireshark. La pregunta del proyecto es qué protocolos podemos observar al navegar, intercambiar mensajes y transmitir video.

## Ejecutar

Desde la raíz del repositorio, en una terminal con Python 3:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Abre [la web del proyecto](http://127.0.0.1:8765/) en Chrome. En Windows, usa `py -3` en lugar de `python3` si corresponde. Cada módulo también tiene su propia URL en `/modulos/`. El servidor solo comparte la carpeta de la web y escucha en este equipo.

Para recorrer el diseño desde los archivos, abre `dist/index.html`. Para ejecutar la solicitud del piloto HTTP, entra por el servidor local.

### Mensajería WebSocket

El piloto HTTP y las fichas solo requieren Python. Para probar el eco WebSocket, deja abierto el servidor del paso anterior y ejecuta en otra terminal con Node.js:

```sh
npm --prefix servidores/mensajeria ci
npm --prefix servidores/mensajeria start
```

La instalación se hace una vez. Abre [Mensajería](http://127.0.0.1:8765/modulos/mensajeria/#websocket) y pulsa **Enviar mensaje** con DevTools abierto. El servidor de eco escucha en `127.0.0.1:8767` y usa [ws](https://github.com/websockets/ws).

## Trabajar en equipo

La [explicación técnica de la web](http://127.0.0.1:8765/guia/) describe las demos, el código y las herramientas de observación. La [página de resultados](http://127.0.0.1:8765/resultados/) resume la sesión de prueba. Los registros completos se guardan en `evidencias/`. La tabla incluye los 18 protocolos y distingue los observados de los pendientes.

- [Plan, reparto de desarrollo e informe, y criterios de entrega](docs/PLAN.md)
- [Guía de DevTools y protocolo de pruebas](docs/VERIFICACION.md)
- [Formato para registrar evidencias](evidencias/README.md)
- [Plantilla del informe de Redes](https://docs.google.com/document/d/1be_UWIql_KW5pv3pf1ZYgfE-e7-QCYuoG9_43l5sSJo)

HTTP, WebSocket, el canal de datos y el video WebRTC tienen demos ejecutables. Las pruebas de canal y video usan los dos pares en Chrome y funcionan con el servidor HTTP. Las demás fichas indican cómo observar los protocolos. El resultado de cada prueba se registra en su módulo y en el informe del grupo.
