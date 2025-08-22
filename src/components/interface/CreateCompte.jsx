import React, { useState } from "react";
import "../../styles/Contact.css";

// Puisque pour le moment on ne  utilise pas de back,
// il n'ya plus ni de securité ni de  hashage de mot de passe ,
// et normalent le hashage on le met dans le back-end.
// La verfication est juste sur confirmer que c'est le même mot de passe et respecter les caractere du mot de passe .
export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [userInfo, setUserInfo] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo({
      ...userInfo,
      [name]: value,
    });
    setError("");
    setSuccess("");
  };

  // Vérification des règles du mot de passe
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userInfo.password !== userInfo.confirmPassword) {
      setError("❌ Les mots de passe ne correspondent pas !");
      return;
    }

    if (!validatePassword(userInfo.password)) {
      setError(
        "❌ Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial."
      );
      return;
    }

    setSuccess("✅ Compte créé avec succès !");
    setUserInfo({
      nom: "",
      prenom: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div>
          <h3>Créer un compte</h3>
        </div>
        <div>
          <input
            type="text"
            name="nom"
            placeholder="Nom"
            value={userInfo.nom}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            value={userInfo.prenom}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email : sarah12@gmail.com"
            value={userInfo.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Mot de passe */}
        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Mot de passe"
            value={userInfo.password}
            onChange={handleChange}
            required
            style={{ width: "100%", paddingRight: "35px" }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Confirmation mot de passe */}
        <div style={{ position: "relative" }}>
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirmer le mot de passe"
            value={userInfo.confirmPassword}
            onChange={handleChange}
            required
            style={{ width: "100%", paddingRight: "35px" }}
          />
          <span
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <div>
          <button type="submit">Créer un compte</button>
        </div>
      </form>
    </div>
  );
}
