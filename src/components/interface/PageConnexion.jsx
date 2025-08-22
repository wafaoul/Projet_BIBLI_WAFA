import React, { useState } from "react";
import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { useNavigate } from "react-router-dom";
import { Toast } from 'primereact/toast';

export default function Dashboard() {
  const navigate = useNavigate();

  const [panier, setPanier] = useState([
    { titre: "Livre 1" },
    { titre: "Livre 2" },
    { titre: "Livre 3" }
  ]);

  const [showPanier, setShowPanier] = useState(true);
  const [showProfil, setShowProfil] = useState(false);
  const [valide, setValide] = useState(false); // état pour valider l'emprunt

  // Infos fictives de l'utilisateur
  const user = {
    nom: "Dupont",
    prenom: "Jean",
    email: "jean.dupont@email.com"
  };

  // Fonction pour valider l'emprunt
  const handleValider = () => {
    setValide(true);
    setTimeout(() => setValide(false), 2000); // reviens à false après 2s
    setPanier([]); // vider le panier après validation
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      
      {/* Sidebar gauche */}
      <div className="w-64 bg-blue-700 text-white flex flex-col p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-8">📚 Bibliothèque</h2>

        <div className="flex flex-row gap-4 mb-4">
          <Button 
            label="Catalogue" 
            className="p-button-text text-white w-auto"
            onClick={() => navigate("/listeBooks")}
          />
          <Button 
            label="Profil" 
            className="p-button-text text-white w-auto"
            onClick={() => setShowProfil(!showProfil)}
          />
          <Button
            label="Panier"
            icon="pi pi-shopping-cart"
            className="p-button-text text-white w-auto"
            onClick={() => setShowPanier(!showPanier)}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold mb-4">
            Bienvenue dans votre espace 📖
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Explorez le catalogue et empruntez vos livres préférés
          </p>
         
        </div>

        {/* Affichage du profil si showProfil */}
        {showProfil && (
          <div className="bg-white p-4 rounded shadow-md w-80 text-left">
            <h3 className="text-lg font-bold mb-2">Profil utilisateur</h3>
            <p><strong>Nom :</strong> {user.nom}</p>
            <p><strong>Prénom :</strong> {user.prenom}</p>
            <p><strong>Email :</strong> {user.email}</p>
          </div>
        )}
      </div>

      {showPanier && (
        <div className="w-72 bg-white shadow-xl p-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">🛒 Mon Panier</h3>
            <Badge value={panier.length} severity="danger" />
          </div>

          {panier.length === 0 ? (
            <p className="text-gray-500">Votre panier est vide</p>
          ) : (
            <div className="flex-1 overflow-y-auto">
              {panier.map((livre, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center border-b py-2"
                >
                  <span>{livre.titre}</span>
                  <Button
                    icon="pi pi-trash"
                    className="p-button-text p-button-danger"
                    onClick={() =>
                      setPanier(panier.filter((_, i) => i !== idx))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center gap-2">
            <Button
              label="Valider l’emprunt"
              className="p-button-success"
              disabled={panier.length === 0 || valide}
              onClick={handleValider}
            />
            {valide && (
              <span className="text-green-600 text-lg font-bold">✅ Emprunt validé !</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
