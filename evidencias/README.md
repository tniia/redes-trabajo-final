# Registro de evidencias

Cada módulo tiene su propio `registro.csv`. Conserva las cabeceras y actualiza una fila por protocolo con la fecha, versión de Chrome, sistema, acción reproducible, evidencia y resultado. Si una fila aún se está probando, indica «pendiente». Si una acción produce varios protocolos, cada fila señala el dato específico que demuestra el suyo.

Guarda la evidencia en la misma carpeta del CSV, con un nombre como `http-devtools.png` o `rtcp-resumen.json`. Referencia ese nombre y, si aplica, el número de paquete o el campo de la estadística. Usa la matriz del informe para resumir cada registro y referenciar el anexo correspondiente.
