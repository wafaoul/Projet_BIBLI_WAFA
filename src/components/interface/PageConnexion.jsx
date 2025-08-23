import React, { useState } from "react";
import { MegaMenu } from "primereact/megamenu";
import { Dialog } from "primereact/dialog";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [panier, setPanier] = useState([
    { titre: "Livre 1" },
    { titre: "Livre 2" },
    { titre: "Livre 3" }
  ]);

  const [showProfil, setShowProfil] = useState(false);
  const [showPanier, setShowPanier] = useState(false);
  const [valide, setValide] = useState(false);

  // Informations des  utilisateurs qui doivent mettre pour créer leurs compte
  const user = {
    nom: "Dupont",
    prenom: "Jean",
    email: "jean.dupont@email.com"
  };

  const handleValider = () => {
    setValide(true);
    setTimeout(() => setValide(false), 2000);
    setPanier([]);
  };

  // Items du MegaMenu
  const items = [
    {
      label: "Catalogue",
      icon: "pi pi-book",
      command: () => navigate("/listeBooks")
    },
    {
      label: "Profil",
      icon: "pi pi-user",
      command: () => {
        setShowProfil(true);
        setShowPanier(false);
      }
    },
    {
      label: "Panier",
      icon: "pi pi-shopping-cart",
      command: () => {
        setShowPanier(true);
        setShowProfil(false);
      }
    }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-blue-700 text-white shadow-lg">
        <MegaMenu
          model={items}
          orientation="vertical"
          breakpoint="960px"
          className="bg-blue-700 text-white"
        />
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold mb-4">
          Bienvenue dans votre espace 📖
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Explorez le catalogue et empruntez vos livres préférés
        </p>
      </div>

      <Dialog
        header="👤 Profil utilisateur"
        visible={showProfil}
        style={{ width: "400px" }}
        modal
        onHide={() => setShowProfil(false)}
      >
        <p><strong>Nom :</strong> {user.nom}</p>
        <p><strong>Prénom :</strong> {user.prenom}</p>
        <p><strong>Email :</strong> {user.email}</p>
      </Dialog>

      <Dialog
        header="🛒 Mon Panier"
        visible={showPanier}
        style={{ width: "500px" }}
        modal
        onHide={() => setShowPanier(false)}
      >
        <div className="flex justify-between items-center mb-3">
          <span>Livres sélectionnés</span>
          <Badge value={panier.length} severity="danger" />
        </div>

        {panier.length === 0 ? (
          <p className="text-gray-500">Votre panier est vide</p>
        ) : (
          <div className="max-h-40 overflow-y-auto">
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
            <span className="text-green-600 text-lg font-bold">
              ✅ Emprunt validé !
            </span>
          )}
        </div>
      </Dialog>
    </div>
  );
}
