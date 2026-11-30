// Controlador para la gestión de pedidos y sus detalles en MySQL
const pool = require("../config/db");

// 1. CREAR UN NUEVO PEDIDO (POST) con transacción para guardar pedido y productos
const createOrder = async (req, res) => {
  const { usuario_email, total, items } = req.body;

  // Valida que vengan los datos principales y al menos un producto
  if (!usuario_email || !total || !items || items.length === 0) {
    return res.status(400).json({
      mensaje: "error en pedidos",
      detalle: "Todos los campos son obligatorios y debe incluir productos"
    });
  }

  // Obtiene una conexión dedicada del pool para manejar la transacción
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Inserta el encabezado del pedido
    const [resultadoPedido] = await connection.query(
      "INSERT INTO pedidos (usuario_email, total, estado) VALUES (?, ?, ?)",
      [usuario_email, total, "pendiente"]
    );

    const pedidoId = resultadoPedido.insertId;

    // Inserta cada ítem comprado asociado al ID del pedido creado
    for (const item of items) {
      await connection.query(
        "INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)",
        [pedidoId, item.producto_id, item.cantidad, item.precio_unitario]
      );
    }

    // Confirma todos los cambios si no hubo errores
    await connection.commit();
    return res.status(201).json({
      mensaje: "Pedido creado satisfactoriamente",
      id_pedido: pedidoId
    });
  } catch (error) {
    // Revierte los cambios si ocurre algún fallo durante el proceso
    await connection.rollback();
    return res.status(500).json({ mensaje: "error en pedidos", detalle: error.message });
  } finally {
    // Libera la conexión para devolverla al pool
    connection.release();
  }
};

// 2. OBTENER TODOS LOS PEDIDOS (GET) ordenados del más reciente al más antiguo
const getOrders = async (req, res) => {
  try {
    const [pedidos] = await pool.query("SELECT * FROM pedidos ORDER BY creado_en DESC");
    return res.status(200).json({ mensaje: "lectura satisfactoria", data: pedidos });
  } catch (error) {
    return res.status(500).json({ mensaje: "error en pedidos", detalle: error.message });
  }
};

// 3. OBTENER UN PEDIDO POR ID JUNTO CON SUS DETALLES DE PRODUCTOS (GET)
const getOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const [pedidoFila] = await pool.query("SELECT * FROM pedidos WHERE id = ?", [id]);
    if (pedidoFila.length === 0) {
      return res.status(404).json({ mensaje: "error en pedidos", detalle: "Pedido no encontrado" });
    }

    // Consulta los productos asociados a ese pedido
    const [detalles] = await pool.query("SELECT * FROM detalles_pedido WHERE pedido_id = ?", [id]);

    return res.status(200).json({
      mensaje: "lectura satisfactoria",
      pedido: pedidoFila[0],
      productos: detalles
    });
  } catch (error) {
    return res.status(500).json({ mensaje: "error en pedidos", detalle: error.message });
  }
};

// 4. ACTUALIZAR EL ESTADO DE UN PEDIDO (PATCH)
const updateOrder = async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  if (!estado) {
    return res.status(400).json({ mensaje: "error en pedidos", detalle: "El campo estado es requerido" });
  }

  try {
    const [resultado] = await pool.query(
      "UPDATE pedidos SET estado = ? WHERE id = ?",
      [estado, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensaje: "error en pedidos", detalle: "Pedido no encontrado" });
    }

    return res.status(200).json({ mensaje: "Pedido actualizado satisfactoriamente" });
  } catch (error) {
    return res.status(500).json({ mensaje: "error en pedidos", detalle: error.message });
  }
};

module.exports = { createOrder, getOrders, getOrderById, updateOrder };
