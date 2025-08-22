import '../../styles/Footer.css';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <div className="grid mt-2" id="footer">
            <div className="col-6 md:col-3">
                <span 
                    style={{ cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => navigate("/contact")}
                >
                    Voulez-vous nous contacter ?
                </span>
            </div>

            <div className="col-6 md:col-3">
                <span 
                    style={{ cursor: "pointer", textDecoration: "underline" }}
                    // L'utilisation de useNavigate est pour naviguer sur les pages .
                
                    onClick={() => navigate("/apropos")} //En cliquant sur le lien sa va aller direment sur la pge A  
                >
                    À propos de nous
                </span>
            </div>

            <div className="col-12 text-center">
                <p style={{ fontStyle: 'italic', fontWeight: 'bolder' }}>
                    &copy; 2025. BIBLI_WAFA TOUS DROITS RÉSERVÉS. RÉALISÉE PAR WAFA
                </p>
            </div>
        </div>
    );
};

export default Footer;
