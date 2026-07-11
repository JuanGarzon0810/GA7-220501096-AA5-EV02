/**
 * db.js
 * ------------------------------------------------------------------
 * Configura y exporta el pool de conexiones a la base de datos MySQL
 * "barbiere11_auth". Se usa un pool (en vez de una conexion unica)
 * para que el servicio web pueda atender varias peticiones
 * concurrentes sin bloquearse.
 * ------------------------------------------------------------------
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'barbiere11_auth',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
