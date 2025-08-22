import './App.css';
import { Route, Routes } from "react-router-dom";
import Home from './components/interface/Home';
import Apropos from './components/interface/Apropos';
import Contact from './components/interface/Contact';
import Connexion from './components/interface/Connexion';
import Footer from './components/interface/Footer';
import CarouselHome from './components/interface/CarouselHome';
import CreateCompte from './components/interface/CreateCompte';
import ListBooks from './components/interface/ListBooks';
import PageConnexion from './components/interface/PageConnexion';






function App() {
    return (
        <Routes>
            {/* Route principale qui charge Home */}
            <Route path="/" element={<Home />}>
                <Route index element={<CarouselHome />} />
                <Route path="contact" element={<Contact />} />
                <Route path="apropos" element={<Apropos />} />
                <Route path="connexion" element={<Connexion />} />
                <Route path="/PageConnexion" element={<PageConnexion />} />

                <Route path="footer" element={<Footer />} />
                <Route path="listeBooks" element={<ListBooks />} />
                <Route path="createCompte" element={<CreateCompte />} />


            </Route>
        </Routes>
    );


}

export default App;
