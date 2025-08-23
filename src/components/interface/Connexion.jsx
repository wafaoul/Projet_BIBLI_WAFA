import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../securite/AuthContext";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import '../../styles/Connexion.css';

const Connexion = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  // Gestion du dialog pour mot de passe oublié
  const [forgotVisible, setForgotVisible] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const toast = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      login(); // simulation de connexion
      navigate("/pageConnexion");
    } else {
      alert("Veuillez remplir tous les champs !");
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (forgotEmail && newPassword) {
      // Ici tu pourrais appeler ton backend pour changer le mot de passe
      toast.current.show({
        severity: 'success',
        summary: 'Mot de passe modifié',
        detail: 'Votre mot de passe a été mis à jour avec succès !',
        life: 3000
      });
      setForgotVisible(false);
      setForgotEmail("");
      setNewPassword("");
    } else {
      toast.current.show({
        severity: 'warn',
        summary: 'Erreur',
        detail: 'Veuillez remplir tous les champs !',
        life: 3000
      });
    }
  };

  return (
    <div className="login-container">
      <Toast ref={toast} />
      <Card className="login-card">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="p-fluid">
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

          <div className="field mb-2">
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
            {/* Bouton pour ouvrir le dialog */}
            <p style={{ textAlign: 'right', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setForgotVisible(true)}
                style={{
                  fontSize: '0.9rem',
                  textDecoration: 'underline',
                  color: '#1D4ED8',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                }}
              >
                Mot de passe oublié ?
              </button>
            </p>
          </div>

          <Button
            type="submit"
            label="Se connecter"
            icon="pi pi-sign-in"
            className="w-full mt-3"
          />
        </form>
      </Card>

      {/* Dialog pour mot de passe oublié */}
      <Dialog
        header="Réinitialiser le mot de passe"
        visible={forgotVisible}
        style={{ width: '400px' }}
        onHide={() => setForgotVisible(false)}
      >
        <form onSubmit={handleForgotSubmit} className="p-fluid">
          <div className="field mb-3">
            <label>Email</label>
            <InputText
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder="Votre email"
              required
            />
          </div>
          <div className="field mb-3">
            <label>Nouveau mot de passe</label>
            <Password
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              feedback={true}
              toggleMask
              placeholder="Nouveau mot de passe"
              required
            />
          </div>
          <Button type="submit" label="Valider" className="w-full" />
        </form>
      </Dialog>
    </div>
  );
};

export default Connexion;
