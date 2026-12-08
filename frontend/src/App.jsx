// App.jsx : liste des pages du site (React Router).
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ComingSoon from './pages/ComingSoon';
import TestProducts from './pages/TestProducts';
import SaladCreator from './pages/SaladCreator';
import JuiceCreator from './pages/JuiceCreator';
import Cart from './pages/Cart';
import Shop from './pages/Shop';
import Discover from './pages/Discover';
import Login from './pages/Login';
import Account from './pages/Account';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Toutes ces pages ont le même en-tête et le même pied de page (Layout) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/salade" element={<SaladCreator />} />
          <Route path="/jus" element={<JuiceCreator />} />
          <Route path="/panier" element={<Cart />} />
          <Route path="/boutique" element={<Shop />} />
          <Route path="/decouvrir" element={<Discover />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/mon-espace" element={<Account />} />

          {/* Page de test de la connexion à MySQL (gardée pour vérifier) */}
          <Route path="/test" element={<TestProducts />} />

          {/* Adresse inconnue : page "Bientôt disponible" */}
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
