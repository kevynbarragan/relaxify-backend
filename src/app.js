const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conectarDB = require("./config/db");

const usuarioRoutes = require("./routes/usuarios");
const favoritosRoutes = require("./routes/favoritos");

const app = express();

// middleware SIEMPRE arriba
app.use(cors({
  origin: "*"
}));

app.use(express.json({ limit: "10mb" }));

// DB
conectarDB();

// rutas
app.use("/api", usuarioRoutes);
app.use("/api/favoritos", favoritosRoutes);

app.get("/", (req, res) => {
  res.send("Relaxify API funcionando");
});

// 🔥 IMPORTANTE
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en puerto ${PORT}`);
});