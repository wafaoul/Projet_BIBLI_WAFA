import React from 'react';
// Importation du card de la bibliothèque primereact.
import { Card } from 'primereact/card';

export default function Apropos() {
    return (
      // les élements du card de primereact.
      // On a trois cards composée chacun du titre et du text .
        <div className="p-6 md:p-10 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-10 text-center">À propos de notre bibliothèque</h1>

            <div className="flex flex-column gap-6">
                {/* Card 1 */}
                <Card 
                    title="Notre mission" 
                    style={{ minHeight: "200px" }}
                >
                    <p>
                        Notre bibliothèque numérique permet aux utilisateurs de consulter et d’emprunter des livres facilement.<br/><br/>
                        Elle est conçue pour offrir une expérience simple et intuitive, accessible aux adultes.
                    </p>
                </Card>

                {/* Card 2 */}
                <Card 
                    title="Fonctionnalités principales" 
                    style={{ minHeight: "200px" }}
                >
                    <p>
                        Rechercher des livres par titre ou auteur,  gérer son panier <br/>
                        emprunter jusqu'à 3 livres simultanément,  et suivre facilement vos emprunts.
                    </p>
                </Card>

                {/* Card 3 */}
                <Card 
                    title="Notre équipe" 
                    style={{ minHeight: "200px" }}
                >
                    <p>
                        Ce projet a été développé par Wafa dans le cadre d’un projet de développement web.<br/><br/>
                        L'objectif est de créer une interface simple et agréable pour tous les utilisateurs.
                    </p>
                </Card>
            </div>
        </div>
    );
}
