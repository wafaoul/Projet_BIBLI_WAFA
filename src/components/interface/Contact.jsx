import React, { useState } from "react";
import '../../styles/Contact.css';

export default function ContactForm() {
  const [contactInfo, setContactInfo] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactInfo({
      ...contactInfo,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pas de backend, juste un message de confirmation
    console.log('Formulaire soumis:', contactInfo);
    alert('Message prêt à être envoyé !');
    setContactInfo({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      message: '',
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div>
          <h3>Formulaire de Contact</h3>
        </div>
        <div>
          <input
            type="text"
            name="nom"
            placeholder="Entrez votre nom s'il vous plaît"
            value={contactInfo.nom}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            value={contactInfo.prenom}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <input
            type="text"
            name="telephone"
            placeholder="Numéro de téléphone"
            value={contactInfo.telephone}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email : sarah12@gmail.com"
            value={contactInfo.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <textarea
            name="message"
            placeholder="Entrez votre message"
            value={contactInfo.message}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button type="submit">Envoyer</button>
        </div>
      </form>
    </div>
  );
}
