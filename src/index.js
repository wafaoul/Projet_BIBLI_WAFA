import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'primereact/resources/themes/saga-blue/theme.css';  // Thème de PrimeReact
import 'primereact/resources/primereact.min.css';          // CSS de base de PrimeReact
import 'primeicons/primeicons.css';                        // CSS des icônes de PrimeReact
import './index.css';
import App from './App';
import { AuthProvider } from "./components/securite/AuthContext";
import { BrowserRouter } from "react-router-dom";
import 'primereact/resources/themes/lara-light-indigo/theme.css'; // ou un autre thème

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter >,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
