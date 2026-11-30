const express = require("express");
const app = express();
// Carga las variables de entorno desde el archivo .env
require("dotenv").config();

// Permite recibir y leer cuerpos de petición en formato JSON
app.use(express.json());

// Importación de rutas de los distintos módulos de la API
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");

// Registro de los prefijos de endpoints en la aplicación
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", userRoutes);
app.use("/api/pedidos", orderRoutes);
app.use("/api/productos", productRoutes);

// Puerto del servidor (toma el de .env o usa el 3000 por defecto)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
