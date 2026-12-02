const http = require('http');                          // Módulo de Node para crear servidores web
const fs = require('fs');                              // Módulo de Node para leer archivos

const PORT = process.env.PORT || 3000;                 // Puerto: variable PORT o 3000 por defecto
const logFile = '/usr/src/app/files/log.txt';          // Cajón interno (emptyDir): notas del writer
const pongFile = '/usr/src/app/data/pingpong.txt';     // Bodega compartida (PVC): contador de ping-pong

const lastLine = () => {                               // Devuelve la nota más reciente del writer
  if (!fs.existsSync(logFile)) return null;            // Si el writer aún no escribe nada, no hay nota
  const lines = fs.readFileSync(logFile, 'utf8').trim().split('\n'); // Lee todo y lo separa por líneas
  return lines[lines.length - 1];                      // Toma la última línea
};

const pongs = () =>                                    // Devuelve el contador de ping-pong
  fs.existsSync(pongFile)                              // ¿Ping-pong ya guardó algo en la bodega?
    ? Number(fs.readFileSync(pongFile, 'utf8')) || 0   // Sí: usa ese número
    : 0;                                               // No: todavía 0 visitas

const server = http.createServer((req, res) => {       // La "ventanilla": atiende cada petición HTTP
  const line = lastLine();                             // Busca la nota más reciente
  if (!line) {                                         // Si todavía no hay nota...
    res.writeHead(503, { 'Content-Type': 'text/plain' }); // 503 = servicio aún no listo
    return res.end('No log yet, try again in a few seconds');
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' }); // 200 = OK; responde texto plano
  res.end(`${line}.\nPing / Pongs: ${pongs()}`);       // Nota + contador, con el formato del ejercicio
});

server.listen(PORT, () => console.log(`Server started in port ${PORT}`)); // Avisa en los logs que arrancó
