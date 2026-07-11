/**
 * authController.js
 * ------------------------------------------------------------------
 * Controlador del servicio web de Registro e Inicio de Sesión
 * (evidencia GA7-220501096-AA5-EV01).
 *
 * Caso a resolver: "Se requiere un servicio web para un registro y
 * un inicio de sesión. El servicio recibirá un usuario y una
 * contraseña; si la autenticación es correcta, debe retornar un
 * mensaje de autenticación satisfactoria, en caso contrario debe
 * devolver error en la autenticación."
 *
 * Decisiones de diseño de la API:
 *   - Las contraseñas nunca se almacenan ni se comparan en texto
 *     plano: se usa bcrypt para generar y verificar un hash.
 *   - El login exitoso devuelve un token JWT, de forma que el
 *     servicio pueda usarse como base de un esquema de autenticación
 *     sin estado (stateless), típico de una API REST.
 *   - Los códigos de estado HTTP siguen la semántica estándar:
 *       200 OK, 201 Created, 400 Bad Request, 401 Unauthorized,
 *       409 Conflict, 500 Internal Server Error.
 *   - El mensaje de error de login es siempre el mismo, exista o no
 *     el usuario, para no revelar a un atacante qué parte de las
 *     credenciales es incorrecta.
 * ------------------------------------------------------------------
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const usuarioModel = require('../models/usuarioModel');
const { validarUsuario, validarPassword } = require('../utils/validaciones');

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_barbiere11_auth';
const JWT_EXPIRACION = '2h';
const RONDAS_SALT_BCRYPT = 10;

const MENSAJE_ERROR_AUTENTICACION = 'Error en la autenticación: usuario o contraseña incorrectos.';

/**
 * POST /api/auth/registro
 * Registra un nuevo usuario en el servicio.
 *
 * Body esperado: { "usuario": "string", "password": "string" }
 * Respuestas:
 *   201 - Usuario registrado correctamente
 *   400 - Datos de entrada inválidos
 *   409 - El nombre de usuario ya existe
 *   500 - Error interno del servidor
 */
async function registro(req, res) {
    try {
        const { usuario, password } = req.body;

        // 1. Validar el formato de los datos de entrada
        const errorUsuario = validarUsuario(usuario);
        if (errorUsuario) {
            return res.status(400).json({ ok: false, mensaje: errorUsuario });
        }

        const errorPassword = validarPassword(password);
        if (errorPassword) {
            return res.status(400).json({ ok: false, mensaje: errorPassword });
        }

        // 2. Verificar que el usuario no exista previamente
        const usuarioExistente = await usuarioModel.buscarPorUsuario(usuario);
        if (usuarioExistente) {
            return res.status(409).json({ ok: false, mensaje: 'El nombre de usuario ya está registrado.' });
        }

        // 3. Cifrar la contraseña antes de guardarla (nunca en texto plano)
        const passwordHash = await bcrypt.hash(password, RONDAS_SALT_BCRYPT);

        // 4. Crear el usuario
        const nuevoId = await usuarioModel.crearUsuario({ usuario, passwordHash });

        return res.status(201).json({
            ok: true,
            mensaje: 'Usuario registrado correctamente.',
            data: { id: nuevoId, usuario }
        });
    } catch (error) {
        console.error('Error en el registro:', error.message);
        return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor al registrar el usuario.' });
    }
}

/**
 * POST /api/auth/login
 * Autentica a un usuario a partir de su nombre de usuario y contraseña.
 *
 * Body esperado: { "usuario": "string", "password": "string" }
 * Respuestas:
 *   200 - Autenticación satisfactoria (incluye token JWT)
 *   400 - Datos de entrada inválidos (faltan campos)
 *   401 - Error en la autenticación (usuario o contraseña incorrectos)
 *   500 - Error interno del servidor
 */
async function login(req, res) {
    try {
        const { usuario, password } = req.body;

        // 1. Validacion basica de presencia de datos (no de formato,
        // para no revelar detalles de las reglas de registro en el login)
        if (!usuario || !password) {
            return res.status(400).json({ ok: false, mensaje: 'Debes indicar usuario y contraseña.' });
        }

        // 2. Buscar el usuario en la base de datos
        const usuarioEncontrado = await usuarioModel.buscarPorUsuario(usuario);

        if (!usuarioEncontrado) {
            // Se responde el mismo mensaje generico que si la
            // contraseña fuera incorrecta (ver decisiones de diseño).
            return res.status(401).json({ ok: false, mensaje: MENSAJE_ERROR_AUTENTICACION });
        }

        // 3. Comparar la contraseña recibida contra el hash almacenado
        const passwordValida = await bcrypt.compare(password, usuarioEncontrado.password_hash);

        if (!passwordValida) {
            return res.status(401).json({ ok: false, mensaje: MENSAJE_ERROR_AUTENTICACION });
        }

        // 4. Autenticacion satisfactoria: generar token JWT y responder
        const token = jwt.sign(
            { id: usuarioEncontrado.id, usuario: usuarioEncontrado.usuario },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRACION }
        );

        await usuarioModel.registrarUltimoLogin(usuarioEncontrado.id);

        return res.status(200).json({
            ok: true,
            mensaje: 'Autenticación satisfactoria.',
            data: {
                token,
                usuario: { id: usuarioEncontrado.id, usuario: usuarioEncontrado.usuario }
            }
        });
    } catch (error) {
        console.error('Error en el login:', error.message);
        return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor al iniciar sesión.' });
    }
}

/**
 * GET /api/auth/perfil
 * Endpoint protegido de ejemplo: devuelve los datos del usuario
 * autenticado a partir del token JWT (demuestra el uso practico del
 * token generado por /login en una API REST sin estado).
 *
 * Requiere el header: Authorization: Bearer <token>
 */
async function perfil(req, res) {
    try {
        // req.usuario es inyectado por el middleware verificarToken
        const datosUsuario = await usuarioModel.obtenerPerfilPorId(req.usuario.id);

        if (!datosUsuario) {
            return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
        }

        return res.status(200).json({ ok: true, data: datosUsuario });
    } catch (error) {
        console.error('Error al obtener el perfil:', error.message);
        return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor al obtener el perfil.' });
    }
}

module.exports = { registro, login, perfil };
