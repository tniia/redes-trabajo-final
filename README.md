# Laboratorio de protocolos en Chrome

Trabajo final de Redes y Comunicación de Datos, 2026B. La aplicación genera tráfico reproducible en Chrome y guía las pruebas que se observan con DevTools, los diagnósticos del navegador o Wireshark. La pregunta del proyecto es qué protocolos podemos observar al navegar, intercambiar mensajes y transmitir video.

## Ejecutar

Desde la raíz del repositorio, en una terminal con Python 3:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Abre [el laboratorio](http://127.0.0.1:8765/) en Chrome. En Windows, usa `py -3` en lugar de `python3` si corresponde. Cada módulo también tiene su propia URL en `/modulos/`. El servidor solo comparte la carpeta de la web y escucha en este equipo.

Para recorrer el diseño desde los archivos, abre `dist/index.html`. Para ejecutar la solicitud del piloto HTTP, entra por el servidor local.

## Trabajar en equipo

- [Plan, reparto de desarrollo e informe, y criterios de entrega](docs/PLAN.md)
- [Guía de DevTools y protocolo de pruebas](docs/VERIFICACION.md)
- [Formato para registrar evidencias](evidencias/README.md)
- [Plantilla del informe de Redes](https://docs.google.com/document/d/1be_UWIql_KW5pv3pf1ZYgfE-e7-QCYuoG9_43l5sSJo)

La prueba HTTP sirve como ejemplo de una prueba ejecutable. Las demás fichas indican el procedimiento y la señal que debe verificar cada responsable. El resultado de cada prueba se registra en su módulo y en el informe del grupo.
