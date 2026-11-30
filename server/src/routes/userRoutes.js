// Definición de las rutas CRUD para Usuarios
const express = require("express");
const router = express.Router();
// Importa el controlador de usuarios
const userController = require("../controllers/userController");

// Endpoints de gestión de usuarios
router.get("/", userController.getUsers); // Obtener lista de usuarios
router.get("/:id", userController.getUserById); // Obtener usuario por ID
router.post("/", userController.createUser); // Crear un usuario
router.put("/:id", userController.updateUser); // Actualizar usuario
router.delete("/:id", userController.deleteUser); // Eliminar usuario

module.exports = router;
```[span_7](start_span)[span_7](end_span)
