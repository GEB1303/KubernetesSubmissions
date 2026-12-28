const http = require('http');                         // Servidor web
const fs = require('fs');                              // Para leer/escribir archivos
const path = require('path');                          // Para armar rutas de archivo

const PORT = process.env.PORT || 3000;                 // Puerto (variable o 3000)
const FILES_DIR = '/app/files';                        // Carpeta montada en el volumen persistente
const IMG_PATH = path.join(FILES_DIR, 'image.jpg');    // Ruta del "póster" guardado
const CACHE_MS = 10 * 60 * 1000;                       // 10 minutos en milisegundos

fs.mkdirSync(FILES_DIR, { recursive: true });          // Asegura que la carpeta exista

function imageIsFresh() {                              // ¿El póster tiene menos de 10 min?
  try {
    return Date.now() - fs.statSync(IMG_PATH).mtimeMs < CACHE_MS;  // compara la fecha del archivo
  } catch {
    return false;                                      // si no existe, no está fresco
  }
}

async function refreshImage() {                        // Descarga una imagen nueva y la guarda
  const res = await fetch('https://picsum.photos/1200');
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(IMG_PATH, buf);                     // la "cuelga en la pared" (volumen)
}

const html = `<!DOCTYPE html>
<html>
  <head><title>Todo App</title></head>
  <body>
    <h1>Todo App</h1>
    <img src="/image" alt="random" width="400">        <!-- pide la imagen al endpoint /image -->
  </body>
</html>`;

const server = http.createServer(async (req, res) => {
  if (req.url === '/image') {                          // petición de la imagen
    if (!imageIsFresh()) {                             // si está vieja o no existe...
      try { await refreshImage(); }                    // ...descarga una nueva
      catch (e) { console.log('fetch failed:', e.message); }  // si falla, usa la vieja
    }
    res.writeHead(200, { 'Content-Type': 'image/jpeg' });
    fs.createReadStream(IMG_PATH).pipe(res);           // envía el archivo de imagen
  } else {                                             // cualquier otra ruta
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);                                     // envía la página HTML
  }
});

server.listen(PORT, () => console.log(`Server started in port ${PORT}`));
