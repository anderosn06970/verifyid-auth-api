/* =========================================================
   VERIFYID AUTH API - AUTH CONTROLLER
   Controlador de registro e inicio de sesión.
   Valida credenciales y devuelve respuestas claras de éxito o error.
   ========================================================= */

const bcrypt = require("bcryptjs");
const { buscarPorUsuario, crearUsuario } = require("../data/usersStore");

/**
 * POST /api/auth/register
 * Registra un nuevo usuario recibiendo "usuario" y "contraseña".
 */
function registrarUsuario(req, res) {
  try {
    const body = req.body ?? {};
    const usuario = body.usuario;
    const contrasena = body.contraseña ?? body.password;

    if (!usuario || typeof usuario !== "string" || !usuario.trim()) {
      return res.status(400).json({
        autenticado: false,
        mensaje: "Error en el registro: el campo 'usuario' es obligatorio."
      });
    }

    if (!contrasena || typeof contrasena !== "string" || contrasena.length < 6) {
      return res.status(400).json({
        autenticado: false,
        mensaje: "Error en el registro: la 'contraseña' es obligatoria y debe tener al menos 6 caracteres."
      });
    }

    const usuarioLimpio = usuario.trim();
    const usuarioExistente = buscarPorUsuario(usuarioLimpio);
    if (usuarioExistente) {
      return res.status(409).json({
        autenticado: false,
        mensaje: "Error en el registro: el usuario ya se encuentra registrado."
      });
    }

    const nuevo = crearUsuario(usuarioLimpio, contrasena);

    return res.status(201).json({
      autenticado: true,
      mensaje: "Usuario registrado satisfactoriamente en VERIFYID.",
      usuario: {
        id: nuevo.id,
        usuario: nuevo.usuario,
        rol: nuevo.rol
      }
    });
  } catch (error) {
    return res.status(500).json({
      autenticado: false,
      mensaje: "Error interno del servidor al procesar el registro.",
      detalle: error.message
    });
  }
}

/**
 * POST /api/auth/login
 * Autentica un usuario recibiendo "usuario" y "contraseña".
 */
function iniciarSesion(req, res) {
  try {
    const body = req.body ?? {};
    const usuario = body.usuario;
    const contrasena = body.contraseña ?? body.password;

    if (!usuario || typeof usuario !== "string" || !usuario.trim() || !contrasena) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: debe proporcionar usuario y contraseña."
      });
    }

    const encontrado = buscarPorUsuario(usuario.trim());
    if (!encontrado) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: credenciales inválidas."
      });
    }

    const passwordValida = bcrypt.compareSync(String(contrasena), encontrado.passwordHash);
    if (!passwordValida) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: credenciales inválidas."
      });
    }

    return res.status(200).json({
      autenticado: true,
      mensaje: "Autenticación satisfactoria. Bienvenido al servicio VERIFYID.",
      usuario: {
        id: encontrado.id,
        usuario: encontrado.usuario,
        rol: encontrado.rol
      }
    });
  } catch (error) {
    return res.status(500).json({
      autenticado: false,
      mensaje: "Error en la autenticación: ocurrió un fallo inesperado en el servidor.",
      detalle: error.message
    });
  }
}

module.exports = {
  registrarUsuario,
  iniciarSesion
};
