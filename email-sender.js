// email-sender.js
const nodemailer = require('nodemailer');

// Remplacez par vos informations, mais supprimez-les avant de partager
let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'ton.email@gmail.com',
    pass: 'ton_mot_de_passe'
  }
});

let mailOptions = {
  from: 'ton.email@gmail.com',
  to: 'destinataire@gmail.com',
  subject: 'Test Node.js Email',
  text: 'Bonjour depuis Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log('Email envoyé : ' + info.response);
});
