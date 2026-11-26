# Guía de verificación

## Herramientas

- **Chrome DevTools → Red (Network).** Abre DevTools antes de empezar. Marca **Conservar registro** si cambias de página y **Desactivar caché** si quieres forzar otra solicitud mientras DevTools esté abierto. En los encabezados de la tabla activa **Protocol** para ver valores como `http/1.1`, `h2` o `h3`. Selecciona la solicitud y abre **Headers** para ver URL, método y estado. En una conexión WebSocket abre **Messages** para ver lo enviado y lo recibido. [Referencia de Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference/)
- **Chrome DevTools → Seguridad (Privacy and security).** Abre el panel desde el menú de herramientas adicionales. Selecciona el origen de la página HTTPS y busca los detalles de la conexión, como versión de TLS y cifrado si aparecen. Para DNS, usa `chrome://net-export/` y registra el modo de captura y la fuente de la resolución. [Chrome NetLog](https://support.google.com/chrome/a/answer/6271171)
- **Wireshark.** Selecciona la interfaz antes de iniciar la acción. Para `127.0.0.1` o `::1`, usa loopback. Para Wi-Fi o Ethernet, usa la interfaz conectada. Inicia la captura, ejecuta una sola acción, detén la captura y aplica un **filtro de visualización**. Relaciona el paquete con el destino, el puerto y el momento de la prueba. Compara con la dirección remota de Chrome cuando esté disponible. [Guía de Wireshark](https://www.wireshark.org/docs/wsug_html/)
- **WebRTC.** Usa los datos de la demo, `RTCPeerConnection.getStats()` y, cuando haga falta, abre `chrome://webrtc-internals/` antes de conectar. Registra el par seleccionado, el tipo de estadística y el cambio de contadores. [API WebRTC](https://www.w3.org/TR/webrtc/) · [Estadísticas WebRTC](https://www.w3.org/TR/webrtc-stats/)

## Pruebas asignadas

| Módulo | Protocolo | Acción y evidencia mínima |
|---|---|---|
| Navegación | HTTP | Pulsa **Solicitar archivo**. En Red, selecciona `prueba-http.txt` y guarda método, estado y valor de **Protocol** junto con el resultado de la web. |
| Navegación | DNS | Registra una navegación a un nombre de dominio y busca la consulta y su respuesta. En Wireshark usa `dns` cuando la consulta sea visible. Si la resolución es cifrada o se usa otro resolvedor, documenta la fuente en NetLog. Un resultado de caché o de resolución de host sin un intercambio identificable no demuestra una consulta DNS nueva. |
| Navegación | TLS | Visita una página HTTPS y guarda los detalles de la conexión de ese origen. Si usas Wireshark como evidencia, busca el handshake con `tls.handshake` en una conexión nueva sobre TCP y registra el campo de versión negociada cuando esté disponible. |
| Transporte | TCP | Con la captura de loopback iniciada, abre el recurso `prueba-tcp.txt` del módulo Transporte en una conexión nueva y usa `tcp.port == 8765`. Identifica SYN, SYN/ACK y ACK en el mismo flujo. Si Chrome reutiliza el socket, cierra la sesión de prueba y repite. |
| Transporte | UDP | Con una navegación que negocie HTTP/3, busca `udp` y acota por el destino y puerto observados, generalmente 443. Guarda el encabezado UDP y sus puertos. Una alternativa es capturar las comprobaciones ICE de una prueba WebRTC propia. |
| Transporte | QUIC | Abre un destino HTTPS con HTTP/3 confirmado, recarga si el servidor anuncia la alternativa y comprueba `h3` en Red. Correlaciona con paquetes `quic` en Wireshark. Si solo aparece `h2`, el resultado es inconcluso para QUIC. |
| Direccionamiento | IPv4 | Abre `http://127.0.0.1:8765/`, captura loopback y filtra `ip && tcp.port == 8765`. Guarda origen, destino y versión del encabezado. |
| Direccionamiento | IPv6 | En otra terminal ejecuta `python3 -m http.server 8766 --bind ::1 --directory dist` y abre `http://[::1]:8766/`. En loopback, filtra `ipv6 && tcp.port == 8766`. Así puedes probar IPv6 local aunque tu proveedor no ofrezca IPv6 público. |
| Direccionamiento | ARP | En una red de práctica, captura en Wi-Fi o Ethernet al abrir desde Chrome una URL HTTP de un segundo equipo del mismo segmento y cuya dirección MAC aún no figure en la caché del sistema. Filtra `arp` y conserva solicitud y respuesta para esa IP. Correlaciona con la conexión HTTP posterior. ARP corresponde a la interfaz y al sistema operativo. |
| Mensajería | WebSocket | Sigue los pasos del [README](../README.md#mensajería-websocket) para iniciar el servidor de eco local. Abre Red antes de pulsar **Enviar mensaje** en Mensajería. Selecciona la conexión `/eco` bajo **WS**. Guarda **Headers** con el estado `101 Switching Protocols` y **Messages** con el mensaje enviado y su eco. |
| Mensajería | DTLS | En una prueba propia de canal de datos entre dos pares, espera a que el canal abra. Guarda el estado `connected` del transporte DTLS en `pc.sctp.transport.state` o `dtlsState` de `getStats()`. |
| Mensajería | SCTP | En el canal de datos guarda `pc.sctp.state` en `connected`, el atributo `a=sctp-port` del SDP y la recepción de un mensaje. El canal va dentro de DTLS. |
| Video | STUN | Inicia la negociación ICE de una sesión propia. Guarda un par de mensajes Binding Request y Success Response con la misma transacción usando el filtro `stun`. Distingue las comprobaciones de conectividad entre pares de una consulta a un servidor STUN. |
| Video | RTP | Transmite un video de prueba en WebRTC. Guarda los cambios de `packetsSent` de `outbound-rtp` o `packetsReceived` de `inbound-rtp` y su SSRC. Los medios WebRTC se transportan con protección SRTP. |
| Video | RTCP | Mantén activa la sesión hasta disponer de estadísticas remotas. Guarda `remote-inbound-rtp` con un dato de informe remoto vigente, como `roundTripTime` o `fractionLost`, y vincúlalo al flujo por `localId` o SSRC. La estadística procede de informes RTCP. |

## Registro y decisiones

- **Observado:** hay una señal específica del protocolo y se puede identificar a qué acción pertenece. **No observado:** el procedimiento terminó y la señal no apareció. **Inconcluso:** faltó conexión, tiempo, permiso o evidencia suficiente.
- Anota dónde se obtuvo la evidencia y si corresponde al navegador, al servidor de prueba o a la red local. Para el recuento final, acuerda el criterio con el docente y lleva al menos 15 casos con evidencia admisible. Si una prueba no se puede verificar, documenta el resultado y plantea una sustitución, por ejemplo TURN si hay un servidor autorizado que permita demostrar una asignación y tráfico por relay.
- Usa una sesión de prueba y limita las capturas a ese tráfico. Adjunta al repositorio las imágenes recortadas o registros filtrados que respaldan la prueba. Los NetLog, HAR y archivos de captura completos quedan fuera del historial del repositorio.
