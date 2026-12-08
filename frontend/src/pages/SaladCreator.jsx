// Page "CRÉER MA SALADE" (Salad Creator), d'après la maquette Figma.
// - à gauche : les 5 blocs pour choisir les ingrédients
// - à droite : "Votre bol en direct" (il reste visible quand on descend)
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getIngredients } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { BOWL_IMAGE, BOWL_PRICE, SALAD_GROUPS } from '../data/saladSettings';
import SaladSection from '../components/salad/SaladSection';
import IngredientCard from '../components/salad/IngredientCard';
import IngredientRow from '../components/salad/IngredientRow';
import SaladSummary from '../components/salad/SaladSummary';

function SaladCreator() {
  const { t } = useLanguage();
  const s = t('salad'); // tous les textes de cette page
  const { addItem } = useCart();
  const navigate = useNavigate(); // pour aller à la page Panier par le code

  const [ingredients, setIngredients] = useState([]); // liste reçue du back-end
  const [loading, setLoading] = useState(true);       // true pendant le chargement
  const [error, setError] = useState(null);           // message si ça échoue

  // La salade du client : { idIngrédient: nombre de portions }
  // Exemple : { 1: 1, 4: 2 } = 1 portion de laitue + 2 portions de tomates
  const [quantities, setQuantities] = useState({});

  // Message affiché sous le bouton "Ajouter au panier" (erreur ou succès)
  const [message, setMessage] = useState(null);

  // Au premier affichage : on demande les ingrédients au back-end
  useEffect(() => {
    getIngredients()
      .then((data) => setIngredients(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // ---------- Petites fonctions utiles ----------

  // Les ingrédients d'un type donné (ex. tous les "base")
  function ingredientsOfType(type) {
    return ingredients.filter((ingredient) => ingredient.ingredient_type === type);
  }

  // Nombre de portions choisies pour un ingrédient (0 s'il n'est pas choisi)
  function quantityOf(id) {
    return quantities[id] || 0;
  }

  // Additionne une valeur (ex. 'calories') pour toute la salade
  function sumOf(field) {
    let sum = 0;
    chosen.forEach((ingredient) => {
      sum += ingredient[field] * quantityOf(ingredient.id);
    });
    return sum;
  }

  // Nombre total de portions choisies dans un bloc (ex. 3 portions de légumes)
  function portionsOfType(type) {
    let sum = 0;
    ingredientsOfType(type).forEach((ingredient) => {
      sum += quantityOf(ingredient.id);
    });
    return sum;
  }

  // ---------- Modifier la salade ----------
  // On ne modifie jamais "quantities" directement :
  // on fait une copie, on change la copie, puis on appelle setQuantities.

  // Met la quantité d'un ingrédient (0 = on le retire de la salade)
  function setQuantity(id, quantity) {
    const copy = { ...quantities };
    if (quantity <= 0) {
      delete copy[id];
    } else {
      copy[id] = quantity;
    }
    setQuantities(copy);
    setMessage(null); // la salade a changé : on efface l'ancien message
  }

  // Mode 'single' : on garde UN SEUL ingrédient de ce bloc.
  // Si on reclique sur celui qui est déjà choisi, on le retire,
  // sauf dans un bloc obligatoire (la base) : il faut toujours en garder une.
  function chooseOnly(group, id) {
    if (quantityOf(id) > 0) {
      if (!group.required) setQuantity(id, 0);
      return;
    }
    const copy = { ...quantities };
    ingredientsOfType(group.type).forEach((ingredient) => delete copy[ingredient.id]);
    copy[id] = 1;
    setQuantities(copy);
    setMessage(null);
  }

  // Mode 'toggle' : ajoute l'ingrédient s'il n'y est pas, sinon le retire
  function toggle(id) {
    setQuantity(id, quantityOf(id) > 0 ? 0 : 1);
  }

  // Ce qui se passe quand on clique sur "Choisir" ou sur une case
  function handleChoose(group, id) {
    if (group.mode === 'single') {
      chooseOnly(group, id);
    } else {
      toggle(id);
    }
  }

  // ---------- Calculs pour la colonne de droite ----------

  // Les ingrédients choisis (ceux qui ont une quantité > 0)
  const chosen = ingredients.filter((ingredient) => quantityOf(ingredient.id) > 0);

  // Total = prix du bol + (prix d'une portion × nombre de portions) pour chaque ingrédient
  let total = BOWL_PRICE;
  chosen.forEach((ingredient) => {
    total += ingredient.price_per_portion * quantityOf(ingredient.id);
  });

  // ---------- Validation ----------

  // Les blocs obligatoires où rien n'est choisi (ex. pas de base)
  const missingGroups = SALAD_GROUPS.filter((group) => group.required && portionsOfType(group.type) === 0);

  // Clic sur "Ajouter ma salade au panier"
  function handleAddToCart() {
    if (missingGroups.length > 0) {
      // Il manque quelque chose : on explique quoi
      setMessage({ type: 'error', text: s.errors[missingGroups[0].type] });
      return;
    }

    // On met la salade dans le panier.
    // key unique (Date.now()) : deux salades différentes restent deux lignes du panier.
    addItem({
      key: `salad-${Date.now()}`,
      kind: 'salad',
      name: s.cartName,
      price: total,
      image: BOWL_IMAGE,
      details: {
        // la liste des ingrédients, pour l'afficher dans le panier
        ingredients: chosen.map((ingredient) => ({
          id: ingredient.id,
          name_fr: ingredient.name_fr,
          name_ar: ingredient.name_ar,
          quantity: quantityOf(ingredient.id),
        })),
        kcal: Math.round(sumOf('calories')),
        protein: Math.round(sumOf('protein_g')),
        fibre: Math.round(sumOf('fibre_g')),
      },
    });
    navigate('/panier');
  }

  // Bouton ✕ d'un ingrédient dans la colonne de droite.
  // On ne retire pas la base (obligatoire) : on la change en cliquant sur une autre.
  function handleRemove(id) {
    setQuantity(id, 0);
  }

  // "Enregistrer cette composition" : on la garde dans le navigateur.
  // (Plus tard, avec la connexion client, on l'enverra dans la table "creations".)
  function handleSave() {
    if (missingGroups.length > 0) {
      setMessage({ type: 'error', text: s.errors[missingGroups[0].type] });
      return;
    }
    const saved = JSON.parse(localStorage.getItem('savedSalads') || '[]');
    saved.push({ date: new Date().toISOString(), quantities, total });
    localStorage.setItem('savedSalads', JSON.stringify(saved));
    setMessage({ type: 'success', text: s.saved });
  }

  // ---------- Affichage ----------

  if (loading) {
    return <p className="max-w-300 mx-auto px-6 py-10">{s.loading}</p>;
  }

  if (error) {
    return (
      <p className="max-w-300 mx-auto my-10 bg-fm-orange/20 border border-fm-orange rounded-lg p-4">
        ❌ {error} — {t('errorHelp')}
      </p>
    );
  }

  return (
    <div className="max-w-300 mx-auto px-6 py-10">
      <h1 className="text-3xl font-extrabold text-fm-deep">{s.title}</h1>

      {/* Fil des étapes : 1. Base › 2. Ingrédients › ... */}
      <p className="text-sm text-gray-500 mt-1">
        {s.steps.map((step, index) => `${index + 1}. ${step}`).join('  ›  ')}
      </p>

      {/* Deux colonnes sur grand écran : 2/3 à gauche, 1/3 à droite */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* ===== Colonne de gauche : les 5 blocs ===== */}
        {/* Les blocs "ligne" (toppings, sauces) sont côte à côte, comme la maquette */}
        <div className="lg:col-span-2 grid gap-6 md:grid-cols-2">
          {SALAD_GROUPS.map((group, index) => {
            const list = ingredientsOfType(group.type);
            const count = list.filter((ingredient) => quantityOf(ingredient.id) > 0).length;
            const portions = portionsOfType(group.type);

            // Badge : "2 / 4 portions" s'il y a un maximum, sinon "1 choisi(s)"
            let badge = null;
            if (group.max) {
              badge = `${portions} / ${group.max} ${s.portions}`;
            } else if (count > 0) {
              badge = `${count} ${s.selectedCount}`;
            } else if (group.required) {
              badge = s.requiredBadge;
            }

            return (
              <SaladSection
                key={group.type}
                wide={group.display === 'card'}
                number={index + 1}
                title={s.groups[group.type]}
                hint={s.hints[group.type]}
                badge={badge}
              >
                {group.display === 'card' ? (
                  // Grandes cartes : 2 colonnes pour la base, 3 pour les autres
                  <div className={`grid gap-4 sm:grid-cols-2 ${group.type === 'base' ? '' : 'md:grid-cols-3'}`}>
                    {list.map((ingredient) => (
                      <IngredientCard
                        key={ingredient.id}
                        ingredient={ingredient}
                        mode={group.mode}
                        quantity={quantityOf(ingredient.id)}
                        // + désactivé quand le maximum du bloc est atteint
                        canAdd={!group.max || portions < group.max}
                        onChoose={() => handleChoose(group, ingredient.id)}
                        onChange={(quantity) => setQuantity(ingredient.id, quantity)}
                      />
                    ))}
                  </div>
                ) : (
                  // Lignes de liste (toppings, sauces)
                  <div className="flex flex-col gap-2">
                    {list.map((ingredient) => (
                      <IngredientRow
                        key={ingredient.id}
                        ingredient={ingredient}
                        mode={group.mode}
                        quantity={quantityOf(ingredient.id)}
                        onChoose={() => handleChoose(group, ingredient.id)}
                      />
                    ))}
                  </div>
                )}
              </SaladSection>
            );
          })}
        </div>

        {/* ===== Colonne de droite : le récapitulatif en direct ===== */}
        <SaladSummary
          chosen={chosen}
          quantityOf={quantityOf}
          total={total}
          message={message}
          onRemove={handleRemove}
          onAdd={handleAddToCart}
          onSave={handleSave}
        />
      </div>
    </div>
  );
}

export default SaladCreator;
