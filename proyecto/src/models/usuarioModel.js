/**
 * usuarioModel.js
 * ------------------------------------------------------------------
 * Modelo de datos de la entidad "Usuario" del servicio web de
 * autenticación. Centraliza todas las consultas SQL sobre la tabla
 * "usuarios"; los controladores nunca escriben SQL directamente.
 * ------------------------------------------------------------------
 */

const pool = require('../config/db');

/**
 * Busca un usuario por su nombre de usuario.
 * @param {string} usuario
 * @returns {Promise<Object|null>} el usuario encontrado (incluye el
 *          hash de la contraseña) o null si no existe.
 */
async function buscarPorUsuario(usuario) {
    const [filas] = await pool.query(
        `SELECT id, usuario, password_hash, creado_en FROM usuarios WHERE usuario = ?`,
        [usuario]
    );
    return filas.length > 0 ? filas[0] : null;
}

/**
 * Crea un nuevo usuario en la base de datos.
 * @param {Object} datos - { usuario, passwordHash }
 * @returns {Promise<number>} id del usuario insertado
 */
async function crearUsuario({ usuario, passwordHash }) {
    const [resultado] = await pool.query(
        `INSERT INTO usuarios (usuario, password_hash) VALUES (?, ?)`,
        [usuario, passwordHash]
    );
    return resultado.insertId;
}

/**
 * Actualiza la marca de tiempo del ultimo inicio de sesion exitoso
 * de un usuario (util para auditoria basica).
 * @param {number} id
 * @returns {Promise<void>}
 */
async function registrarUltimoLogin(id) {
    await pool.query(
        `UPDATE usuarios SET ultimo_login = NOW() WHERE id = ?`,
        [id]
    );
}

/**
 * Obtiene un usuario por id, sin exponer el hash de la contraseña.
 * Se usa para devolver el perfil del usuario autenticado.
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
async function obtenerPerfilPorId(id) {
    const [filas] = await pool.query(
        `SELECT id, usuario, creado_en, ultimo_login FROM usuarios WHERE id = ?`,
        [id]
    );
    return filas.length > 0 ? filas[0] : null;
}

module.exports = {
    buscarPorUsuario,
    crearUsuario,
    registrarUltimoLogin,
    obtenerPerfilPorId
};
