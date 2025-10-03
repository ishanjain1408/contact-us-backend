const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

exports.sendEmail = async (contact) => {
  const mailOptions = {
    from: `"Contact Form" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL,
    subject: 'New Contact Form Submission',
    text: `
      Name: ${contact.name}
      Email: ${contact.email}
      Message:
      ${contact.message}
    `,
  };

  return transporter.sendMail(mailOptions);
};
