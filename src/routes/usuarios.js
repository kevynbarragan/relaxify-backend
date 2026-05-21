const express = require("express");
const router = express.Router();

const verificarToken = require("../middleware/auth");

const Usuario = require("../models/Usuario");

const {
  registrar,
  login,
  verificarCodigo,
} = require("../controllers/usuarioController");

// ======================
// AUTH
// ======================
router.post("/registro", registrar);
router.post("/login", login);
router.post("/verificar", verificarCodigo);

// ======================
// PERFIL (GET)
// ======================
router.get("/perfil", verificarToken, (req, res) => {
  res.json({
    mensaje: "Acceso permitido",
    usuario: req.usuario
  });
});

// ======================
// PERFIL (UPDATE) 🔥 NUEVO
// ======================
router.put("/perfil", verificarToken, async (req, res) => {
  try {

    const { nombre, foto } = req.body;

    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      req.usuario.id,
      {
        nombre,
        foto
      },
      { new: true }
    );

    res.json({
      usuario: usuarioActualizado,
      mensaje: "Perfil actualizado correctamente"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: "Error actualizando perfil"
    });

  }
});

module.exports = router;