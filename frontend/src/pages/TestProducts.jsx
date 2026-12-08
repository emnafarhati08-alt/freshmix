// Page de TEST : prouve que React → Express → MySQL communiquent,
// et que la bascule français / arabe fonctionne.
// (Ce n'est pas encore une vraie page du site.)
import { useEffect, useState } from 'react';
import { Leaf, MapPin } from 'lucide-react';
import { getProducts } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

function TestProducts() {
  const { lang, t } = useLanguage(); // langue actuelle + fonction de traduction

  const [products, setProducts] = useState([]); // la liste reçue du back-end
  const [loading, setLoading] = useState(true); // true pendant le chargement
  const [error, setError] = useState(null);     // message si ça échoue

  // Au premier affichage de la page, on demande les produits
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="flex items-center gap-2 text-3xl font-bold text-fm-deep mb-6">
        <Leaf className="text-fm-leaf" /> {t('testTitle')}
      </h1>

      {loading && <p>{t('loading')}</p>}

      {error && (
        <p className="bg-fm-orange/20 border border-fm-orange rounded-lg p-4">
          ❌ {error} — {t('errorHelp')}
        </p>
      )}

      {!loading && !error && (
        <>
          <p className="mb-4 text-fm-leaf font-medium">
            ✅ {products.length} {t('productsReceived')}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {products.map((product) => (
              <div key={product.id} className="bg-white border border-fm-pale rounded-xl p-4">
                <div className="flex justify-between items-start">
                  {/* Le nom s'affiche dans la langue choisie : name_fr ou name_ar */}
                  <h2 className="font-semibold text-lg">
                    {lang === 'ar' ? product.name_ar : product.name_fr}
                  </h2>
                  <span className="bg-fm-lemon rounded-full px-3 py-1 text-sm font-bold">
                    {product.price.toFixed(3)} {t('currency')} / {t('units')[product.unit]}
                  </span>
                </div>
                <p className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                  <MapPin size={14} /> {product.origin}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default TestProducts;
