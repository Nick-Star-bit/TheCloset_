// Rutas CRUD para el módulo de productos
const express = require("express");
const router = express.Router();
// Importa el controlador de productos
const productController = require("../controllers/productController");

// Endpoints del catálogo de productos
router.get("/", productController.getAllProducts); // Obtiene todos los productos
router.get("/:id", productController.getProductById); // Obtiene un producto por ID
router.post("/", productController.createProduct); // Crea un nuevo producto
router.put("/:id", productController.updateProduct); // Actualiza un producto existente
router.delete("/:id", productController.deleteProduct); // Elimina un producto por ID

module.exports = router;
```[span_6](start_span)[span_6](end_span)
