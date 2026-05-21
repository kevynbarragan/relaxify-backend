const nodemailer = require("nodemailer");

const enviarCodigo = async (
  correo,
  codigo
) => {

  try {

    const transporter =
      nodemailer.createTransport({

        service: "gmail",

        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },

      });

    const mailOptions = {

      from: process.env.EMAIL_USER,

      to: correo,

      subject: "Código de verificación Relaxify",

      text:
        `Tu código de verificación es: ${codigo}`,

    };

    await transporter.sendMail(
      mailOptions
    );

    console.log(
      "Correo enviado"
    );

  } catch (error) {

    console.log(error);

  }

};

module.exports = enviarCodigo;