const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("API funcionando en Docker y Kubernetes con Node.js");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});