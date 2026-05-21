const express = require("express");
const router = express.Router();

const verificarToken = require("../middleware/auth");
const { toggleFavorito } = require("../controllers/favoritoController");

// AGREGAR / ELIMINAR FAVORITO
router.post("/", verificarToken, toggleFavorito);

// OBTENER FAVORITOS
router.get("/", verificarToken, require("../controllers/favoritoController").getFavoritos);

module.exports = router;