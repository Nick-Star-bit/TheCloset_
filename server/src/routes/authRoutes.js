// Rutas de autenticación para Express
const express = require("express");
const router = express.Router();
// Importa las funciones encargadas de registrar e iniciar sesión
const { registrarUsuario, loginUsuario } = require("../controllers/authController");

// Definición de endpoints de autenticación
router.post("/registro", registrarUsuario); // Registra un nuevo usuario
router.post("/login", loginUsuario); // Inicia sesión con credenciales

module.exports = router;
