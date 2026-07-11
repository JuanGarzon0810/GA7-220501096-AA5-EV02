/**
 * logger.js
 * ------------------------------------------------------------------
 * Middleware simple de registro (logging) de peticiones HTTP.
 * Imprime en consola el método, la ruta y la fecha/hora de cada
 * petición recibida por la API, útil para depuración y auditoría
 * básica durante el desarrollo.
 * ------------------------------------------------------------------
 */

function logger(req, res, next) {
    const marcaTiempo = new Date().toISOString();
    console.log(`[${marcaTiempo}] ${req.method} ${req.originalUrl}`);
    next();
}

module.exports = logger;
