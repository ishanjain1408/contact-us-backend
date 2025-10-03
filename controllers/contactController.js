const Contact = require('../models/contactModel');
const MailService = require('../services/mailService');

exports.submitContactForm = async (req, res) => {
  const { name, email, message } = req.body;
  const contact = new Contact(name, email, message);

  const errors = Contact.validate(contact);
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    await MailService.sendEmail(contact);
    res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
};
