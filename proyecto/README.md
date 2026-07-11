# Servicio Web de Registro e Inicio de Sesión — BARBIERE 11

**Evidencia:** GA7-220501096-AA5-EV01. Diseño y desarrollo de servicios web - caso.
**Aprendiz:** Juan Esteban Garzón Riaño
**Ficha:** 3186590
**Instructor:** José Hoover Marmolejo Betancourt
**SENA — Tecnología en Análisis y Desarrollo de Software**

## 1. Caso a resolver

> Se requiere realizar un servicio web para un registro y un inicio de
> sesión. El servicio recibirá un usuario y una contraseña; si la
> autenticación es correcta, debe retornar un mensaje de autenticación
> satisfactoria; en caso contrario, debe devolver error en la
> autenticación.

Este repositorio contiene el diseño y la codificación de dicho servicio
web como una **API REST independiente**, construida con Node.js y
Express, aplicando los conceptos vistos en el componente formativo
"Construcción API": diseño de endpoints, verbos y códigos de estado
HTTP, formato de respuesta consistente, autenticación basada en
tokens (JWT) y buenas prácticas de seguridad.

Aunque el servicio se diseñó de forma independiente (puede usarse desde
cualquier cliente HTTP), es funcionalmente equivalente y reutilizable
para cubrir la Historia de Usuario 1 / RF01 ("Iniciar sesión") del
proyecto BARBIERE 11.

## 2. Diseño de la API

| Método | Endpoint | Descripción | Requiere token |
|---|---|---|---|
| POST | `/api/auth/registro` | Registra un nuevo usuario | No |
| POST | `/api/auth/login` | Autentica un usuario (registro / inicio de sesión) | No |
| GET | `/api/auth/perfil` | Devuelve los datos del usuario autenticado | Sí |

La documentación detallada de cada endpoint (parámetros, ejemplos de
petición/respuesta y códigos de estado) está en
[`docs/API.md`](docs/API.md). También se incluye una colección de
Postman lista para importar en
[`docs/coleccion_postman.json`](docs/coleccion_postman.json).

### Formato de respuesta

Todas las respuestas siguen la misma estructura JSON:

```json
{ "ok": true, "mensaje": "...", "data": { } }
```

### Reglas de negocio implementadas

- El nombre de usuario debe ser único, entre 4 y 50 caracteres.
- La contraseña debe tener mínimo 8 caracteres, con al menos una letra
  y un número.
- Las contraseñas se almacenan **cifradas con bcrypt**, nunca en texto
  plano.
- El login exitoso ("autenticación satisfactoria") devuelve un token
  JWT válido por 2 horas, que se debe enviar en el header
  `Authorization: Bearer <token>` para consumir el endpoint protegido
  `/perfil`.
- Ante credenciales incorrectas, la API responde siempre el mismo
  mensaje genérico ("error en la autenticación"), sin importar si el
  usuario no existe o si la contraseña es incorrecta, para no revelar
  información útil a un posible atacante.

## 3. Estructura del proyecto

```
BARBIERE11-auth-api/
├── src/
│   ├── config/
│   │   └── db.js                # Conexión a MySQL (pool)
│   ├── models/
│   │   └── usuarioModel.js      # Consultas SQL de la tabla usuarios
│   ├── controllers/
│   │   └── authController.js    # Lógica de registro, login y perfil
│   ├── middlewares/
│   │   ├── authMiddleware.js    # Verificación del token JWT
│   │   └── logger.js            # Registro de peticiones HTTP
│   ├── routes/
│   │   └── authRoutes.js        # Definición de los endpoints REST
│   ├── utils/
│   │   └── validaciones.js      # Validaciones de usuario/contraseña
│   └── server.js                # Punto de entrada de la API
├── database/
│   └── usuarios.sql             # Script de creación de la base de datos
├── docs/
│   ├── API.md                   # Documentación de los endpoints
│   └── coleccion_postman.json   # Colección de Postman para pruebas
├── tests/
│   └── probar_servicio.sh       # Script de pruebas automatizadas (cURL)
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Instalación y ejecución

### Requisitos previos
- Node.js 18+
- MySQL 8+ / MariaDB 10.6+

### Pasos

1. **Crear la base de datos**

   ```bash
   mysql -u root -p < database/usuarios.sql
   ```

2. **Configurar variables de entorno**

   Copiar `.env.example` a `.env` y ajustar las credenciales de la
   base de datos y la clave `JWT_SECRET`.

3. **Instalar dependencias y ejecutar el servicio**

   ```bash
   npm install
   npm start
   ```

   El servicio quedará disponible en `http://localhost:4000`.

4. **Probar el servicio**

   Con el servicio corriendo, en otra terminal:

   ```bash
   sh tests/probar_servicio.sh
   ```

   O importar `docs/coleccion_postman.json` en Postman/Insomnia.

## 5. Estándares de codificación aplicados

- Arquitectura en capas: rutas → middlewares → controlador → modelo →
  base de datos.
- Comentarios JSDoc en cada función explicando propósito, parámetros,
  retorno y los códigos de estado HTTP posibles.
- Validaciones de entrada separadas en un módulo reutilizable
  (`utils/validaciones.js`).
- Contraseñas cifradas con bcrypt; nunca se registran en los logs ni
  se devuelven en las respuestas de la API.
- Consultas SQL parametrizadas (`?`) para prevenir inyección SQL.
- Manejo centralizado de errores (`try/catch` + middleware de errores
  en `server.js`).
- Nomenclatura en español y camelCase para variables y funciones.

## 6. Control de versiones

Este proyecto se gestiona con **Git** y se aloja en **GitHub**.

Enlace del repositorio: **ver archivo `enlace_repositorio.txt`**
