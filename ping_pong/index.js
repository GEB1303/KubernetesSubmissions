const http = require('http');                         // Módulo de Node para crear servidores web
const fs = require('fs');                             // Módulo de Node para leer y escribir archivos
const path = require('path');                         // Ayuda a construir rutas de archivos

const PORT = process.env.PORT || 3000;                // Puerto: variable PORT o 3000 por defecto
const dir = '/usr/src/app/data';                      // Carpeta de la bodega compartida (PVC)
const file = path.join(dir, 'pingpong.txt');          // Archivo donde se guarda el contador

fs.mkdirSync(dir, { recursive: true });               // Crea la carpeta si no existe (útil al probar con Docker)
let counter = fs.existsSync(file)                     // Al arrancar: ¿ya hay un contador guardado?
  ? Number(fs.readFileSync(file, 'utf8')) || 0        // Sí: continúa desde ese número
  : 0;                                                // No: empieza en 0

const server = http.createServer((req, res) => {      // Atiende cada petición HTTP
  if (req.url === '/pingpong') {                      // Solo responde en la ruta /pingpong
    res.writeHead(200, { 'Content-Type': 'text/plain' }); // 200 = OK; responde texto plano
    res.end(`pong ${counter}`);                       // Responde con el valor actual del contador
    counter++;                                        // Suma 1 para la siguiente visita
    fs.writeFileSync(file, String(counter));          // Guarda el nuevo valor en la bodega
  } else {                                            // Cualquier otra ruta...
    res.writeHead(404);                               // ...responde 404 = "no encontrado"
    res.end('Not found');
  }
});

server.listen(PORT, () => {                           // Empieza a escuchar en el puerto
  console.log(`Server started in port ${PORT}, counter = ${counter}`); // Avisa que arrancó y desde qué número
});
