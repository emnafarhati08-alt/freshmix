// Page d'ACCUEIL, construite d'après la maquette Figma (figma.pdf, page 2).
// Chaque section est dans son propre fichier : src/components/home/
import HeroSection from '../components/home/HeroSection';
import WorkshopsSection from '../components/home/WorkshopsSection';
import MethodSection from '../components/home/MethodSection';
import RecipesSection from '../components/home/RecipesSection';
import LiveSection from '../components/home/LiveSection';
import PromisesSection from '../components/home/PromisesSection';
import OfferSection from '../components/home/OfferSection';

function Home() {
  return (
    <>
      <HeroSection />       {/* Créez, mixez, savourez ! + la cheffe */}
      <WorkshopsSection />  {/* Deux ateliers, mille possibilités */}
      <MethodSection />     {/* Le concept en 4 étapes simples */}
      <RecipesSection />    {/* Recettes phares à personnaliser */}
      <LiveSection />       {/* Contrôlez vos apports en temps réel */}
      <PromisesSection />   {/* Les 4 engagements */}
      <OfferSection />      {/* Prêt à inventer votre recette signature ? */}
    </>
  );
}

export default Home;
