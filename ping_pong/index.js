const http = require('http');                         // Modulo de Node para crear servidores web

const PORT = process.env.PORT || 3000;                // Puerto: variable PORT o 3000 por defecto
let counter = 0;                                      // Contador en memoria (se reinicia si el pod se reinicia)

const server = http.createServer((req, res) => {      // Atiende cada peticion HTTP
  if (req.url === '/pingpong') {                      // Ruta que incrementa el contador
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`pong ${counter}`);                       // Responde "pong N" con el valor actual
    counter++;                                        // Suma 1 para la siguiente visita
  } else if (req.url === '/pongs') {                  // NUEVO: endpoint que solo informa el total
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(String(counter));                         // Devuelve el numero de pongs (para log-output)
  } else {                                            // Cualquier otra ruta...
    res.writeHead(404);                               // ...responde 404 = "no encontrado"
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});
