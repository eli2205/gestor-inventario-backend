// Se importa el módulo nativo HTTP de Node.js para crear el servicio web
const http = require('http');

// Definición del puerto en el que correrá el servidor local
const PORT = 3000;

/**
 * SERVICIO WEB / API DE AUTENTICACIÓN
 * DESCRIPCIÓN: Escucha peticiones de inicio de sesión, procesa el usuario
 * y contraseña recibidos, y retorna si la autenticación es válida o no.
 */
const server = http.createServer((req, res) => {
  
  // Configuración de cabeceras para permitir respuestas en formato JSON y evitar problemas de CORS
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Si es una petición de tipo OPTIONS (común en servicios web), respondemos OK y finalizamos
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // VALIDACIÓN DE LA RUTA: El servicio solo responderá en la ruta '/api/login' y por método POST
  if (req.url === '/api/login' && req.method === 'POST') {
    let cuerpo = '';

    // Se reciben los datos enviados desde el frontend por fragmentos (chunks)
    req.on('data', chunk => {
      cuerpo += chunk.toString();
    });

    // Una vez que se termina de recibir toda la información del usuario
    req.on('end', () => {
      try {
        // Se transforman los datos recibidos a un objeto JavaScript (JSON)
        const datos = JSON.parse(cuerpo);
        const { usuario, contrasena } = datos;

        // EVALUACIÓN DE CREDENCIALES (Tal como lo solicita el caso de la evidencia)
        // Simulamos un usuario administrador para el Gestor de Inventarios
        if (usuario === 'admin' && contrasena === '1234') {
          
          // CASO ÉXITO: Los datos son correctos
          res.writeHead(200);
          res.end(JSON.stringify({ 
            success: true,
            mensaje: "Autenticación satisfactoria" 
          }));
          
        } else {
          
          // CASO ERROR: El usuario o la contraseña no coinciden
          res.writeHead(401);
          res.end(JSON.stringify({ 
            success: false,
            mensaje: "Error en la autenticación" 
          }));
          
        }
      } catch (error) {
        // Control de errores en caso de recibir un formato de datos dañado
        res.writeHead(400);
        res.end(JSON.stringify({ mensaje: "Error al procesar los datos de entrada" }));
      }
    });

  } else {
    // Si intentan entrar a otra ruta diferente, el servicio web responde que no existe
    res.writeHead(404);
    res.end(JSON.stringify({ mensaje: "Ruta no encontrada" }));
  }
});

// Se activa el servidor para que empiece a escuchar las peticiones del proyecto
server.listen(PORT, () => {
  console.log(Servicio Web del Gestor de Inventario ejecutándose en http://localhost:${PORT});
});