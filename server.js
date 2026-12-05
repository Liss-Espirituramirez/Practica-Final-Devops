const app = require("./app");

// Render indica el puerto con la variable PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`App escuchando en el puerto ${PORT}`);
});