// Pool de conexiones a MySQL usando promesas para el proyecto The Closet
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "the_closet_db",
  waitForConnections: true, // Espera si todas las conexiones están ocupadas
  connectionLimit: 10 // Máximo de conexiones simultáneas en el pool
});

module.exports = pool;
