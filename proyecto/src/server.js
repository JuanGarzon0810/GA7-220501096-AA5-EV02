/**
 * server.js
 * ------------------------------------------------------------------
 * Punto de entrada del servicio web de Registro e Inicio de Sesión
 * (evidencia GA7-220501096-AA5-EV01).
 *
 * Este servicio es independiente y puede consumirse desde cualquier
 * cliente HTTP (frontend web, app móvil, Postman, etc.), ya que
 * expone una API REST pura que responde en formato JSON.
 * ------------------------------------------------------------------
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const logger = require('./middlewares/logger');

const app = express();
const PUERTO = process.env.PORT || 4000;

// ----------------------- Middlewares globales -----------------------
app.use(cors());          // Permite que clientes de otros origenes consuman la API
app.use(express.json());  // Parsea el body de las peticiones en formato JSON
app.use(logger);          // Registra cada peticion recibida en consola

// ------------------------- Rutas de la API -----------------------------
app.use('/api/auth', authRoutes);

// Endpoint raiz: informacion basica del servicio (util para verificar
// rapidamente que la API esta activa).
app.get('/', (req, res) => {
    res.json({
        servicio: 'API de Registro e Inicio de Sesion - BARBIERE 11',
        version: '1.0.0',
        endpoints: {
            registro: 'POST /api/auth/registro',
            login: 'POST /api/auth/login',
            perfil: 'GET /api/auth/perfil (requiere token)'
        }
    });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ ok: false, mensaje: 'Recurso no encontrado.' });
});

// Manejador de errores centralizado (por si algun middleware llama a next(error))
app.use((error, req, res, next) => {
    console.error('Error no controlado:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
});

// ------------------------- Inicio del servidor ------------------------------
app.listen(PUERTO, () => {
    console.log(`Servicio web de autenticacion escuchando en http://localhost:${PUERTO}`);
});
