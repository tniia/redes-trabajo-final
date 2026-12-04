# Resultados y anexos del equipo

Resumen de los registros disponibles al 3 de diciembre de 2026. Cada enlace lleva al archivo citado por el registro del responsable.

| Módulo | Protocolo | Estado | Anexo |
|---|---|---|---|
| direccionamiento | IPv4 | observado | [ipv4-loopback.json](../direccionamiento/ipv4-loopback.json) |
| direccionamiento | IPv6 | observado | [ipv6-loopback.json](../direccionamiento/ipv6-loopback.json) |
| direccionamiento | ARP | observado | [arp-red-local.json](../direccionamiento/arp-red-local.json) |
| direccionamiento | IPv4 | observado (WSL) | [Paquetes](ipv4-wsl.json) · [Imagen](ipv4-wsl.png) |
| direccionamiento | IPv6 | observado (WSL) | [Paquetes](ipv6-wsl.json) · [Imagen](ipv6-wsl.png) |
| direccionamiento | ARP | observado (WSL) | [Paquetes](arp-wsl.json) · [Imagen](arp-wsl.png) |
| direccionamiento | ICMPv6 | observado (WSL) | [Paquetes](icmpv6-wsl.json) · [Imagen](icmpv6-wsl.png) |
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

| Captura del registro del servidor | Cliente | Servidor | Familia |
|---|---|---|---|
| [Acceso IPv4](ipv4-registro.png) | `127.0.0.1:61572` | `127.0.0.1:53480` | `AF_INET` |
| [Acceso IPv6](ipv6-registro.png) | `[::1]:62151` | `[::1]:53812` | `AF_INET6` |

En la referencia de Linux, los encabezados extraídos indican versión 4 y versión 6. En el ensayo ARP previo, 172.23.0.1 preguntó por 172.23.0.2 y recibió una respuesta antes del acceso HTTP. ARP permite al sistema resolver la dirección MAC del vecino IPv4. La prueba posterior en WSL documenta el intercambio equivalente en IPv6.

### Conclusión de Josué y contenido para la diapositiva

En loopback, la cabecera IPv4 mostró TTL 64 y direcciones 127.0.0.1. La cabecera IPv6 mostró Hop Limit 64 y direcciones ::1. Para llegar a un vecino del mismo segmento, Linux resolvió su dirección de enlace mediante ARP en IPv4 y mediante mensajes de descubrimiento de vecinos ICMPv6 en IPv6. Chrome inició el acceso HTTP que originó estos intercambios.

### Cómo reproducir las capturas

Se usaron dos espacios de nombres de red de Ubuntu WSL2 unidos por un par de interfaces Ethernet virtuales. En un entorno equivalente, activa loopback en el cliente y configura el enlace con 192.0.2.1/24 y fd00:2026::1/64 en el cliente, y 192.0.2.2/24 y fd00:2026::2/64 en el servidor. Empieza con vecinos sin resolver. En el espacio correspondiente ejecuta `python3 -m http.server PUERTO --bind DIRECCIÓN --directory dist` desde la raíz del repositorio. Usa un servidor local para cada loopback y uno en el vecino para cada dirección del enlace.

Inicia tcpdump antes de abrir en Chrome la URL que figura en cada JSON. Usa la interfaz y el filtro indicados en ese archivo. Detén la captura tras cargar la página. Lee los paquetes con `tcpdump -nn -e -vv -r archivo.pcap`. Los anexos PNG reproducen los extractos de tcpdump guardados en los JSON. Las capturas completas se mantienen fuera del repositorio.

## Conclusiones del equipo

Pendiente de incorporar la conclusión de cada responsable y confirmar qué evidencias admite el docente para el recuento final.
