const Favorito = require("../models/Favorito");

// TOGGLE
const toggleFavorito = async (req, res) => {
  try {

    const { titulo, artista, url } = req.body;

    const existe = await Favorito.findOne({
      usuarioId: req.usuario.id,
      titulo
    });

    if (existe) {
      await Favorito.deleteOne({ _id: existe._id });

      return res.json({
        estado: "eliminado",
        mensaje: "Eliminado 💔"
      });
    }

    const nuevo = new Favorito({
      usuarioId: req.usuario.id,
      titulo,
      artista,
      url
    });

    await nuevo.save();

    return res.json({
      estado: "agregado",
      mensaje: "Agregado ❤️"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ mensaje: "Error" });
  }
};

// GET FAVORITOS
const getFavoritos = async (req, res) => {
  const favoritos = await Favorito.find({
    usuarioId: req.usuario.id
  });

  res.json({ favoritos });
};

module.exports = {
  toggleFavorito,
  getFavoritos
};