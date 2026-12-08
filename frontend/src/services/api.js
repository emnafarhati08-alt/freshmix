// Toutes les demandes au back-end passent par ce fichier.
// Grâce au proxy Vite, on écrit simplement "/api/..." (sans http://localhost:5000).

const API_URL = '/api';

// Fonction générique : envoie une requête et renvoie le JSON reçu.
// options (facultatif) :
//   - method : 'GET' (par défaut) ou 'POST'...
//   - body   : un objet JavaScript, envoyé en JSON
// Si l'utilisateur est connecté, son jeton est ajouté automatiquement.
async function request(path, options = {}) {
  const headers = {};
  if (options.body) headers['Content-Type'] = 'application/json';

  const token = localStorage.getItem('token');
  if (token) headers.Authorization = 'Bearer ' + token;

  const response = await fetch(API_URL + path, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    // On garde le "code" envoyé par le serveur (ex. 'EMAIL_TAKEN') pour le traduire dans la page
    const error = new Error(data?.message || `Erreur ${response.status} sur ${path}`);
    error.code = data?.code;
    error.status = response.status;
    throw error;
  }
  return data;
}

// Liste des produits
export function getProducts() {
  return request('/products');
}

// Liste des ingrédients (pour "Créer ma salade" et "Créer mon jus")
export function getIngredients() {
  return request('/ingredients');
}

// Recettes suggérées : type = 'juice' ou 'salad'
export function getRecipes(type) {
  return request('/recipes?type=' + type);
}

// Catégories et producteurs (page Boutique)
export function getCategories() {
  return request('/products/categories');
}

export function getProducers() {
  return request('/products/producers');
}

// ===== Authentification =====
// Créer un compte : { first_name, last_name, email, password, phone, preferred_language }
export function registerUser(data) {
  return request('/auth/register', { method: 'POST', body: data });
}

// Se connecter : { email, password } → { token, user }
export function loginUser(email, password) {
  return request('/auth/login', { method: 'POST', body: { email, password } });
}

// L'utilisateur connecté (grâce au jeton)
export function getMe() {
  return request('/auth/me');
}
