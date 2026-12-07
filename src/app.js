/* =========================================================
   VERIFYID AUTH API - APP.JS
   Punto de entrada del servicio web REST para registro e
   inicio de sesión (Evidencia GA7-220501096-AA5-EV03).
   ========================================================= */

const express = require("express");
const { registrarUsuario, iniciarSesion } = require("./controllers/authController");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para interpretar cuerpos JSON en las peticiones HTTP
app.use(express.json());

// Manejo de JSON mal formado en el cuerpo de la petición
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      autenticado: false,
      mensaje: "Error en la solicitud: el cuerpo JSON no tiene un formato válido."
    });
  }
  return next(err);
});

// Ruta raíz informativa del servicio
app.get("/", (req, res) => {
  res.status(200).json({
    servicio: "VERIFYID Auth API",
    version: "1.0.0",
    estado: "activo",
    endpoints: {
      estado: "GET /",
      registro: "POST /api/auth/register",
      login: "POST /api/auth/login"
    }
  });
});

// Endpoints requeridos: registro e inicio de sesión
app.post("/api/auth/register", registrarUsuario);
app.post("/api/auth/login", iniciarSesion);

// Ruta no encontrada (404)
app.use((req, res) => {
  res.status(404).json({
    autenticado: false,
    mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
});

// Inicia el servidor HTTP
app.listen(PORT, () => {
  console.log(`Servicio VERIFYID Auth API escuchando en http://localhost:${PORT}`);
});
