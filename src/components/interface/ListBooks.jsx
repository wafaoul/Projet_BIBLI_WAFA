import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { Rating } from 'primereact/rating';
import { InputText } from 'primereact/inputtext';
import { useNavigate } from 'react-router-dom'; // <--- import

const livresExemple = [  // Images des livres , titres et Auteurs qui sont mis dans un tableau.
    { id: 1, titre: "Le Petit Prince", auteur: "Antoine ", image: "/images/bk13.png", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 2, titre: "Les Misérables", auteur: "Victor Hugo", image: "/images/bk14.png", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 3, titre: "L'Étranger", auteur: "Albert Camus", image: "/images/bk15.png", dispo: "INDISPONIBLE", rating: 3 }, 
    { id: 4, titre: "1984", auteur: "George Orwell", image: "/images/bk16.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 5, titre: "Le Seigneur des Anneaux", auteur: "J.R.R. ", image: "/images/bk17.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 6, titre: "Harry Potter", auteur: "J.K. Rowling", image: "/images/bk18.jpeg", dispo: "INDISPONIBLE", rating: 5 }, 
    { id: 7, titre: "Crime et Châtiment", auteur: "Fiodor", image: "/images/bk19.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 8, titre: "Le Comte ", auteur: "Alexandre Dumas", image: "/images/bk20.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 9, titre: "Madame Bovary", auteur: "Gustave Flaubert", image: "/images/bk21.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 10, titre: "Don Quichotte", auteur: "Miguel de Cervantes", image: "/images/bk22.jpeg", dispo: "INDISPONIBLE", rating: 5 }, 
    { id: 11, titre: "Les Fleurs du Mal", auteur: "Charles Baudelaire", image: "/images/bk23.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 12, titre: "La Peste", auteur: "Albert Camus", image: "/images/bk24.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 13, titre: "Germinal", auteur: "Émile Zola", image: "/images/bk25.jpeg", dispo: "INDISPONIBLE", rating: 4 }, 
    { id: 14, titre: "Le Rouge et le Noir", auteur: "Stendhal", image: "/images/bk26.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 15, titre: "Les Trois Mousquetaires", auteur: "Alexandre Dumas", image: "/images/bk27.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 16, titre: "Anna Karénine", auteur: "Léon Tolstoï", image: "/images/bk28.jpeg", dispo: "DISPONIBLE", rating: 5 },
    { id: 17, titre: "Orgueil et Préjugés", auteur: "Jane Austen", image: "/images/bk29.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 18, titre: "Moby Dick", auteur: "Herman Melville", image: "/images/bk30.jpeg", dispo: "INDISPONIBLE", rating: 4 }, 
    { id: 19, titre: "Le Vieil Homme et la Mer", auteur: "Ernest Hemingway", image: "/images/bk31.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 20, titre: "Faust", auteur: "Johann Wolfgang ", image: "/images/bk32.jpeg", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 21, titre: "Le Journal d’Anne Frank", auteur: "Anne Frank", image: "/images/bk33.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 22, titre: "Les Raisins de la Colère", auteur: "John Steinbeck", image: "/images/bk34.jpeg", dispo: "INDISPONIBLE", rating: 4 },
    { id: 23, titre: "La Métamorphose", auteur: "Franz Kafka", image: "/images/bk35.jpeg", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 24, titre: "Ulysse", auteur: "James Joyce", image: "/images/bk36.jpeg", dispo: "DISPONIBLE", rating: 3 }, 
    { id: 25, titre: "La Divine Comédie", auteur: "Dante Alighieri", image: "/images/bk37.png", dispo: "DISPONIBLE", rating: 5 }, 
    { id: 26, titre: "Le Paradis Perdu", auteur: "John Milton", image: "/images/bk38.png", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 27, titre: "Le Paradis ", auteur: "John Milton", image: "/images/bk39.png", dispo: "DISPONIBLE", rating: 4 }, 
    { id: 28, titre: "Perdu dans la vie", auteur: "John Milton", image: "/images/bk40.png", dispo: "DISPONIBLE", rating: 4 }, ]; 

export default function ListeLivres() {
    const navigate = useNavigate(); 
    const [livres, setLivres] = useState([]);
    const [search, setSearch] = useState('');
    const [panier, setPanier] = useState([]);
    const [panierVisible, setPanierVisible] = useState(false);

    useEffect(() => {
        setLivres(livresExemple);
    }, []);

    const getSeverity = (livre) => (livre.dispo === 'DISPONIBLE' ? 'success' : 'danger');

    const handleEmprunt = (livre) => {
        if (livre.dispo === "DISPONIBLE") {
            if (panier.length < 3) {
                setPanier(prev => [...prev, livre]);
                setLivres(prevLivres =>
                    prevLivres.map(l =>
                        l.id === livre.id ? { ...l, dispo: "INDISPONIBLE" } : l
                    )
                );
            } else {
                alert("Vous ne pouvez emprunter que 3 livres maximum !");
            }
        }
    };

    const handleRetirerPanier = (livre) => {
        setPanier(prev => prev.filter(l => l.id !== livre.id));
        setLivres(prevLivres =>
            prevLivres.map(l =>
                l.id === livre.id ? { ...l, dispo: "DISPONIBLE" } : l
            )
        );
    };

    const filteredLivres = livres
        .filter(l =>
            l.titre.toLowerCase().includes(search.toLowerCase()) ||
            l.auteur.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => a.titre.localeCompare(b.titre));

    const panierHeader = (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <h3 style={{ margin: 0, fontWeight: 'bold', color: '#333' }}>Mon Panier ({panier.length}/3)</h3>
            <Button 
                icon="pi pi-times" 
                className="p-button-text p-button-danger" 
                onClick={() => setPanierVisible(false)} 
                style={{ fontSize: '1.2rem' }}
            />
        </div>
    );

    return (
        <div>
            {/* Barre supérieure avec bouton retour*/}
            <div className="flex justify-content-between align-items-center mb-5">
                {/* Bouton retour  dans la pge qu'on etait*/}
                <Button
                    icon="pi pi-arrow-left"
                    className="p-button-rounded p-button-secondary"
                    onClick={() => navigate(-1)} // <--- revenir à la page précédente
                    tooltip="Retour"
                    tooltipOptions={{ position: 'bottom' }}
                />

                {/* Barre de recherche */}
                <div className="p-inputgroup w-6">
                    <InputText
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher un livre par titre ou auteur ..."
                    />
                </div>

                {/* Panier */}
                <Button
                    icon="pi pi-shopping-cart"
                    label={`${panier.length}`}
                    className="p-button-rounded p-button-info"
                    onClick={() => setPanierVisible(true)}
                />
            </div>

            {/* Liste des livres */}
            <div className="grid">
                {filteredLivres.map((livre) => {
                    const estDansPanier = panier.find(l => l.id === livre.id);
                    return (
                        <div key={livre.id} className="col-12 sm:col-6 md:col-4 lg:col-3 p-2">
                            <div 
                                className="p-4 border-1 surface-border surface-card border-round shadow-2 flex flex-column justify-content-between"
                                style={{ minHeight: "450px" }}
                            >
                                <div className="flex flex-column align-items-center gap-3">
                                    <img
                                        src={livre.image}
                                        alt={livre.titre}
                                        className="w-full border-round shadow-2"
                                        style={{ height: "220px", objectFit: "cover" }}
                                    />
                                    <div className="text-lg font-bold text-center">{livre.titre}</div>
                                    <span className="font-semibold text-600">{livre.auteur}</span>
                                    <Rating value={livre.rating} readOnly cancel={false} />
                                </div>

                                <div className="flex flex-column gap-2 mt-2">
                                    <Button
                                        icon="pi pi-bookmark"
                                        label={livre.dispo === 'DISPONIBLE' ? "Emprunter" : estDansPanier ? "Déjà pris" : "Indisponible"}
                                        className="p-button-rounded w-full"
                                        style={{
                                            backgroundColor: livre.dispo === 'DISPONIBLE' ? '#1976d2' : '#d32f2f',
                                            color: 'white',
                                            fontWeight: 'bold',
                                            border: 'none',
                                            boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
                                        }}
                                        onClick={() => handleEmprunt(livre)}
                                        disabled={estDansPanier ? true : false}
                                    />
                                    <Tag value={livre.dispo} severity={getSeverity(livre)} className="w-full text-center" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Dialog panier */}
            <Dialog header={panierHeader} visible={panierVisible} style={{ width: '400px' }} onHide={() => setPanierVisible(false)}>
                {panier.length === 0 && <p>Aucun livre sélectionné</p>}
                {panier.map(l => (
                    <div key={l.id} className="flex justify-content-between align-items-center py-2">
                        <span>{l.titre}</span>
                        <Button icon="pi pi-times" className="p-button-text p-button-danger" onClick={() => handleRetirerPanier(l)} />
                    </div>
                ))}
            </Dialog>
        </div>
    );
}
