const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export async function getRegions() {
  const res = await fetch(`${API_BASE}/regions/`);
  return res.json();
}

export async function getRecipes(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/recipes/${qs ? '?' + qs : ''}`);
  return res.json();
}

export async function getRecipe(id) {
  const res = await fetch(`${API_BASE}/recipes/${id}`);
  return res.json();
}

export async function getRecipesByRegion(regionName) {
  const res = await fetch(`${API_BASE}/recipes/region/${encodeURIComponent(regionName)}`);
  return res.json();
}

export async function register(email, password, name) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function addFavorite(userId, recipeId, token) {
  const res = await fetch(`${API_BASE}/users/${userId}/favorites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ recipe_id: recipeId }),
  });
  return res.json();
}

export async function getFavorites(userId, token) {
  const res = await fetch(`${API_BASE}/users/${userId}/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
