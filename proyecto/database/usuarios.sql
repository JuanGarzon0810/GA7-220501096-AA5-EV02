-- =========================================================
-- Servicio Web de Autenticacion - BARBIERE 11
-- Archivo: usuarios.sql
-- Descripcion: Script de creacion de la base de datos del
--              servicio web de registro e inicio de sesion
--              (evidencia GA7-220501096-AA5-EV01).
-- Autor: Juan Esteban Garzon Riano
-- Ficha: 3186590
-- =========================================================

CREATE DATABASE IF NOT EXISTS barbiere11_auth
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE barbiere11_auth;

-- ---------------------------------------------------------
-- Tabla: usuarios
-- Almacena las credenciales de acceso al servicio web.
-- La contrasena NUNCA se guarda en texto plano: se almacena
-- su hash generado con bcrypt (columna password_hash).
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_login TIMESTAMP NULL
);

-- Indice adicional explicito sobre "usuario" para acelerar el
-- inicio de sesion (ademas de la restriccion UNIQUE ya existente).
CREATE INDEX idx_usuarios_usuario ON usuarios (usuario);
