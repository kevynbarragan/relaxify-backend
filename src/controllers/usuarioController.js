const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");

const enviarCodigo =
require("../services/emailService");


// REGISTRO
const registrar = async (
  req,
  res
) => {

  try {

    const {
      nombre,
      correo,
      password,
    } = req.body;

    // encriptar password
    const passwordHash =
      await bcrypt.hash(
        password,
        10
      );

    // generar codigo
    const codigo =
      Math.floor(
        100000 +
        Math.random() * 900000
      ).toString();

    // crear usuario
    const nuevoUsuario =
      new Usuario({
        nombre,
        correo,
        password: passwordHash,
        codigo,
      });

    await nuevoUsuario.save();

    // enviar correo
    await enviarCodigo(
      correo,
      codigo
    );

    res.json({
      mensaje:
        "Usuario creado",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};


// LOGIN
const login = async (
  req,
  res
) => {

  try {

    const {
      correo,
      password,
    } = req.body;

    const usuario =
      await Usuario.findOne({
        correo,
      });

    // usuario no existe
    if (!usuario) {

      return res.status(404).json({
        mensaje:
          "Usuario no encontrado",
      });

    }
    // verificar cuenta
    if (!usuario.verificado) {

      return res.status(401).json({
        mensaje:
         "Debes verificar tu correo",
  });

}

    // password incorrecta
    const passwordCorrecta =
      await bcrypt.compare(
        password,
        usuario.password
      );

    if (!passwordCorrecta) {

      return res.status(401).json({
        mensaje:
          "Contraseña incorrecta",
      });

    }

    // token
    const token = jwt.sign(
      {
        id: usuario._id,
        correo: usuario.correo,
      },
      "CLAVE_SECRETA_RELAXIFY",
      {
        expiresIn: "1h",
      }
    );

    res.json({
      mensaje:
        "Login exitoso",
      token,
      usuario: {
        id: usuario._id,
        nombre:
          usuario.nombre,
        correo:
          usuario.correo,
      },
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje:
        "Error login",
    });

  }

};


// VERIFICAR CODIGO
const verificarCodigo =
async (req, res) => {

  try {

    const {
      correo,
      codigo,
    } = req.body;

    const usuario =
      await Usuario.findOne({
        correo,
      });

    // usuario no existe
    if (!usuario) {

      return res.status(404).json({
        mensaje:
          "Usuario no encontrado",
      });

    }

    // codigo incorrecto
    if (
      usuario.codigo !== codigo
    ) {

      return res.status(401).json({
        mensaje:
          "Código incorrecto",
      });

    }

    // activar cuenta
    usuario.verificado = true;

    await usuario.save();

    res.json({
      mensaje:
        "Cuenta verificada 🔥",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje:
        "Error verificando",
    });

  }

};


module.exports = {
  registrar,
  login,
  verificarCodigo,
};