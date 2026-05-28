// Servidor HTTP básico utilizando el módulo nativo de Node.js
const http = require('http');

// Configuración del servidor
const server = http.createServer((req, res) => {
  // Configurar las cabeceras para permitir respuestas JSON y CORS
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Manejo de la petición OPTIONS (Preflight) para CORS
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Ruta de inicio de sesión (Login) utilizando método POST
  if (req.url === '/api/login' && req.method === 'POST') {
    let cuerpo = '';

    // Leer los datos que llegan en la petición
    req.on('data', chunk => {
      cuerpo += chunk.toString();
    });

    // Una vez recibidos todos los datos, procesar la autenticación
    req.on('end', () => {
      try {
        const datos = JSON.parse(cuerpo);

        // Validación de credenciales quemadas (Hardcoded) para la evidencia
        if (datos.usuario === 'admin' && datos.contrasena === '1234') {
          res.writeHead(200);
          res.end(JSON.stringify({ 
            success: true, 
            mensaje: "Autenticación satisfactoria" 
          }));
        } else {
          res.writeHead(401);
          res.end(JSON.stringify({ 
            success: false, 
            mensaje: "Error en la autenticación" 
          }));
        }
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ 
          mensaje: "Error en el formato de los datos" 
        }));
      }
    });
  } else {
    // Respuesta para cualquier otra ruta no definida
    res.writeHead(404);
    res.end(JSON.stringify({ 
      mensaje: "Ruta no encontrada" 
    }));
  }
});

// Arrancar el servidor en el puerto 3000 con las comillas corregidas
server.listen(3000, () => {
  console.log("Servicio Web del Gestor de Inventario ejecutándose en http://localhost:3000");
});
