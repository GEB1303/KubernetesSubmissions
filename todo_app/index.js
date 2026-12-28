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
    return Date.now() - fs.statSync(IMG_PATH).mtimeMs < CACHE_MS;
  } catch {
    return false;
  }
}

async function refreshImage() {                        // Descarga una imagen nueva y la guarda
  const res = await fetch('https://picsum.photos/1200');
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(IMG_PATH, buf);
}

const html = `<!DOCTYPE html>
<html>
  <head><title>Todo App</title></head>
  <body>
    <h1>Todo App</h1>
    <img src="/image" alt="random" width="400">
    <form>
      <!-- campo de texto: el navegador no deja escribir mas de 140 caracteres -->
      <input type="text" name="todo" maxlength="140" placeholder="Enter a new todo (max 140 characters)">
      <!-- boton Enviar: aun no manda el todo a ningun lado -->
      <button type="submit">Send</button>
    </form>
    <h2>Todos</h2>
    <!-- lista de todos hardcodeados -->
    <ul>
      <li>Learn Kubernetes basics</li>
      <li>Deploy application to cluster</li>
      <li>Configure persistent volumes</li>
    </ul>
  </body>
</html>`;

const server = http.createServer(async (req, res) => {
  if (req.url === '/image') {                          // peticion de la imagen
    if (!imageIsFresh()) {
      try { await refreshImage(); }
      catch (e) { console.log('fetch failed:', e.message); }
    }
    res.writeHead(200, { 'Content-Type': 'image/jpeg' });
    fs.createReadStream(IMG_PATH).pipe(res);
  } else {                                             // cualquier otra ruta → pagina HTML
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  }
});

server.listen(PORT, () => console.log(`Server started in port ${PORT}`));
