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
    // Acepta tanto "contraseña" como "password" para mayor compatibilidad
    const usuario = req.body.usuario;
    const contrasena = req.body.contraseña ?? req.body.password;

    // Validación de campos obligatorios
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

    // Verifica si el usuario ya existe
    const usuarioExistente = buscarPorUsuario(usuario);
    if (usuarioExistente) {
      return res.status(409).json({
        autenticado: false,
        mensaje: "Error en el registro: el usuario ya se encuentra registrado."
      });
    }

    // Crea el usuario con contraseña cifrada
    const nuevo = crearUsuario(usuario, contrasena);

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
 * Si es correcta: mensaje de autenticación satisfactoria.
 * Si no es correcta: error en la autenticación.
 */
function iniciarSesion(req, res) {
  try {
    const usuario = req.body.usuario;
    const contrasena = req.body.contraseña ?? req.body.password;

    // Validación de entrada
    if (!usuario || !contrasena) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: debe proporcionar usuario y contraseña."
      });
    }

    // Busca el usuario en el almacén
    const encontrado = buscarPorUsuario(usuario);
    if (!encontrado) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: credenciales inválidas."
      });
    }

    // Compara la contraseña ingresada contra el hash almacenado
    const passwordValida = bcrypt.compareSync(String(contrasena), encontrado.passwordHash);
    if (!passwordValida) {
      return res.status(401).json({
        autenticado: false,
        mensaje: "Error en la autenticación: credenciales inválidas."
      });
    }

    // Autenticación exitosa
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
