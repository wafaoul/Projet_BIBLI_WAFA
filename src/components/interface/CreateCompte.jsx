import React, { useState } from "react";
import "../../styles/Contact.css";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// Formulaire pour créer son compte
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
    setUserInfo({ ...userInfo, [name]: value });
    setError("");
    setSuccess("");
  };

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = (e) => {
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
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#555", 
        padding: "2rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          width: "100%",
          maxWidth: "500px",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#1D4ED8",
          }}
        >
          Créer un compte
        </h3>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={userInfo.nom}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={userInfo.prenom}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Email : sarah12@gmail.com"
          value={userInfo.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Mot de passe"
            value={userInfo.password}
            onChange={handleChange}
            required
            style={{ ...inputStyle, paddingRight: "35px" }}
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

        <div style={{ position: "relative" }}>
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirmer le mot de passe"
            value={userInfo.confirmPassword}
            onChange={handleChange}
            required
            style={{ ...inputStyle, paddingRight: "35px" }}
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

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}

        <div>
          <button type="submit" style={buttonStyle}>
            Créer un compte
          </button>
        </div>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  marginBottom: "1rem",
  borderRadius: "10px",
  border: "1px solid #CBD5E1",
  fontSize: "1rem",
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "0.75rem",
  backgroundColor: "#1D4ED8",
  color: "white",
  fontWeight: "bold",
  border: "none",
  borderRadius: "10px",
  marginTop: "1rem",
  cursor: "pointer",
  transition: "0.3s",
};
