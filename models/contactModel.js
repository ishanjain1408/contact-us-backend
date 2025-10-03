class Contact {
  constructor(name, email, message) {
    this.name = name;
    this.email = email;
    this.message = message;
  }

  static validate(contact) {
    const errors = [];
    if (!contact.name) errors.push('Name is required');
    if (!contact.email) errors.push('Email is required');
    if (!contact.message) errors.push('Message is required');
    return errors;
  }
}

module.exports = Contact;
