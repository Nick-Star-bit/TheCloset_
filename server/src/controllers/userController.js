// Controlador CRUD para la gestión de usuarios
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// Obtiene todos los usuarios sin exponer la contraseña
exports.getUsers = async (req, res) => {
  try {
    const [results] = await db.query("SELECT id, nombre, email, rol, created_at FROM usuarios");
    res.status(200).json(results);
  } catch (err) {
    console.error("Error al obtener usuarios:", err);
    res.status(500).json({ mensaje: "Error al obtener usuarios" });
  }
};

// Busca un usuario específico por su ID
exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const [results] = await db.query(
      "SELECT id, nombre, email, rol, created_at FROM usuarios WHERE id = ?",
      [id]
    );
    if (results.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.status(200).json(results[0]);
  } catch (err) {
    console.error("Error al obtener el usuario:", err);
    res.status(500).json({ mensaje: "Error al obtener el usuario" });
  }
};

// Crea un nuevo usuario asignando el rol "cliente" si no se especifica
exports.createUser = async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ mensaje: "Por favor completa los campos obligatorios" });
  }

  try {
    // Cifra la contraseña igual que authController, para que el login pueda validarla
    const passwordHashed = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, passwordHashed, rol || "cliente"]
    );
    res.status(201).json({ mensaje: "Usuario creado con éxito", id: result.insertId });
  } catch (err) {
    console.error("Error al crear usuario:", err);
    res.status(500).json({ mensaje: "Error al crear el usuario" });
  }
};

// Actualiza nombre, correo y rol de un usuario por ID
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, rol } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id = ?",
      [nombre, email, rol, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.status(200).json({ mensaje: "Usuario actualizado con éxito" });
  } catch (err) {
    console.error("Error al actualizar usuario:", err);
    res.status(500).json({ mensaje: "Error al actualizar el usuario" });
  }
};

// Elimina un usuario por ID
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query("DELETE FROM usuarios WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.status(200).json({ mensaje: "Usuario eliminado con éxito" });
  } catch (err) {
    console.error("Error al eliminar usuario:", err);
    res.status(500).json({ mensaje: "Error al eliminar el usuario" });
  }
};
