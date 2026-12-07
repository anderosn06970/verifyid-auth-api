/* =========================================================
   VERIFYID AUTH API - USERS STORE
   Almacenamiento temporal de usuarios en memoria para pruebas
   de registro e inicio de sesión (GA7-220501096-AA5-EV01).
   ========================================================= */

const bcrypt = require("bcryptjs");

// Pre-cargamos un usuario operador de ejemplo con contraseña hasheada ("Admin123*")
const usuarios = [
  {
    id: 1,
    usuario: "operador01",
    passwordHash: bcrypt.hashSync("Admin123*", 10),
    rol: "operador",
    creadoEn: new Date().toISOString()
  }
];

/**
 * Busca un usuario por su nombre de usuario (insensible a mayúsculas).
 * @param {string} nombreUsuario
 * @returns {object|undefined}
 */
function buscarPorUsuario(nombreUsuario) {
  if (!nombreUsuario || typeof nombreUsuario !== "string") {
    return undefined;
  }
  const normalizado = nombreUsuario.trim().toLowerCase();
  return usuarios.find((u) => u.usuario.toLowerCase() === normalizado);
}

/**
 * Registra un nuevo usuario guardando su contraseña cifrada con bcrypt.
 * @param {string} nombreUsuario
 * @param {string} passwordPlano
 * @returns {object}
 */
function crearUsuario(nombreUsuario, passwordPlano) {
  const passwordHash = bcrypt.hashSync(passwordPlano, 10);
  const nuevoUsuario = {
    id: usuarios.length + 1,
    usuario: nombreUsuario.trim(),
    passwordHash,
    rol: "operador",
    creadoEn: new Date().toISOString()
  };

  usuarios.push(nuevoUsuario);
  return nuevoUsuario;
}

module.exports = {
  usuarios,
  buscarPorUsuario,
  crearUsuario
};
