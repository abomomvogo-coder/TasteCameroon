import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipesByRegion } from '../api.js';

export default function Region() {
  const { regionName } = useParams();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getRecipesByRegion(regionName).then(setRecipes).finally(() => setLoading(false));
  }, [regionName]);

  return (
    <>
      <section className="region-hero">
        <p className="eyebrow">Région</p>
        <h1>{regionName}</h1>
        <p>Les plats emblématiques de cette région du Cameroun.</p>
      </section>

      {loading ? (
        <div className="empty-state">Chargement...</div>
      ) : recipes.length === 0 ? (
        <div className="empty-state">Aucun plat enregistré pour cette région pour l'instant.</div>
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
