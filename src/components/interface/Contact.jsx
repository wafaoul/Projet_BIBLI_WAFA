import React, { useState, useRef } from "react";
import { Toast } from 'primereact/toast';
import '../../styles/Contact.css';

export default function ContactForm() {
  const toast = useRef(null);

  const [contactInfo, setContactInfo] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactInfo({ ...contactInfo, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.current.show({ 
      severity: 'success', 
      summary: 'Message envoyé', 
      detail: 'Votre message a été envoyé avec succès !', 
      life: 3000 
    });
    setContactInfo({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      message: '',
    });
  };

  return (
    <div 
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#555', 
        padding: '2rem'
      }}
    >
      <Toast ref={toast} />

      <form 
        onSubmit={handleSubmit} 
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '15px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          width: '100%',
          maxWidth: '500px'
        }}
      >
        <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1D4ED8' }}>Formulaire de Contact</h3>

        <input
          type="text"
          name="nom"
          placeholder="Entrez votre nom"
          value={contactInfo.nom}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={contactInfo.prenom}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="text"
          name="telephone"
          placeholder="Numéro de téléphone"
          value={contactInfo.telephone}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Email : sarah12@gmail.com"
          value={contactInfo.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <textarea
          name="message"
          placeholder="Entrez votre message"
          value={contactInfo.message}
          onChange={handleChange}
          required
          style={{ 
            ...inputStyle, 
            height: '100px', 
            resize: 'none' 
          }}
        />

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#1D4ED8',
            color: 'white',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '10px',
            marginTop: '1rem',
            cursor: 'pointer',
            transition: '0.3s'
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = '#2563EB'}
          onMouseOut={e => e.currentTarget.style.backgroundColor = '#1D4ED8'}
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  marginBottom: '1rem',
  borderRadius: '10px',
  border: '1px solid #CBD5E1',
  fontSize: '1rem',
  outline: 'none',
  boxSizing: 'border-box'
};
