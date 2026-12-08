// Image d'un ingrédient.
// Si la base de données n'a pas encore de photo (image_url vide),
// on affiche une icône sur un fond vert clair à la place.
import { Carrot, Droplet, Drumstick, Leaf, Nut } from 'lucide-react';

// Une icône par type d'ingrédient
const ICONS = {
  base: Leaf,
  vegetable: Carrot,
  protein: Drumstick,
  topping: Nut,
  sauce: Droplet,
};

function IngredientPicture({ ingredient, className }) {
  if (ingredient.image_url) {
    return <img src={ingredient.image_url} alt="" className={`object-cover ${className}`} />;
  }

  const Icon = ICONS[ingredient.ingredient_type] || Leaf;
  return (
    <div className={`bg-fm-mint text-fm-leaf flex items-center justify-center ${className}`}>
      <Icon size={32} strokeWidth={1.5} />
    </div>
  );
}

export default IngredientPicture;
