# Documentación de Servicios Web — VERIFYID Auth API

## 1. Información general del servicio
- **Proyecto:** VERIFYID (verifyid-auth-api)
- **Evidencia:** GA7-220501096-AA5-EV03 — Diseño y desarrollo de servicios web – proyecto
- **Arquitectura:** API REST construida con Node.js y Express
- **URL base local:** http://localhost:3000
- **Formato de datos:** JSON (Content-Type: application/json)
- **Repositorio:** https://github.com/anderosn06970/verifyid-auth-api

---

## 2. Arquitectura y organización del código
- `src/app.js`: Configura Express, el parser JSON, el manejo de JSON inválido (400), las rutas y el manejador de rutas no encontradas (404).
- `src/controllers/authController.js`: Implementa la lógica de registro e inicio de sesión, validación de campos, cifrado/comparación de contraseñas y respuestas HTTP.
- `src/data/usersStore.js`: Administra la consulta y creación de usuarios del sistema.

---

## 3. Especificación detallada de cada servicio

### 3.1. Estado y disponibilidad del servicio
- **Propósito:** Verificar que el servidor de autenticación VERIFYID está activo y consultar las rutas disponibles.
- **Método y ruta:** `GET /`
- **Parámetros / Body:** No requiere cuerpo ni parámetros.
- **Respuesta exitosa (200 OK):**
  `{"servicio": "VERIFYID Auth API", "version": "1.0.0", "estado": "activo", "endpoints": {"estado": "GET /", "registro": "POST /api/auth/register", "login": "POST /api/auth/login"}}`

### 3.2. Registro de usuario
- **Propósito:** Registrar un nuevo usuario en VERIFYID con contraseña cifrada, validando datos obligatorios y evitando duplicados.
- **Método y ruta:** `POST /api/auth/register`
- **Cuerpo de entrada (JSON):** `{"usuario": "operador03", "contraseña": "Password123*"}`
- **Códigos de respuesta:**
  - `201 Created`: Usuario creado exitosamente (devuelve `autenticado: true`, `mensaje` y datos del usuario sin contraseña).
  - `400 Bad Request`: Faltan campos obligatorios, la contraseña tiene menos de 6 caracteres o el JSON es inválido.
  - `409 Conflict`: El nombre de usuario ya existe.
  - `500 Internal Server Error`: Error inesperado en el servidor.
- **Ejemplo de respuesta (201 Created):**
  `{"autenticado": true, "mensaje": "Usuario registrado satisfactoriamente en VERIFYID.", "usuario": {"id": 2, "usuario": "operador03", "rol": "operador"}}`

### 3.3. Inicio de sesión (autenticación)
- **Propósito:** Validar las credenciales de un usuario existente comparando su contraseña contra el hash almacenado.
- **Método y ruta:** `POST /api/auth/login`
- **Cuerpo de entrada (JSON):** `{"usuario": "operador01", "contraseña": "Admin123*"}`
- **Códigos de respuesta:**
  - `200 OK`: Credenciales válidas (`autenticado: true` y datos del usuario).
  - `400 Bad Request`: Cuerpo JSON mal formado.
  - `401 Unauthorized`: Credenciales faltantes o incorrectas (`autenticado: false`).
  - `500 Internal Server Error`: Error inesperado en el servidor.
- **Ejemplo de respuesta (200 OK):**
  `{"autenticado": true, "mensaje": "Autenticación satisfactoria. Bienvenido al servicio VERIFYID.", "usuario": {"id": 1, "usuario": "operador01", "rol": "operador"}}`