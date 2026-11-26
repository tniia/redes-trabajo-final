import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';

const host = '127.0.0.1';
const puerto = 8767;
const origenes = new Set(['http://127.0.0.1:8765', 'http://localhost:8765']);

const servidor = createServer((_solicitud, respuesta) => {
  respuesta.writeHead(404).end();
});

const eco = new WebSocketServer({ noServer: true, maxPayload: 2048 });

eco.on('connection', (cliente) => {
  cliente.on('error', () => cliente.terminate());
  cliente.on('message', (mensaje, binario) => {
    if (binario) {
      cliente.close(1003, 'Solo mensajes de texto');
      return;
    }
    cliente.send(mensaje, { binary: false });
  });
});

servidor.on('upgrade', (solicitud, conexion, datos) => {
  if (solicitud.url !== '/eco' || !origenes.has(solicitud.headers.origin)) {
    conexion.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
    return;
  }

  eco.handleUpgrade(solicitud, conexion, datos, (cliente) => {
    eco.emit('connection', cliente);
  });
});

servidor.on('error', (error) => {
  console.error(`No se pudo iniciar el servidor WebSocket: ${error.message}`);
  process.exitCode = 1;
});

servidor.listen(puerto, host, () => {
  console.log(`Servidor de eco en ws://${host}:${puerto}/eco`);
});
