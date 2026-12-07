# Endpoints - VERIFYID Auth API (http://localhost:3000)

## 1. GET /
- Descripcion: Estado del servicio y rutas disponibles.
- Respuesta esperada (200 OK): JSON con estado "activo" y rutas de registro y login.

## 2. POST /api/auth/register
- Descripcion: Registra un usuario nuevo en el sistema.
- Body JSON: {"usuario":"operador02","contraseña":"Password123*"}
- Respuesta esperada: 201 Created al registrar o 409 Conflict si ya existe.

## 3. POST /api/auth/login
- Descripcion: Autentica un usuario existente.
- Body JSON exito: {"usuario":"operador01","contraseña":"Admin123*"}
- Body JSON error: {"usuario":"operador01","contraseña":"claveIncorrecta"}
- Respuesta esperada: 200 OK con credenciales validas o 401 Unauthorized con credenciales invalidas.
