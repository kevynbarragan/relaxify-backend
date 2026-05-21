const mongoose = require("mongoose");

const FavoritoSchema = new mongoose.Schema({

  usuarioId: {
    type: String,
    required: true
  },

  titulo: String,
  artista: String,
  url: String,

});

module.exports = mongoose.model("Favorito", FavoritoSchema);