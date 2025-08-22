import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../securite/AuthContext";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import '../../styles/Connexion.css';
 
// Cette partie est un formulaire pour s'identfier avec une simulation du back 
const Connexion = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      login(); // simulation de connexion puisque pour le moments il manque la partie back qui sert à sauvegarder .
      navigate("/pageConnexion");
    } else {
      alert("Veuillez remplir tous les champs !");
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="p-fluid">
          {/* Email */}
          <div className="field mb-3">
            <label htmlFor="email">Email</label>
            <InputText
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Entrez votre email"
              required
            />
          </div>

          {/* Mot de passe */}
          <div className="field mb-4">
            <label htmlFor="password">Mot de passe</label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              feedback={false}
              toggleMask
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>

          {/* Bouton */}
          <Button
            type="submit"
            label="Se connecter"
            icon="pi pi-sign-in"
            className="w-full"
          />
        </form>
      </Card>
    </div>
  );
};

export default Connexion;
