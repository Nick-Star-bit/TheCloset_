// Controlador de autenticación (registro e inicio de sesión) para The Closet
const pool = require("../config/db");
const bcrypt = require("bcryptjs");

// Registra un nuevo usuario validando campos y cifrando la contraseña
const registrarUsuario = async (req, res) => {
  const { usuario, contraseña } = req.body;

  // Valida que lleguen ambos datos
  if (!usuario || !contraseña) {
    return res.status(400).json({
      mensaje: "error en la autenticación",
      detalle: "Todos los campos son obligatorios"
    });
  }

  try {
    // Verifica si ya existe un usuario con ese correo
    const [existente] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [usuario]);
    if (existente.length > 0) {
      return res.status(400).json({
        mensaje: "error en la autenticación",
        detalle: "El usuario ya se encuentra registrado"
      });
    }

    // Genera el hash de la contraseña antes de guardarla
    const salt = await bcrypt.genSalt(10);
    const passwordHashed = await bcrypt.hash(contraseña, salt);

    await pool.query(
      "INSERT INTO usuarios (email, password) VALUES (?, ?)",
      [usuario, passwordHashed]
    );

    return res.status(201).json({ mensaje: "Registro satisfactorio" });
  } catch (error) {
    return res.status(500).json({ mensaje: "error en la autenticación", detalle: error.message });
  }
};

// Inicia sesión verificando correo y comparando la contraseña con el hash guardado
const loginUsuario = async (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({ mensaje: "error en la autenticación" });
  }

  try {
    // Busca el usuario por email
    const [filas] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [usuario]);
    if (filas.length === 0) {
      return res.status(401).json({ mensaje: "error en la autenticación" });
    }

    const usuarioEncontrado = filas[0];
    // Compara la contraseña ingresada con la contraseña encriptada en BD
    const esValida = await bcrypt.compare(contraseña, usuarioEncontrado.password);
    if (!esValida) {
      return res.status(401).json({ mensaje: "error en la autenticación" });
    }

    return res.status(200).json({
      mensaje: "autenticación satisfactoria",
      usuario: usuarioEncontrado.email
    });
  } catch (error) {
    return res.status(500).json({ mensaje: "error en la autenticación" });
  }
};

module.exports = { registrarUsuario, loginUsuario };
