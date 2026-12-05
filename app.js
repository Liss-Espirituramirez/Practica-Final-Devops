const express = require("express");
const path = require("path");

const app = express();
app.disable("x-powered-by");

// Sirve la página (HTML, CSS, JS e imagen) desde la carpeta /public
app.use(express.static(path.join(__dirname, "public")));

// Ruta de salud: útil para pruebas y para Render
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;