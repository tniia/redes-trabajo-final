# Plan de trabajo y entrega

**Tema:** verificación de protocolos de red al navegar y comunicarse en Chrome. **Docente:** Mg. Roni Guillermo Apaza Aceituno. **Curso:** Redes y Comunicación de Datos, 2026B.

## Reparto para cinco integrantes

Los roles quedan numerados hasta confirmar nombres y códigos. Cada persona modifica su carpeta en `dist/modulos/` y su carpeta en `evidencias/`. Cada rama parte de `main` y puede ejecutarse con el mismo servidor. Una prueba externa usa su propio destino y una demo WebRTC establece sus propios pares. Las revisiones cruzadas empiezan al tener un borrador que se pueda repetir.

| Rol y rama sugerida | Módulo y desarrollo | Parte del informe | Exposición |
|---|---|---|---|
| 1 · `modulo/navegacion` | `navegacion`. HTTP, DNS y TLS. Completar la prueba base y guiar la inspección de DNS y TLS. Coordina la portada de la web. | Carátula e introducción. Redacta el resumen al cierre. | Presenta la pregunta, el navegador y la prueba HTTP. |
| 2 · `modulo/transporte` | `transporte`. TCP, UDP y QUIC. Preparar una conexión nueva al servidor local y un destino que negocie HTTP/3. Guiar la identificación del flujo y sus paquetes. | Entorno y metodología. Recoge las versiones y configuraciones de cada responsable. | Muestra cómo identificar TCP y QUIC sobre UDP. |
| 3 · `modulo/direccionamiento` | `direccionamiento`. IPv4, IPv6 y ARP. Preparar accesos por ambas familias y una captura en la red local que permita correlacionar ARP. | Integra la matriz de resultados y los anexos con los aportes de los cinco. | Explica los paquetes IP y qué papel cumple ARP en el equipo. |
| 4 · `modulo/mensajeria` | `mensajeria`. WebSocket, DTLS y SCTP. Verificar el eco WebSocket incluido y preparar un canal de datos entre dos pares WebRTC. | Reúne la explicación del código. Cada responsable aporta su propio archivo de entrada y el funcionamiento de su prueba. | Envía un mensaje y explica las evidencias del canal de datos. |
| 5 · `modulo/video` | `video`. STUN, RTP y RTCP. Usar dos pares WebRTC con video de prueba y generar estadísticas de medios. Probar STUN con un servidor permitido o las comprobaciones ICE entre los pares. | Importancia de los temas de redes y conclusiones. Integra una conclusión sustentada de cada persona. | Explica la diferencia entre el flujo de medios y sus informes de control. |

La persona 4 y la persona 5 pueden partir de las [demos de WebRTC](https://webrtc.github.io/samples/) de canal de datos y estadísticas de video, respectivamente. Si incorporan código externo, registren su licencia y fuente. La integración consiste en enlazar módulos y revisar evidencias. Cada responsable conserva su propia parte.

## Fechas internas propuestas

| Fecha | Hito | Comprobación |
|---|---|---|
| 26–27 nov. | Confirmar responsables y accesos, consultar al docente y obtener una primera evidencia por módulo | Repetir la evidencia piloto y probar temprano IPv6, ARP, QUIC y WebRTC en los equipos que se usarán. |
| 28–29 nov. | Completar módulos y capturas | Cada integrante sube cambios y tres registros. Revisión cruzada circular: 1 revisa a 2, 2 a 3, 3 a 4, 4 a 5 y 5 a 1. |
| 30 nov.–2 dic. | Integrar web, evidencias e informe | Verificar enlaces, ejecutar desde una copia limpia y resolver pruebas inconclusas o repetidas. |
| 3 dic. | Ensayar y congelar la entrega | Los cinco ensayan su parte. Revisar informe, código y presentación. |
| 4 dic. | Entregar el informe escrito | Guardar el informe en el formato que indique el docente y tener listos los otros dos entregables. |
| 7–10 dic. | Exponer | El docente fija el día y la hora. |

## Correspondencia con el enunciado

| Criterio del PDF | Qué se entrega |
|---|---|
| Verificar al menos 15 protocolos en el navegador elegido | Matriz de 15 protocolos distintos como mínimo, con evidencia localizable, Chrome y versión, método y resultado. Validar con el docente el alcance de las pruebas de la red del equipo. |
| Código de la aplicación | Proyecto ejecutable, instrucciones desde una copia limpia y enlace o copia según el canal que indique el docente. |
| Trabajo escrito | Carátula con nombres y códigos, fecha, navegador, docente y curso. Introducción, explicación del código, importancia de redes y conclusiones. Añadir metodología, resultados, referencias y anexos en la plantilla existente. |
| Presentación y exposición grupal | Diapositivas con objetivo, método, resultados y conclusiones. Los cinco exponen su prueba. Llevar capturas que permitan continuar si falla la conexión de la sala. |

El PDF lista HTTP, DNS, FTP y «SMPTP» como ejemplos. Conviene confirmar si el docente espera FTP y SMTP y si cuenta protocolos observados en la interfaz del sistema durante una acción de Chrome. Resolverlo antes de cerrar la lista. Registrar cualquier ejemplo de compatibilidad como tal con navegador, versión y resultado.

## Para cada integrante o su agente

1. Lee tu fila aquí y las tres fichas de tu módulo en [la guía técnica](VERIFICACION.md).
2. Crea tu rama y limita tus cambios a tu carpeta de módulo y a tu carpeta de evidencias. Para el eco de Mensajería, trabaja en `servidores/mensajeria/`. Acuerda por separado cualquier cambio común.
3. Ejecuta las pruebas en Chrome. Completa las tres filas de tu CSV y guarda las evidencias con nombres que permitan encontrarlas. Redacta tu aporte en el informe existente.
4. Comprueba que otra persona puede abrir el módulo y repetir la prueba con tus instrucciones. Haz un commit descriptivo y abre un pull request a `main` para la revisión cruzada.
5. El cambio se considera listo cuando otra persona puede reproducir las tres pruebas. En el pull request, resume qué puede ejecutar el profesor, enlaza tus evidencias y señala tu aporte al informe. Una prueba inconclusa requiere repetición o sustitución antes del cierre.
