# Documentación de la API — Servicio Web de Registro e Inicio de Sesión

**Base URL (entorno local):** `http://localhost:4000/api/auth`

Todas las respuestas del servicio son en formato **JSON** y siguen una
estructura consistente:

```json
{
  "ok": true,
  "mensaje": "Descripción legible del resultado",
  "data": { }
}
```

- `ok`: booleano que indica si la operación fue exitosa.
- `mensaje`: mensaje descriptivo, pensado para mostrarse al usuario final.
- `data`: objeto con la información solicitada (solo presente cuando aplica).

---

## 1. Registrar usuario

Crea una nueva cuenta de usuario en el servicio.

| Método | Endpoint             |
|--------|-----------------------|
| POST   | `/api/auth/registro`  |

### Cuerpo de la petición

```json
{
  "usuario": "juan.garzon",
  "password": "Clave1234"
}
```

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| usuario | string | Sí | 4 a 50 caracteres; solo letras, números, puntos, guiones y guiones bajos |
| password | string | Sí | Mínimo 8 caracteres; al menos una letra y un número |

### Respuestas posibles

**201 Created** — Usuario registrado correctamente:
```json
{
  "ok": true,
  "mensaje": "Usuario registrado correctamente.",
  "data": { "id": 1, "usuario": "juan.garzon" }
}
```

**400 Bad Request** — Datos inválidos (ejemplo: contraseña muy corta):
```json
{ "ok": false, "mensaje": "La contraseña debe tener mínimo 8 caracteres." }
```

**409 Conflict** — El usuario ya existe:
```json
{ "ok": false, "mensaje": "El nombre de usuario ya está registrado." }
```

---

## 2. Iniciar sesión

Autentica un usuario a partir de su usuario y contraseña. Es el
endpoint central de esta evidencia.

| Método | Endpoint            |
|--------|----------------------|
| POST   | `/api/auth/login`   |

### Cuerpo de la petición

```json
{
  "usuario": "juan.garzon",
  "password": "Clave1234"
}
```

### Respuestas posibles

**200 OK** — Autenticación satisfactoria:
```json
{
  "ok": true,
  "mensaje": "Autenticación satisfactoria.",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "usuario": { "id": 1, "usuario": "juan.garzon" }
  }
}
```

**400 Bad Request** — Falta el usuario o la contraseña en la petición:
```json
{ "ok": false, "mensaje": "Debes indicar usuario y contraseña." }
```

**401 Unauthorized** — Error en la autenticación (usuario inexistente
o contraseña incorrecta; se responde el mismo mensaje genérico en
ambos casos por seguridad):
```json
{ "ok": false, "mensaje": "Error en la autenticación: usuario o contraseña incorrectos." }
```

---

## 3. Obtener perfil (endpoint protegido)

Devuelve los datos del usuario autenticado. Sirve como ejemplo de uso
práctico del token JWT obtenido en el login, típico de una API REST
sin estado (*stateless*).

| Método | Endpoint             |
|--------|-----------------------|
| GET    | `/api/auth/perfil`   |

### Encabezados requeridos

```
Authorization: Bearer <token obtenido en el login>
```

### Respuestas posibles

**200 OK**:
```json
{
  "ok": true,
  "data": {
    "id": 1,
    "usuario": "juan.garzon",
    "creado_en": "2026-07-08T10:00:00.000Z",
    "ultimo_login": "2026-07-08T10:05:00.000Z"
  }
}
```

**401 Unauthorized** — Token ausente, inválido o expirado:
```json
{ "ok": false, "mensaje": "No se proporcionó un token de acceso." }
```

---

## Resumen de códigos de estado HTTP usados

| Código | Significado en este servicio |
|---|---|
| 200 | Operación exitosa (login, consulta de perfil) |
| 201 | Recurso creado exitosamente (registro de usuario) |
| 400 | La petición tiene datos inválidos o incompletos |
| 401 | Autenticación fallida o token inválido/ausente |
| 404 | Endpoint inexistente |
| 409 | Conflicto: el usuario ya existe |
| 500 | Error interno del servidor |

## Pruebas manuales con cURL

```bash
# Registrar un usuario
curl -X POST http://localhost:4000/api/auth/registro \
  -H "Content-Type: application/json" \
  -d '{"usuario":"juan.garzon","password":"Clave1234"}'

# Iniciar sesion
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"juan.garzon","password":"Clave1234"}'

# Consultar perfil (reemplazar <TOKEN> por el token recibido en el login)
curl http://localhost:4000/api/auth/perfil \
  -H "Authorization: Bearer <TOKEN>"
```

También se incluye la colección `docs/coleccion_postman.json`, lista
para importar en Postman o en Insomnia.
