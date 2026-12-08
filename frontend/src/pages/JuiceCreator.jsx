// Page "CRÉER MON JUS" (Juice Lab), d'après la maquette Figma (page 5).
// - à gauche : 1. format  2. base liquide  3. texture  + équilibre du mix
//              4. fruits  5. légumes & boosters  (en pourcentages, total = 100 %)
// - à droite : la bouteille qui se remplit, la nutrition et le total
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Apple, Droplet, Droplets, Filter, FlaskConical, GlassWater, Leaf, Milk, Shuffle, Zap } from 'lucide-react';
import { getIngredients, getRecipes } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { DEPOSIT, FORMATS, LIQUIDS, QUICK_RECIPES, STEP, TEXTURES } from '../data/juiceSettings';
import OptionCard from '../components/juice/OptionCard';
import JuiceIngredientCard from '../components/juice/JuiceIngredientCard';
import MixBar from '../components/juice/MixBar';
import JuiceBlock from '../components/juice/JuiceBlock';
import JuiceSummary from '../components/juice/JuiceSummary';
import PopularRecipes from '../components/juice/PopularRecipes';
import { formatPrice } from '../utils/formatPrice';

// Une icône pour chaque base liquide et chaque texture
const LIQUID_ICONS = { pure: <Droplet size={18} />, coconut: <Droplets size={18} />, almond: <Milk size={18} /> };
const TEXTURE_ICONS = { light: <GlassWater size={18} />, smoothie: <Filter size={18} />, shot: <Zap size={18} /> };

function JuiceCreator() {
  const { lang, t } = useLanguage();
  const j = t('juice'); // tous les textes de cette page
  const { addItem } = useCart();
  const navigate = useNavigate();

  const [ingredients, setIngredients] = useState([]); // fruits, légumes, boosters (in_juice = 1)
  const [recipes, setRecipes] = useState([]);         // recettes populaires
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Les choix du client
  const [format, setFormat] = useState(330);       // 330 ou 500 ml
  const [liquid, setLiquid] = useState('pure');    // base liquide
  const [texture, setTexture] = useState('light'); // texture
  const [percents, setPercents] = useState({});    // { idIngrédient: pourcentage }, ex. { 16: 40, 19: 30 }
  const [name, setName] = useState(j.defaultName); // nom du jus (bouton "Renommer")
  const [message, setMessage] = useState(null);

  // Au premier affichage : ingrédients + recettes, en même temps (Promise.all)
  useEffect(() => {
    Promise.all([getIngredients(), getRecipes('juice')])
      .then(([ingredientList, recipeList]) => {
        setIngredients(ingredientList.filter((ingredient) => ingredient.in_juice === 1));
        setRecipes(recipeList);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // ---------- Petites fonctions ----------

  function percentOf(id) {
    return percents[id] || 0;
  }

  // Total des pourcentages (doit atteindre 100)
  let totalPercent = 0;
  Object.values(percents).forEach((p) => (totalPercent += p));

  // Le mix, sous forme de liste [{ ingredient, percent }], du plus grand au plus petit
  const mix = ingredients
    .filter((ingredient) => percentOf(ingredient.id) > 0)
    .map((ingredient) => ({ ingredient, percent: percentOf(ingredient.id) }))
    .sort((a, b) => b.percent - a.percent);

  // Change le pourcentage d'un ingrédient (+10 ou −10)
  function changePercent(id, delta) {
    const value = percentOf(id) + delta;
    if (value < 0 || totalPercent + delta > 100) return; // on ne dépasse jamais 100 %
    const copy = { ...percents };
    if (value === 0) delete copy[id];
    else copy[id] = value;
    setPercents(copy);
    setMessage(null);
  }

  // Remplit le mix avec une recette (items = [{ ingredient_id, quantity }])
  function loadRecipe(recipe) {
    const copy = {};
    recipe.items.forEach((item) => (copy[item.ingredient_id] = item.quantity));
    setPercents(copy);
    setName(lang === 'ar' ? recipe.name_ar : recipe.name_fr);
    setMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // "Surprenez-moi" : 3 ingrédients au hasard, à 50 %, 30 % et 20 %
  function surprise() {
    const shuffled = [...ingredients].sort(() => Math.random() - 0.5);
    const [a, b, c] = shuffled;
    setPercents({ [a.id]: 50, [b.id]: 30, [c.id]: 20 });
    setName(j.surpriseName);
    setMessage(null);
  }

  // ---------- Calculs ----------

  // Nutrition : un ingrédient à p % d'une bouteille de V ml ≈ V × p / 100 grammes.
  // Les valeurs de la base sont pour "portion_g" grammes, donc on fait une règle de trois.
  function nutritionOf(percentList, volume) {
    const result = { kcal: 0, carbs: 0, protein: 0, fibre: 0 };
    percentList.forEach(({ ingredient, percent }) => {
      const grams = (volume * percent) / 100;
      const factor = grams / ingredient.portion_g;
      result.kcal += ingredient.calories * factor;
      result.carbs += ingredient.carbs_g * factor;
      result.protein += ingredient.protein_g * factor;
      result.fibre += ingredient.fibre_g * factor;
    });
    return {
      kcal: Math.round(result.kcal),
      carbs: Math.round(result.carbs),
      protein: Math.round(result.protein * 10) / 10,
      fibre: Math.round(result.fibre * 10) / 10,
    };
  }

  const nutrition = nutritionOf(mix, format);
  const formatPriceValue = FORMATS.find((f) => f.id === format).price;
  const total = formatPriceValue + DEPOSIT;

  // kcal d'une recette populaire (pour la petite carte), en 330 ml
  function recipeKcal(recipe) {
    const list = recipe.items
      .map((item) => ({ ingredient: ingredients.find((i) => i.id === item.ingredient_id), percent: item.quantity }))
      .filter((entry) => entry.ingredient);
    return nutritionOf(list, 330).kcal;
  }

  // ---------- Actions ----------

  function handleAddToCart() {
    if (totalPercent !== 100) {
      setMessage({ type: 'error', text: j.errorPercent.replace('{n}', totalPercent) });
      return;
    }
    addItem({
      key: `juice-${Date.now()}`,
      kind: 'juice',
      name,
      price: total,
      image: mix[0].ingredient.image_url,
      details: {
        format,
        liquid,
        texture,
        kcal: nutrition.kcal,
        ingredients: mix.map(({ ingredient, percent }) => ({
          id: ingredient.id,
          name_fr: ingredient.name_fr,
          name_ar: ingredient.name_ar,
          percent,
        })),
      },
    });
    navigate('/panier');
  }

  // "Partager" : copie la recette en texte dans le presse-papier
  function handleShare() {
    const text =
      `${name} (${format} ml) : ` +
      mix.map(({ ingredient, percent }) => `${lang === 'ar' ? ingredient.name_ar : ingredient.name_fr} ${percent}%`).join(', ');
    navigator.clipboard
      .writeText(text)
      .then(() => setMessage({ type: 'success', text: j.shared }))
      .catch(() => setMessage({ type: 'error', text: text }));
  }

  // ---------- Affichage ----------

  if (loading) return <p className="max-w-300 mx-auto px-6 py-10">{j.loading}</p>;
  if (error) {
    return (
      <p className="max-w-300 mx-auto my-10 bg-fm-orange/20 border border-fm-orange rounded-lg p-4">
        ❌ {error} — {t('errorHelp')}
      </p>
    );
  }

  const fruits = ingredients.filter((i) => i.ingredient_type === 'fruit');
  const boosters = ingredients.filter((i) => i.ingredient_type !== 'fruit');
  const canAdd = totalPercent + STEP <= 100;

  return (
    <div className="max-w-300 mx-auto px-6 py-8">
      {/* ===== En-tête de la page ===== */}
      <p className="flex flex-wrap items-center gap-2 text-xs">
        <span className="bg-fm-mint text-fm-deep font-semibold tracking-wide rounded-full px-3 py-1">{j.kicker}</span>
        <span className="flex items-center gap-1 text-fm-deep"><Zap size={13} /> {j.kicker2}</span>
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4 mt-3">
        <div className="max-w-xl">
          <h1 className="text-4xl font-extrabold text-fm-deep tracking-tight">{j.title}</h1>
          <p className="text-gray-600 mt-2">{j.text}</p>
        </div>
        {/* Raccourcis : surprise + 2 recettes */}
        <div className="flex flex-wrap gap-2">
          <button onClick={surprise} className="flex items-center gap-1.5 bg-fm-lime text-fm-deep text-sm font-semibold rounded-full px-3 py-1.5">
            <Shuffle size={14} /> {j.surprise}
          </button>
          {QUICK_RECIPES.map((id) => {
            const recipe = recipes.find((r) => r.id === id);
            if (!recipe) return null;
            return (
              <button key={id} onClick={() => loadRecipe(recipe)} className="flex items-center gap-1.5 bg-fm-mint text-fm-deep text-sm font-medium rounded-full px-3 py-1.5">
                <Leaf size={13} /> {lang === 'ar' ? recipe.name_ar : recipe.name_fr}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* ===== Colonne de gauche ===== */}
        <div className="flex flex-col gap-5">
          {/* 1. Format */}
          <JuiceBlock icon={<FlaskConical size={18} />} title={j.step1} right={j.step1Right}>
            <div className="grid gap-3 sm:grid-cols-2">
              {FORMATS.map((f) => (
                <OptionCard
                  key={f.id}
                  selected={format === f.id}
                  onClick={() => setFormat(f.id)}
                  icon={<span className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${format === f.id ? 'bg-white text-fm-deep' : 'bg-white'}`}>{f.id}</span>}
                  title={j.formats[f.id].title}
                  subtitle={j.formats[f.id].text}
                  right={formatPrice(f.price, t('currency'))}
                />
              ))}
            </div>
          </JuiceBlock>

          {/* 2. Base liquide */}
          <JuiceBlock icon={<Droplet size={18} />} title={j.step2} right={j.included}>
            <div className="grid gap-3 sm:grid-cols-3">
              {LIQUIDS.map((id) => (
                <OptionCard
                  key={id}
                  selected={liquid === id}
                  onClick={() => setLiquid(id)}
                  icon={LIQUID_ICONS[id]}
                  title={j.liquids[id].title}
                  subtitle={j.liquids[id].text}
                />
              ))}
            </div>
          </JuiceBlock>

          {/* 3. Texture */}
          <JuiceBlock icon={<Filter size={18} />} title={j.step3} right={j.custom}>
            <div className="grid gap-3 sm:grid-cols-3">
              {TEXTURES.map((id) => (
                <OptionCard
                  key={id}
                  selected={texture === id}
                  onClick={() => setTexture(id)}
                  icon={TEXTURE_ICONS[id]}
                  title={j.textures[id].title}
                  subtitle={j.textures[id].text}
                />
              ))}
            </div>
          </JuiceBlock>

          {/* Équilibre du mix */}
          <MixBar mix={mix} totalPercent={totalPercent} />

          {/* 4. Fruits */}
          <JuiceBlock
            icon={<Apple size={18} />}
            title={j.step4}
            hint={j.step4Hint}
            right={<span className="bg-fm-mint text-fm-deep font-semibold rounded-full px-3 py-1">{fruits.length} {j.varieties}</span>}
          >
            <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
              {fruits.map((ingredient) => (
                <JuiceIngredientCard
                  key={ingredient.id}
                  ingredient={ingredient}
                  percent={percentOf(ingredient.id)}
                  canAdd={canAdd}
                  onLess={() => changePercent(ingredient.id, -STEP)}
                  onMore={() => changePercent(ingredient.id, STEP)}
                />
              ))}
            </div>
          </JuiceBlock>

          {/* 5. Légumes & boosters */}
          <JuiceBlock icon={<Leaf size={18} />} title={j.step5} hint={j.step5Hint}>
            <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
              {boosters.map((ingredient) => (
                <JuiceIngredientCard
                  key={ingredient.id}
                  ingredient={ingredient}
                  percent={percentOf(ingredient.id)}
                  canAdd={canAdd}
                  onLess={() => changePercent(ingredient.id, -STEP)}
                  onMore={() => changePercent(ingredient.id, STEP)}
                />
              ))}
            </div>
          </JuiceBlock>

          {/* Conseil de la cheffe */}
          <div className="bg-linear-to-r from-fm-deep to-[#2F6B45] rounded-3xl p-5 flex items-center gap-4 text-white">
            <img src="/images/cheffe.png" alt="" className="w-14 h-14 rounded-full object-cover bg-white shrink-0" />
            <p className="text-sm leading-relaxed">
              <span className="block text-xs font-bold tracking-wide text-fm-lime">{j.tipTitle}</span>
              {j.tipText}
            </p>
          </div>
        </div>

        {/* ===== Colonne de droite ===== */}
        <JuiceSummary
          mix={mix}
          format={format}
          name={name}
          onRename={setName}
          nutrition={nutrition}
          total={total}
          message={message}
          onAdd={handleAddToCart}
          onShare={handleShare}
        />
      </div>

      {/* ===== Recettes populaires ===== */}
      <PopularRecipes recipes={recipes} kcalOf={recipeKcal} price={FORMATS[0].price + DEPOSIT} onLoad={loadRecipe} />
    </div>
  );
}

export default JuiceCreator;
