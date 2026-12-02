# Plan técnico por módulos

**Tema:** verificación de protocolos de red al navegar y comunicarse en Chrome. **Docente:** Mg. Roni Guillermo Apaza Aceituno. **Curso:** Redes y Comunicación de Datos, 2026B.

## División técnica en cinco módulos

El equipo elegirá responsables después de revisar el alcance y la dificultad de cada módulo. Cada persona modifica su carpeta en `dist/modulos/` y su carpeta en `evidencias/`. Cada rama parte de `main` y puede ejecutarse con el mismo servidor. Una prueba externa usa su propio destino y una demo WebRTC establece sus propios pares. Las revisiones cruzadas empiezan al tener un borrador que se pueda repetir.

| Módulo y rama | Pruebas y dificultad estimada |
|---|---|
| **Navegación** · `modulo/navegacion` | **Inicial.** Repite HTTP, DNS y TLS y conserva evidencia de la solicitud, la resolución del dominio y la conexión segura. |
| **Transporte** · `modulo/transporte` | **Intermedia.** Comprueba TCP, UDP y QUIC. Usa el recurso TCP local y una conexión que negocie HTTP/3. |
| **Direccionamiento** · `modulo/direccionamiento` | **Intermedia.** Repite IPv4, IPv6 y ARP y completa ICMPv6. Usa loopback para las pruebas IP locales y una interfaz activa para las pruebas entre vecinos. |
| **Mensajería** · `modulo/mensajeria` | **Intermedia-alta.** Repite el eco WebSocket y el canal WebRTC para DTLS y SCTP. Completa la lectura de ICE. |
| **Video** · `modulo/video` | **Alta.** Usa la sesión WebRTC incluida para comprobar STUN, RTP y RTCP. Añade la prueba TURN con un servidor de prueba. |

Las demos de Mensajería y Video se ejecutan por separado. La dificultad de QUIC y ARP depende de la red de prueba.

## Qué falta programar o capturar

| Protocolo | Tarea del módulo | Cómo se sabe que quedó listo |
|---|---|---|
| **ICE** · Mensajería | En `dist/modulos/mensajeria/canal.js`, consulta `getStats()` después de abrir el canal y antes de cerrar los pares. Muestra en la ficha ICE el par seleccionado y los tipos de candidato local y remoto. | El par coincide con el transporte activo y la evidencia muestra su identificador o sus candidatos y el estado de la conexión. |
| **TURN** · Video | En `dist/modulos/video/sesion.js`, añade una modalidad de retransmisión que acepte un servidor TURN de prueba en tiempo de ejecución. Si el cambio requiere extender `crearPares`, conserva la configuración por defecto para las demás demos. | La sesión de prueba envía o recibe datos con un candidato seleccionado de tipo `relay`. El registro indica el resultado y mantiene las credenciales fuera del proyecto. |
| **ICMPv6** · Direccionamiento | En una red IPv6 local, abre desde Chrome el sitio de un equipo de prueba y captura en la interfaz activa. Guarda la evidencia en `evidencias/direccionamiento/` y aclara los pasos en `dist/modulos/direccionamiento/index.html` si hace falta. | La captura muestra la solicitud y el anuncio de vecino vinculados al acceso de Chrome, con una nota sobre el papel del sistema operativo. |

**Navegación y Transporte** pueden empezar con el código existente. Su responsabilidad es reproducir las pruebas, registrar qué observaron en su entorno y dejar las instrucciones lo bastante precisas para que otra persona pueda repetirlas. Si descubren un error en su módulo, pueden corregirlo en su rama.

## Criterio de verificación

Reúne al menos 15 protocolos con evidencia localizable. Registra la versión de Chrome, el método y el resultado. La aplicación debe poder arrancar desde una copia limpia siguiendo el [README](../README.md).

El PDF lista HTTP, DNS, FTP y «SMPTP» como ejemplos. Conviene confirmar si el docente espera FTP y SMTP y si cuenta protocolos observados en la interfaz del sistema durante una acción de Chrome. Resolverlo antes de cerrar la lista. Registrar cualquier ejemplo de compatibilidad como tal con navegador, versión y resultado.

La guía tiene 18 protocolos distribuidos en los cinco módulos. Queda confirmar el criterio del docente para las versiones de IP y los casos observados en la red local. ICE, TURN e ICMPv6 siguen pendientes.

## Para cada integrante o su agente

1. Lee el alcance de tu módulo y consulta los números y pasos de sus pruebas en [la guía técnica](VERIFICACION.md#pruebas-por-módulo).
2. Actualiza la rama de tu módulo con `main` y trabaja en tu carpeta de módulo y en tu carpeta de evidencias. Para el eco de Mensajería, usa `servidores/mensajeria/`. Acuerda con el equipo cualquier cambio común.
3. Ejecuta las pruebas en Chrome. Completa una fila del CSV por cada prueba y guarda las evidencias con nombres que permitan encontrarlas.
4. Comprueba que otra persona puede abrir el módulo y repetir la prueba con tus instrucciones. Haz un commit descriptivo y abre un pull request a `main` para la revisión cruzada.
5. En el pull request, resume qué cambió, cómo se verifica y dónde están las evidencias. Una prueba inconclusa queda registrada con su limitación.
