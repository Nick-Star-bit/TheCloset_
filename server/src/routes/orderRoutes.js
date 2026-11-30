// Definición de rutas para la gestión de pedidos
const express = require("express");
const router = express.Router();
// Importa los controladores asociados a pedidos
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder
} = require("../controllers/orderController");

// Rutas del recurso de pedidos
router.post("/orders", createOrder); // Crea un nuevo pedido
router.get("/orders", getOrders); // Lista todos los pedidos
router.get("/orders/:id", getOrderById); // Obtiene un pedido por su ID
router.patch("/orders/:id", updateOrder); // Actualiza el estado de un pedido

module.exports = router;
```[span_5](start_span)[span_5](end_span)
