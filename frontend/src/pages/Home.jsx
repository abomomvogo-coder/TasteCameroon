import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRegions, getRecipes } from '../api.js';

export default function Home() {
  const [regions, setRegions] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getRegions(), getRecipes()])
      .then(([r, rec]) => { setRegions(r); setRecipes(rec); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    const results = await getRecipes(query ? { search: query } : {});
    setRecipes(results);
    setLoading(false);
  };

  const heroImage = recipes[0]?.image_url;

  return (
    <>
      <section className="hero" style={heroImage ? { backgroundImage: `linear-gradient(180deg, rgba(20,16,8,0.35), rgba(20,16,8,0.85)), url(${heroImage})` } : undefined}>
        <div className="hero-content">
          <p className="eyebrow">10 régions · 1 patrimoine culinaire</p>
          <h1>Les saveurs du Cameroun, expliquées plat par plat.</h1>
          <p className="hero-sub">
            Okok, Ndolé, Achu, Eru — découvre l'origine régionale, les ingrédients
            et la préparation de chaque plat, pensé pour la diaspora et les curieux
            de la cuisine camerounaise.
          </p>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Chercher un plat ou un ingrédient..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button type="submit">Chercher</button>
          </form>
        </div>
      </section>

      <nav className="region-pills">
        {regions.map(r => (
          <Link key={r.id} to={`/region/${encodeURIComponent(r.name)}`} className="region-pill">
            {r.name}
          </Link>
        ))}
      </nav>

      <section className="section-intro">
        <p className="eyebrow">Explorer</p>
        <h2>Plats à découvrir</h2>
      </section>

      {loading ? (
        <div className="empty-state">Chargement des recettes...</div>
      ) : recipes.length === 0 ? (
        <div className="empty-state">Aucune recette trouvée. Essaie un autre terme.</div>
      ) : (
        <div className="recipe-grid">
          {recipes.map(recipe => (
            <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="recipe-card">
              <div className="thumb">
                <img
                  src={recipe.image_url}
                  alt={recipe.name}
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
                <span className="thumb-fallback">{recipe.name[0]}</span>
              </div>
              <div className="body">
                <div className="region-tag">{recipe.region_name}</div>
                <h3>{recipe.name}</h3>
                <div className="meta">{recipe.cook_time_minutes} min · {recipe.category}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}