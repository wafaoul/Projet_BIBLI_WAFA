import React, { useState } from "react";
import { Menubar } from "primereact/menubar";
import { Button } from "primereact/button";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useAuth } from "../securite/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const [visible, setVisible] = useState(false);

  const items = [
    {
      label: "Accueil",
      icon: "pi pi-home",
      command: () => navigate("/")
    },
    {
      label: "Contact",
      icon: "pi pi-envelope",
      command: () => navigate("/contact")
    },
    {
      label: "À propos",
      icon: "pi pi-fw pi-info-circle",
      command: () => navigate("/apropos")
    },

      {
      label: "Les livres",
      icon: "pi pi-fw pi-book",
      command: () => navigate("/listeBooks")
    },

      {
      label: "Créer un compte",
      icon: "pi pi-user-plus",
      command: () => navigate("/createCompte")
    },


    {
      label: isLoggedIn ? "Déconnexion" : "Connexion",
      icon: isLoggedIn ? "pi pi-fw pi-sign-out" : "pi pi-fw pi-user",
      command: () => {
        if (isLoggedIn) {
          logout();
          navigate("/");
        } else {
          navigate("/connexion");
        }
      }
    }
  ];

  const start = (
    <img
    src="/images/log.png"      alt="Logo"
      style={{ height: "90px", width: "auto", marginRight: "1rem" }}
    />
  );

  // Bouton burger pour mobile
  const end = (
    <Button
      icon="pi pi-bars"
      className="p-button-text p-ml-auto"
      onClick={() => setVisible(!visible)}
    />
  );

  return (
    <div className="layout-container">
      <Menubar
        model={items}
        start={start}
        end={end}
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      />
      {/* Menu overlay pour mobile */}
      {visible && (
        <div
          style={{
            position: "absolute",
            top: "60px",
            right: "10px",
            background: "white",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            zIndex: 1000,
            borderRadius: "5px",
            overflow: "hidden"
          }}
        >
          {items.map((item, index) => (
            <div
              key={index}
              style={{ padding: "10px 20px", cursor: "pointer" }}
              onClick={() => {
                item.command();
                setVisible(false);
              }}
            >
              <i className={item.icon} style={{ marginRight: "8px" }}></i>
              {item.label}
            </div>
          ))}
        </div>
      )}
      <div className="content-container">
        <Outlet />
 </div>
      <Footer />
    </div>
  );
}
