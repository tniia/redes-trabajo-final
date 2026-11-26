# Plan de trabajo y entrega

**Tema:** verificación de protocolos de red al navegar y comunicarse en Chrome. **Docente:** Mg. Roni Guillermo Apaza Aceituno. **Curso:** Redes y Comunicación de Datos, 2026B.

## Reparto para cinco integrantes

El reparto sigue el orden de los integrantes del equipo. Los códigos se completan en la carátula del informe. Cada persona modifica su carpeta en `dist/modulos/` y su carpeta en `evidencias/`. Cada rama parte de `main` y puede ejecutarse con el mismo servidor. Una prueba externa usa su propio destino y una demo WebRTC establece sus propios pares. Las revisiones cruzadas empiezan al tener un borrador que se pueda repetir.

| Integrante y rama | Pruebas y dificultad estimada | Responsabilidad de integración | Exposición |
|---|---|---|---|
| 1. **Sandra Gabriela Aliaga Chaiña** · `modulo/navegacion` | **Inicial.** HTTP, DNS y TLS. La demo HTTP ya está lista. Faltan las pruebas de resolución y conexión segura. | Coordina la portada, redacta carátula e introducción y reúne las diapositivas que entrega cada integrante. | Presenta el objetivo y demuestra HTTP. |
| 2. **Tania Luz Ayque Puraca** · `modulo/transporte` | **Intermedia.** TCP, UDP y QUIC. Usa el recurso TCP local y una conexión que negocie HTTP/3. | Redacta entorno y metodología. Prueba desde una copia limpia que el procedimiento de ejecución se puede seguir. | Compara TCP con QUIC sobre UDP. |
| 3. **Josue Claudio Quispe Pauccar** · `modulo/direccionamiento` | **Intermedia.** IPv4, IPv6 y ARP. Los dos accesos IP están listos. ARP requiere una captura en la red local. | Reúne la tabla de resultados, los anexos y las conclusiones breves de cada integrante. | Compara los encabezados IP y explica qué papel cumple ARP. |
| 4. **Diego Hans Schreiber Landeo** · `modulo/mensajeria` | **Intermedia-alta.** WebSocket, DTLS y SCTP. El eco WebSocket está listo. Queda preparar un canal de datos WebRTC para comprobar DTLS y SCTP. | Integra la explicación del código a partir de los archivos y párrafos que aporta cada responsable. | Envía un mensaje y explica qué muestra el transporte del canal de datos. |
| 5. **Flor De Liz Velzquez Quispe** · `modulo/video` | **Alta.** STUN, RTP y RTCP. Prepara una sesión WebRTC con video de prueba y recoge las evidencias de conectividad, medios y control. | Redacta su aporte sobre los medios en tiempo real. Los demás aportan sus propios párrafos sobre la importancia de los conceptos de redes. | Explica qué demuestra cada dato de la sesión de video. |

Cada integrante entrega sus tres evidencias, una conclusión breve y una diapositiva de su módulo. Video concentra la mayor carga de implementación. Mensajería y Video pueden partir de las [demos oficiales de WebRTC](https://webrtc.github.io/samples/) y ejecutar sus pruebas por separado. Si incorporan código externo, registren la fuente y la licencia. La dificultad de QUIC y ARP depende de la red de prueba.

## Guion breve para la exposición

- **Apertura.** Sandra presenta la pregunta del proyecto, el navegador elegido y cómo se recoge una evidencia.
- **Cinco módulos.** Una diapositiva por persona con su acción de prueba, una captura legible y el dato exacto que demuestra el protocolo. Durante la exposición se puede acompañar la captura con una demo de la web.
- **Cierre.** Una diapositiva con los resultados comprobados y la conclusión del equipo. Los anexos del informe reúnen las evidencias de los 15 protocolos.

La presentación es el apoyo visual de la exposición. En el módulo Video, Flor usa un clip o animación de prueba para generar tráfico WebRTC y explicar la conectividad, el flujo de medios y los informes del receptor. El PDF pide presentación y exposición grupal.

## Fechas internas propuestas

| Fecha | Hito | Comprobación |
|---|---|---|
| 26–27 nov. | Confirmar accesos, consultar al docente y obtener una primera evidencia por módulo | Repetir la evidencia piloto y probar temprano IPv6, ARP, QUIC y WebRTC en los equipos que se usarán. |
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
2. Usa la rama de tu módulo en GitHub y limita tus cambios a tu carpeta de módulo y a tu carpeta de evidencias. Para el eco de Mensajería, trabaja en `servidores/mensajeria/`. Acuerda por separado cualquier cambio común.
3. Ejecuta las pruebas en Chrome. Completa las tres filas de tu CSV y guarda las evidencias con nombres que permitan encontrarlas. Redacta tu aporte en el informe existente.
4. Comprueba que otra persona puede abrir el módulo y repetir la prueba con tus instrucciones. Haz un commit descriptivo y abre un pull request a `main` para la revisión cruzada.
5. El cambio se considera listo cuando otra persona puede reproducir las tres pruebas. En el pull request, resume qué puede ejecutar el profesor, enlaza tus evidencias y señala tu aporte al informe. Una prueba inconclusa requiere repetición o sustitución antes del cierre.
