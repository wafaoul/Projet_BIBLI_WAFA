import React from "react";
import { Menubar } from "primereact/menubar";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useAuth } from "../securite/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();

  const items = [ // Création du header du site qui sera dans chaque page ouvert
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
      src="/images/log.png"
      alt="Logo"
      style={{ height: "90px", width: "auto", marginRight: "1rem" }}
    />
  );

  return (
    <div className="layout-container">
      <Menubar
        model={items}
        start={start}
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      />
      <div className="content-container">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
