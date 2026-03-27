const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

const buildPath = path.join(__dirname, "build");

app.use(express.static(buildPath));

// React Router: cualquier ruta que no sea archivo estático devuelve index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});