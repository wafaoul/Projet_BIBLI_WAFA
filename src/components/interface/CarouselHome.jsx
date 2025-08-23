import React, { useState } from "react";
import { Carousel } from "primereact/carousel";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { Card } from "primereact/card";

// Après avoir renommé des mages bk1= book1 
// Ce code permet de mettre les images en dynamique et d'éviter les répétitions.
const images = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/bk${19 + i}.jpeg`,
  alt: `Livre bk${19 + i}`
}))

//  Declaration de la fonction CarouselBibliotheque qui est la foncton princiipale de fichier.
export default function CarouselBibliotheque() {
  // Déclration de la fonction responsiveOptions qui sert à s'adapter en fonction, 
  // de lécran ouvert .Soit 1024px signifie la taille de l'écran.
  // numVisible = les images que la personne vera en fonction de son écan.
  // numScroll = les images seront scroler trois à chaque fois bien sûr en fonction de la largeur de son écran.

  const responsiveOptions = [
    { breakpoint: "1024px", numVisible: 3, numScroll: 3 },
    { breakpoint: "768px", numVisible: 2, numScroll: 2 },
    { breakpoint: "560px", numVisible: 1, numScroll: 1 }
  ];

  // Fonction  features pour l'affichage des cards avec leurs icons, le titre et le text respectifs
  const features = [
    { icon: "pi pi-book", title: "Large choix", description: "Trouvez facilement vos livres favoris." },
    { icon: "pi pi-clock", title: "Emprunt rapide", description: "Empruntez vos livres en quelques clics." },
    { icon: "pi pi-users", title: "Pour les adultes", description: "Envie de se divertir et de plonger dans un monde de rêve." }
  ];

  //Création d'un état indépendant pour chaque image .
  //Et encore création d'un tableau de booléans de même longueur .
  const [empruntsImages, setEmpruntsImages] = useState(images.map(() => false));

  const toggleEmpruntImage = (index) => {
    setEmpruntsImages((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  // On crée les items du carousel avec map, pour avoir l'index exact
  const carouselItems = images.map((item, index) => (
    <div key={index} style={{ padding: "0 10px", textAlign: "center" }}>
      <img
        src={item.src}
        alt={item.alt}
        style={{
          // Du css pour postionner et embelir les cards les carousels, les images ect
          width: "100%",
          height: "auto",
          maxHeight: "300px",
          objectFit: "contain",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          background: "#f8f8f8"
        }}
      />
      <button
        onClick={() => toggleEmpruntImage(index)}
        style={{
          marginTop: "0.5rem",
          padding: "0.3rem 0.6rem",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          backgroundColor: empruntsImages[index] ? "red" : "blue",
          color: "white"
        }}
      >
        {empruntsImages[index] ? "Emprunté" : "Emprunter"}
      </button>
    </div>
  ));

  return (
    <div>
      {/* Section principale */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100vw",
          margin: "0",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          minHeight: "30px"
        }}
      >
        <div style={{ flex: 4 }}>
          <img
            src="/images/bk39.png" // Premier card affiché dans la pge d'acceuil.
            alt="Bibliothèque"
            style={{ width: "100%", height: "auto", maxHeight: "400px", objectFit: "contain", display: "block" }}
          />
        </div>
        <div
          style={{
            flex: 4,
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center"
          }}
        >
          <h2 style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>
            Découvrez et empruntez vos livres facilement
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: "1.4" }}>
            Notre bibliothèque en ligne vous permet de rechercher, emprunter et suivre vos livres préférés rapidement.
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div className="carousel-demo" style={{ padding: "2rem" }}> 
        <Carousel
          value={carouselItems}
          numVisible={3}
          numScroll={3}
          responsiveOptions={responsiveOptions}
          circular
          autoplayInterval={3000}
          itemTemplate={(item) => item} 
        />
      </div>

      {/* Cards features */}
      <div style={{ display: "flex", justifyContent: "space-around", background: "#f8f8f8", marginTop: "2rem", padding: "1rem 0" }}>
        {features.map((feature, index) => (
          <Card
            key={index}
            style={{
              width: "180px",
              textAlign: "center",
              padding: "0.5rem 1rem",
              height: "250px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <i className={feature.icon} style={{ fontSize: "3rem", marginBottom: "1rem", color: "#1976d2" }}></i>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
