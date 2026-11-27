# Plan de trabajo y entrega

**Tema:** verificación de protocolos de red al navegar y comunicarse en Chrome. **Docente:** Mg. Roni Guillermo Apaza Aceituno. **Curso:** Redes y Comunicación de Datos, 2026B.

## División técnica en cinco módulos

El equipo elegirá responsables después de revisar el alcance y la dificultad de cada módulo. Cada persona modifica su carpeta en `dist/modulos/` y su carpeta en `evidencias/`. Cada rama parte de `main` y puede ejecutarse con el mismo servidor. Una prueba externa usa su propio destino y una demo WebRTC establece sus propios pares. Las revisiones cruzadas empiezan al tener un borrador que se pueda repetir.

| Módulo y rama | Pruebas y dificultad estimada | Responsabilidad de integración | Exposición |
|---|---|---|---|
| **Navegación** · `modulo/navegacion` | **Inicial.** Repite HTTP, DNS y TLS y conserva tu evidencia de la solicitud, la resolución del dominio y la conexión segura. | Coordina la portada, redacta carátula e introducción y reúne las diapositivas que entrega cada integrante. | Presenta el objetivo y demuestra HTTP. |
| **Transporte** · `modulo/transporte` | **Intermedia.** TCP, UDP y QUIC. Usa el recurso TCP local y una conexión que negocie HTTP/3. | Redacta entorno y metodología. Prueba desde una copia limpia que el procedimiento de ejecución se puede seguir. | Compara TCP con QUIC sobre UDP. |
| **Direccionamiento** · `modulo/direccionamiento` | **Intermedia.** IPv4, IPv6, ARP e ICMPv6. Los dos accesos IP están listos. ARP requiere una captura en la red local. | Reúne la tabla de resultados, los anexos y las conclusiones breves de cada integrante. | Compara los encabezados IP y explica qué papel cumple ARP. |
| **Mensajería** · `modulo/mensajeria` | **Intermedia-alta.** WebSocket, DTLS, SCTP e ICE. El eco WebSocket y el canal de datos WebRTC están listos. Repite las pruebas y explica los estados de DTLS y SCTP. | Integra la explicación del código a partir de los archivos y párrafos que aporta cada responsable. | Envía un mensaje y explica qué muestra el transporte del canal de datos. |
| **Video** · `modulo/video` | **Alta.** STUN, RTP, RTCP y TURN. Usa la sesión de video WebRTC incluida y verifica cómo se obtienen las evidencias de conectividad, medios y control. | Redacta su aporte sobre los medios en tiempo real. Los demás aportan sus propios párrafos sobre la importancia de los conceptos de redes. | Explica qué demuestra cada dato de la sesión de video. |

Cada integrante entrega las evidencias de las pruebas que complete, una conclusión breve y una diapositiva de su módulo. Las demos de Mensajería y Video se ejecutan por separado. Su explicación técnica requiere relacionar los estados y las estadísticas con cada protocolo. La dificultad de QUIC y ARP depende de la red de prueba.

## Qué falta programar o capturar

| Protocolo | Tarea del módulo | Cómo se sabe que quedó listo |
|---|---|---|
| **ICE** · Mensajería | En `dist/modulos/mensajeria/canal.js`, consulta `getStats()` después de abrir el canal y antes de cerrar los pares. Muestra en la ficha ICE el par seleccionado y los tipos de candidato local y remoto. | El par coincide con el transporte activo y la evidencia muestra su identificador o sus candidatos y el estado de la conexión. |
| **TURN** · Video | En `dist/modulos/video/sesion.js`, añade una modalidad de retransmisión que acepte un servidor TURN de prueba en tiempo de ejecución. Si el cambio requiere extender `crearPares`, conserva la configuración por defecto para las demás demos. | La sesión de prueba envía o recibe datos con un candidato seleccionado de tipo `relay`. El registro indica el resultado y mantiene las credenciales fuera del proyecto. |
| **ICMPv6** · Direccionamiento | En una red IPv6 local, abre desde Chrome el sitio de un equipo de prueba y captura en la interfaz activa. Guarda la evidencia en `evidencias/direccionamiento/` y aclara los pasos en `dist/modulos/direccionamiento/index.html` si hace falta. | La captura muestra la solicitud y el anuncio de vecino vinculados al acceso de Chrome, con una nota sobre el papel del sistema operativo. |

**Navegación y Transporte** pueden empezar con el código existente. Su responsabilidad es reproducir las pruebas, registrar qué observaron en su entorno y dejar las instrucciones lo bastante precisas para que otra persona pueda repetirlas. Si descubren un error en su módulo, pueden corregirlo en su rama.

## Guion breve para la exposición

- **Apertura.** Quien abra la exposición presenta la pregunta del proyecto, el navegador elegido y cómo se recoge una evidencia.
- **Cinco módulos.** Una diapositiva por persona con su acción de prueba, una captura legible y el dato exacto que demuestra el protocolo. Durante la exposición se puede acompañar la captura con una demo de la web.
- **Cierre.** Una diapositiva con los resultados comprobados y la conclusión del equipo. Los anexos reúnen las evidencias de los protocolos comprobados.

La presentación es el apoyo visual de la exposición. En el módulo Video se usa un clip o animación de prueba para generar tráfico WebRTC y explicar la conectividad, el flujo de medios y los informes del receptor. El PDF pide presentación y exposición grupal.

## Fechas internas propuestas

| Fecha | Hito | Comprobación |
|---|---|---|
| 26–27 nov. | Confirmar responsables y accesos, consultar al docente y obtener una primera evidencia por módulo | Repetir la evidencia piloto y probar temprano IPv6, ARP, QUIC y WebRTC en los equipos que se usarán. |
| 28–29 nov. | Completar módulos y capturas | Cada integrante sube cambios y los registros de su módulo. Otra persona del equipo intenta repetir al menos una prueba del módulo. |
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

La guía tiene 18 protocolos distribuidos en los cinco módulos. Queda confirmar el criterio del docente para las versiones de IP y los casos observados en la red local. ICE, TURN e ICMPv6 siguen pendientes.

## Para cada integrante o su agente

1. Lee el alcance de tu módulo y consulta los números y pasos de sus pruebas en [la guía técnica](VERIFICACION.md#pruebas-por-módulo).
2. Usa la rama de tu módulo en GitHub y limita tus cambios a tu carpeta de módulo y a tu carpeta de evidencias. Para el eco de Mensajería, trabaja en `servidores/mensajeria/`. Acuerda por separado cualquier cambio común.
3. Ejecuta las pruebas en Chrome. Completa una fila del CSV por cada prueba y guarda las evidencias con nombres que permitan encontrarlas. Redacta tu aporte en el informe existente.
4. Comprueba que otra persona puede abrir el módulo y repetir la prueba con tus instrucciones. Haz un commit descriptivo y abre un pull request a `main` para la revisión cruzada.
5. El cambio se considera listo cuando otra persona puede reproducir las pruebas que entregas. En el pull request, resume qué puede ejecutar el profesor, enlaza tus evidencias y señala tu aporte al informe. Una prueba inconclusa requiere repetición o sustitución antes del cierre.
