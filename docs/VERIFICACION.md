# Guía de verificación

## Herramientas

- **Chrome DevTools → Red (Network).** Abre DevTools antes de empezar. Marca **Conservar registro** si cambias de página y **Desactivar caché** si quieres forzar otra solicitud mientras DevTools esté abierto. En los encabezados de la tabla activa **Protocol** para ver valores como `http/1.1`, `h2` o `h3`. Selecciona la solicitud y abre **Headers** para ver URL, método y estado. En una conexión WebSocket abre **Messages** para ver lo enviado y lo recibido. [Referencia de Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference/)
- **Chrome DevTools → Seguridad (Privacy and security).** Abre el panel desde el menú de herramientas adicionales. Selecciona el origen de la página HTTPS y busca los detalles de la conexión, como versión de TLS y cifrado si aparecen. Para DNS, usa `chrome://net-export/` y registra el modo de captura y la fuente de la resolución. [Chrome NetLog](https://support.google.com/chrome/a/answer/6271171)
- **Wireshark.** Selecciona la interfaz antes de iniciar la acción. Para `127.0.0.1` o `::1`, usa loopback. Para Wi-Fi o Ethernet, usa la interfaz conectada. Inicia la captura, ejecuta una sola acción, detén la captura y aplica un **filtro de visualización**. Relaciona el paquete con el destino, el puerto y el momento de la prueba. Compara con la dirección remota de Chrome cuando esté disponible. [Guía de Wireshark](https://www.wireshark.org/docs/wsug_html/)
- **WebRTC.** Usa los datos de la demo, `RTCPeerConnection.getStats()` y, cuando haga falta, abre `chrome://webrtc-internals/` antes de conectar. Registra el par seleccionado, el tipo de estadística y el cambio de contadores. [API WebRTC](https://www.w3.org/TR/webrtc/) · [Estadísticas WebRTC](https://www.w3.org/TR/webrtc-stats/)

## Pruebas por módulo

Los cinco módulos reúnen 18 protocolos. Quien tome un bloque trabaja en su módulo y entrega evidencia propia de cada prueba que complete. El equipo puede acordar los responsables después de revisar las tareas.

| N.º | Módulo | Protocolo | Qué hacer y qué guardar |
|---|---|---|---|
| 1 | Navegación | HTTP | Pulsa **Solicitar archivo**. En Red, selecciona `prueba-http.txt` y guarda método, estado y valor de **Protocol** junto con el resultado de la web. |
| 2 | Navegación | DNS | Registra una navegación a un nombre de dominio y busca la consulta y su respuesta. En Wireshark usa `dns` cuando la consulta sea visible. Si la resolución es cifrada o se usa otro resolvedor, documenta la fuente en NetLog. Un resultado de caché o de resolución de host sin un intercambio identificable no demuestra una consulta DNS nueva. |
| 3 | Navegación | TLS | Visita una página HTTPS y guarda los detalles de la conexión de ese origen. Si usas Wireshark como evidencia, busca el handshake con `tls.handshake` en una conexión nueva sobre TCP y registra el campo de versión negociada cuando esté disponible. |
| 4 | Transporte | TCP | Con la captura de loopback iniciada, abre el recurso `prueba-tcp.txt` del módulo Transporte en una conexión nueva y usa `tcp.port == 8765`. Identifica SYN, SYN/ACK y ACK en el mismo flujo. Si Chrome reutiliza el socket, cierra la sesión de prueba y repite. |
| 5 | Transporte | UDP | Con una navegación que negocie HTTP/3, busca `udp` y acota por el destino y puerto observados, generalmente 443. Guarda el encabezado UDP y sus puertos. Una alternativa es capturar las comprobaciones ICE de una prueba WebRTC propia. |
| 6 | Transporte | QUIC | Abre un destino HTTPS con HTTP/3 confirmado, recarga si el servidor anuncia la alternativa y comprueba `h3` en Red. Correlaciona con paquetes `quic` en Wireshark. Si solo aparece `h2`, el resultado es inconcluso para QUIC. |
| 7 | Direccionamiento | IPv4 | Abre `http://127.0.0.1:8765/`, captura loopback y filtra `ip && tcp.port == 8765`. Guarda origen, destino y versión del encabezado. |
| 8 | Direccionamiento | IPv6 | En otra terminal ejecuta `python3 -m http.server 8766 --bind ::1 --directory dist` y abre `http://[::1]:8766/`. En loopback, filtra `ipv6 && tcp.port == 8766`. Así puedes probar IPv6 local aunque tu proveedor no ofrezca IPv6 público. |
| 9 | Direccionamiento | ARP | En una red de práctica, captura en Wi-Fi o Ethernet al abrir desde Chrome una URL HTTP de un segundo equipo del mismo segmento y cuya dirección MAC aún no figure en la caché del sistema. Filtra `arp` y conserva solicitud y respuesta para esa IP. Correlaciona con la conexión HTTP posterior. ARP corresponde a la interfaz y al sistema operativo. |
| 10 | Direccionamiento | ICMPv6 | **Pendiente.** En una red local de prueba abre desde Chrome un sitio servido por otro equipo IPv6 del mismo segmento. Captura en la interfaz de red y aplica `icmpv6`. Busca la solicitud y el anuncio de vecino correspondientes al destino. Verifica con el docente si admite esta evidencia del sistema operativo. [RFC 4443](https://www.rfc-editor.org/rfc/rfc4443.html) · [RFC 4861](https://www.rfc-editor.org/rfc/rfc4861.html) |
| 11 | Mensajería | WebSocket | Sigue los pasos del [README](../README.md#mensajería-websocket) para iniciar el servidor de eco local. Abre Red antes de pulsar **Enviar mensaje** en Mensajería. Selecciona la conexión `/eco` bajo **WS**. Guarda **Headers** con el estado `101 Switching Protocols` y **Messages** con el mensaje enviado y su eco. |
| 12 | Mensajería | DTLS | En una prueba propia de canal de datos entre dos pares, espera a que el canal abra. Guarda el estado `connected` del transporte DTLS en `pc.sctp.transport.state` o `dtlsState` de `getStats()`. |
| 13 | Mensajería | SCTP | En el canal de datos guarda `pc.sctp.state` en `connected`, el atributo `a=sctp-port` del SDP y la recepción de un mensaje. El canal va dentro de DTLS. |
| 14 | Mensajería | ICE | **Pendiente.** Abre `chrome://webrtc-internals/` antes de iniciar el canal de datos o el video. Registra el par de candidatos seleccionado y, si se muestra, la marca de nominación. En esta prueba la evidencia es la selección del par. La ficha STUN usa el intercambio o los contadores de comprobaciones de conectividad. [RFC 8445](https://www.rfc-editor.org/rfc/rfc8445.html) |
| 15 | Video | STUN | Inicia la negociación ICE de una sesión propia. Guarda un par de mensajes Binding Request y Success Response con la misma transacción usando el filtro `stun`. Distingue las comprobaciones de conectividad entre pares de una consulta a un servidor STUN. |
| 16 | Video | RTP | Transmite un video de prueba en WebRTC. Guarda los cambios de `packetsSent` de `outbound-rtp` o `packetsReceived` de `inbound-rtp` y su SSRC. Los medios WebRTC se transportan con protección SRTP. |
| 17 | Video | RTCP | Mantén activa la sesión hasta disponer de estadísticas remotas. Guarda `remote-inbound-rtp` con un dato de informe remoto vigente, como `roundTripTime` o `fractionLost`, y vincúlalo al flujo por `localId` o SSRC. La estadística procede de informes RTCP. |
| 18 | Video | TURN | **Pendiente.** Usa un servidor TURN autorizado en una sesión WebRTC. Configura la sesión para usar relay y transmite un mensaje o video. Conserva el candidato seleccionado de tipo `relay` y la evidencia de que transportó datos. Si puedes observar el intercambio con el servidor, guarda también la respuesta correcta a `Allocate`. Mantén las credenciales fuera del código entregado. [RFC 8656](https://www.rfc-editor.org/rfc/rfc8656.html) |

### Qué cuenta en Direccionamiento

- **IPv4 e IPv6** son versiones distintas del protocolo IP, con cabeceras, direcciones y pruebas distinguibles. Verifica con el docente si en su recuento acepta ambas versiones como dos entradas. [IPv4, RFC 791](https://www.rfc-editor.org/rfc/rfc791.html) · [IPv6, RFC 8200](https://www.rfc-editor.org/rfc/rfc8200.html)
- **ARP** es un protocolo distinto. En la prueba permite resolver una dirección IPv4 a una dirección MAC en la red local. La captura registra una acción del sistema operativo al acceder al sitio desde Chrome. Si el docente solo acepta protocolos observados dentro del navegador, usa ICE o TURN en su lugar. [ARP, RFC 826](https://www.rfc-editor.org/rfc/rfc826.html)

## Qué entrega cada integrante

- Las instrucciones o cambios de código que hagan reproducible su prueba en el módulo.
- Una fila por protocolo en `evidencias/<módulo>/registro.csv`, con fecha, versión de Chrome, acción, herramienta, archivo de evidencia y resultado. Los registros que ya existen sirven como referencia. Al repetir una prueba, conserva el archivo de referencia y enlaza tu propia evidencia.
- Una explicación en el registro de cada prueba que indique qué dato observaste y por qué permite identificar ese protocolo. Si la señal no aparece, registra el intento y lo que faltó.

## Demos WebRTC

- **Mensajería.** Pulsa **Probar canal WebRTC**. `canal.js` usa dos pares de Chrome, negocia la sesión y muestra los estados de DTLS y SCTP y el texto recibido.
- **Video.** Pulsa **Iniciar transmisión** y espera las primeras mediciones. `sesion.js` envía el patrón de prueba sin cámara y lee las estadísticas del par ICE y del flujo de medios. Detén la sesión antes de repetir la captura.
- **UDP y STUN.** Se puede observar el protocolo `udp` del candidato seleccionado y los contadores de respuestas a comprobaciones STUN de ese par. Para ver los encabezados, realiza una captura de paquetes.

## Registro y decisiones

- **Observado:** hay una señal específica del protocolo y se puede identificar a qué acción pertenece. **No observado:** el procedimiento terminó y la señal no apareció. **Inconcluso:** faltó conexión, tiempo, permiso o evidencia suficiente.
- Anota dónde se obtuvo la evidencia y si corresponde al navegador, al servidor de prueba o a la red local. Para el recuento final, acuerda el criterio con el docente y lleva al menos 15 casos con evidencia admisible. Si una prueba queda inconclusa o el docente no acepta un caso, completa otra prueba que cumpla ese criterio.
- Usa una sesión de prueba y limita las capturas a ese tráfico. Adjunta al repositorio las imágenes recortadas o registros filtrados que respaldan la prueba. Los NetLog, HAR y archivos de captura completos quedan fuera del historial del repositorio.
