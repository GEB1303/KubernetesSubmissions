const http = require('http');                          // Modulo de Node para crear servidores web
const fs = require('fs');                              // Modulo de Node para leer archivos

const PORT = process.env.PORT || 3000;                 // Puerto: variable PORT o 3000 por defecto
const logFile = '/usr/src/app/files/log.txt';          // Cajon interno (emptyDir): notas del writer
const PINGPONG_URL = 'http://ping-pong-svc:2345/pongs'; // A quien le pedimos el contador por HTTP

const lastLine = () => {                               // Devuelve la nota mas reciente del writer
  if (!fs.existsSync(logFile)) return null;
  const lines = fs.readFileSync(logFile, 'utf8').trim().split('\n');
  return lines[lines.length - 1];
};

async function getPongs() {                            // Pide el contador a ping-pong por HTTP
  try {
    const res = await fetch(PINGPONG_URL);             // Llama a ping-pong-svc por su nombre DNS
    return (await res.text()).trim();                  // Devuelve el numero que respondio
  } catch {
    return 'N/A';                                      // Si ping-pong no responde, lo marcamos
  }
}

const server = http.createServer(async (req, res) => { // La ventanilla HTTP
  const line = lastLine();                             // Busca la nota mas reciente
  if (!line) {                                         // Si todavia no hay nota...
    res.writeHead(503, { 'Content-Type': 'text/plain' });
    return res.end('No log yet, try again in a few seconds');
  }
  const pongs = await getPongs();                      // Pide el contador por HTTP
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`${line}.\nPing / Pongs: ${pongs}`);         // Nota + contador, mismo formato del ejercicio
});

server.listen(PORT, () => console.log(`Server started in port ${PORT}`));
