const mongoose = require("mongoose");

const UsuarioSchema =
new mongoose.Schema({

  nombre: String,

  correo: String,

  password: String,

  codigo: String,

  verificado: {
    type: Boolean,
    default: false,
  },

  // ✅ NUEVO CAMPO
  foto: {
    type: String,
    default: ""
  }

});

module.exports =
mongoose.model(
  "Usuario",
  UsuarioSchema
);