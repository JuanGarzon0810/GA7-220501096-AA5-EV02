/**
 * validaciones.js
 * ------------------------------------------------------------------
 * Funciones puras de validación de entrada para el servicio web de
 * autenticación. Se mantienen separadas del controlador para que
 * puedan reutilizarse y probarse de forma independiente.
 * ------------------------------------------------------------------
 */

// Reglas de negocio del servicio (documentadas también en el README)
const USUARIO_MIN_LONGITUD = 4;
const USUARIO_MAX_LONGITUD = 50;
const PASSWORD_MIN_LONGITUD = 8;

// Un nombre de usuario solo puede contener letras, numeros, puntos,
// guiones y guiones bajos (evita caracteres que compliquen la
// identificacion del usuario o que faciliten inyecciones).
const PATRON_USUARIO = /^[a-zA-Z0-9._-]+$/;

/**
 * Valida el formato de un nombre de usuario.
 * @param {string} usuario
 * @returns {string|null} mensaje de error, o null si es válido
 */
function validarUsuario(usuario) {
    if (!usuario || typeof usuario !== 'string') {
        return 'El usuario es obligatorio.';
    }
    if (usuario.length < USUARIO_MIN_LONGITUD || usuario.length > USUARIO_MAX_LONGITUD) {
        return `El usuario debe tener entre ${USUARIO_MIN_LONGITUD} y ${USUARIO_MAX_LONGITUD} caracteres.`;
    }
    if (!PATRON_USUARIO.test(usuario)) {
        return 'El usuario solo puede contener letras, números, puntos, guiones y guiones bajos.';
    }
    return null;
}

/**
 * Valida la fortaleza mínima de una contraseña.
 * Se exige longitud mínima y una combinación básica de letras y
 * números, sin ser excesivamente restrictivo.
 * @param {string} password
 * @returns {string|null} mensaje de error, o null si es válida
 */
function validarPassword(password) {
    if (!password || typeof password !== 'string') {
        return 'La contraseña es obligatoria.';
    }
    if (password.length < PASSWORD_MIN_LONGITUD) {
        return `La contraseña debe tener mínimo ${PASSWORD_MIN_LONGITUD} caracteres.`;
    }
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
        return 'La contraseña debe contener al menos una letra y un número.';
    }
    return null;
}

module.exports = {
    validarUsuario,
    validarPassword,
    USUARIO_MIN_LONGITUD,
    USUARIO_MAX_LONGITUD,
    PASSWORD_MIN_LONGITUD
};
