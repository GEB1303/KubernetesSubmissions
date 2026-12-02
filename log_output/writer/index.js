const fs = require('fs');                              // Módulo de Node para leer y escribir archivos
const path = require('path');                          // Ayuda a construir rutas de archivos

const dir = '/usr/src/app/files';                      // Carpeta del "cajón" compartido (emptyDir)
const file = path.join(dir, 'log.txt');                // Archivo donde se dejan las notas
const id = crypto.randomUUID();                        // Texto aleatorio, generado UNA vez al arrancar

fs.mkdirSync(dir, { recursive: true });                // Crea la carpeta si no existe (útil al probar con Docker)

setInterval(() => {                                    // Cada 5 segundos...
  const line = `${new Date().toISOString()}: ${id}\n`; // ...arma la línea "hora: id"
  fs.appendFileSync(file, line);                       // ...la agrega al final del archivo
  console.log(line.trim());                            // ...y también la muestra en los logs
}, 5000);
