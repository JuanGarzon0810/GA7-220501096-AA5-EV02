/**
 * authMiddleware.js
 * ------------------------------------------------------------------
 * Middleware de Express que protege endpoints verificando que la
 * petición incluya un token JWT válido en el header:
 *   Authorization: Bearer <token>
 *
 * Si el token es válido, agrega los datos del usuario a "req.usuario"
 * para que el controlador los use; si no, corta la petición con 401.
 * ------------------------------------------------------------------
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_barbiere11_auth';

function verificarToken(req, res, next) {
    const encabezadoAuth = req.headers['authorization'];

    if (!encabezadoAuth || !encabezadoAuth.startsWith('Bearer ')) {
        return res.status(401).json({ ok: false, mensaje: 'No se proporcionó un token de acceso.' });
    }

    const token = encabezadoAuth.split(' ')[1];

    try {
        req.usuario = jwt.verify(token, JWT_SECRET); // { id, usuario, iat, exp }
        next();
    } catch (error) {
        return res.status(401).json({ ok: false, mensaje: 'Token inválido o expirado. Inicia sesión nuevamente.' });
    }
}

module.exports = verificarToken;
