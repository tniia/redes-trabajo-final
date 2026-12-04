# Resultados y anexos del equipo

Resumen de los registros disponibles al 3 de diciembre de 2026. Cada enlace lleva al archivo citado por el registro del responsable.

| Módulo | Protocolo | Estado | Anexo |
|---|---|---|---|
| direccionamiento | IPv4 | observado | [ipv4-loopback.json](../direccionamiento/ipv4-loopback.json) |
| direccionamiento | IPv6 | observado | [ipv6-loopback.json](../direccionamiento/ipv6-loopback.json) |
| direccionamiento | ARP | observado | [arp-red-local.json](../direccionamiento/arp-red-local.json) |
| direccionamiento | ICMPv6 | pendiente | Pendiente |
| direccionamiento | IPv4 | inconcluso | [ipv4-socket-windows.json](../direccionamiento/ipv4-socket-windows.json) |
| direccionamiento | IPv6 | inconcluso | [ipv6-socket-windows.json](../direccionamiento/ipv6-socket-windows.json) |
| mensajeria | WebSocket | observado | [websocket-sandra.json](../mensajeria/websocket-sandra.json) |
| mensajeria | DTLS | observado | [dtls-sandra.json](../mensajeria/dtls-sandra.json) |
| mensajeria | SCTP | observado | [sctp-sandra.json](../mensajeria/sctp-sandra.json) |
| mensajeria | ICE | observado | [ice-chrome.json](../mensajeria/ice-chrome.json) |
| navegacion | HTTP | observado | [http-chrome.json](../navegacion/http-chrome.json) |
| navegacion | DNS | observado | [dns-chrome.json](../navegacion/dns-chrome.json) |
| navegacion | TLS | observado | [tls-chrome.json](../navegacion/tls-chrome.json) |
| transporte | TCP | observado | [tcp-loopback.json](../transporte/tcp-loopback.json) |
| transporte | UDP | observado | [udp-chrome.json](../transporte/udp-chrome.json) |
| transporte | QUIC | observado | [quic-chrome.json](../transporte/quic-chrome.json) |
| video | STUN | observado | [stun-chrome.json](../video/stun-chrome.json) |
| video | RTP | observado | [rtp-chrome.json](../video/rtp-chrome.json) |
| video | RTCP | observado | [rtcp-chrome.json](../video/rtcp-chrome.json) |
| video | TURN | pendiente | Pendiente |

## Direccionamiento

En Windows, Chrome recibió la página con estado HTTP 200 en ambas conexiones. El servidor IPv4 registró 127.0.0.1 como origen y destino. El servidor IPv6 registró ::1 en ambos extremos. Ambas solicitudes recorrieron loopback. Las pantallas muestran la página recibida y los registros del servidor identifican la familia de direcciones. Para completar la comparación de cabeceras en Windows falta capturar los paquetes.

[Pantalla IPv4](ipv4-chrome-windows.png) · [Pantalla IPv6](ipv6-chrome-windows.png)

En la referencia de Linux, los encabezados extraídos indican versión 4 y versión 6. En el ensayo ARP previo, 172.23.0.1 preguntó por 172.23.0.2 y recibió una respuesta antes del acceso HTTP. ARP permite al sistema resolver la dirección MAC del vecino IPv4. Para documentar el caso equivalente en IPv6 falta capturar Neighbor Solicitation y Neighbor Advertisement durante el acceso a otro equipo.

## Conclusiones del equipo

Pendiente de incorporar la conclusión de cada responsable y confirmar qué evidencias admite el docente para el recuento final.
