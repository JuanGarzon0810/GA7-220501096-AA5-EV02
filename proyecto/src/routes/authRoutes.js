/**
 * authRoutes.js
 * ------------------------------------------------------------------
 * Define los endpoints REST del servicio web de autenticación.
 *
 *   POST /api/auth/registro  -> registrar un nuevo usuario
 *   POST /api/auth/login     -> iniciar sesión (autenticación)
 *   GET  /api/auth/perfil    -> obtener datos del usuario autenticado
 *                                (endpoint protegido, requiere token)
 * ------------------------------------------------------------------
 */

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const verificarToken = require('../middlewares/authMiddleware');

router.post('/registro', authController.registro);
router.post('/login', authController.login);
router.get('/perfil', verificarToken, authController.perfil);

module.exports = router;
