import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getRecipe, addFavorite } from '../api.js';
import { useAuth } from '../App.jsx';

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const { auth } = useAuth();

  useEffect(() => {
    setLoading(true);
    getRecipe(id).then(setRecipe).finally(() => setLoading(false));
  }, [id]);

  const handleFavorite = async () => {
    if (!auth) return;
    await addFavorite(auth.user.id, recipe.id, auth.token);
    setIsFavorite(true);
  };

  if (loading) return <div className="empty-state">Chargement...</div>;
  if (!recipe || recipe.error) return <div className="empty-state">Recette introuvable.</div>;

  return (
    <div className="recipe-detail">
      <div className="region-tag">{recipe.region_name}</div>
      <h1>{recipe.name}</h1>
      <img
        src={recipe.image_url}
        alt={recipe.name}
        className="detail-image"
        onError={(e) => { e.target.style.display = 'none'; }}
      />

      {recipe.cultural_note && (
        <div className="cultural-note">{recipe.cultural_note}</div>
      )}

      <div className="columns">
        <div>
          <h2>Ingrédients</h2>
          <ul>
            {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
          </ul>
        </div>
        <div>
          <h2>Préparation</h2>
          <p className="preparation">{recipe.preparation}</p>
          <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginTop: '1rem' }}>
            Temps de cuisson : {recipe.cook_time_minutes} min
          </p>
        </div>
      </div>

      {auth ? (
        <button className={`fav-btn ${isFavorite ? 'active' : ''}`} onClick={handleFavorite}>
          {isFavorite ? '★ Dans mes favoris' : '☆ Ajouter aux favoris'}
        </button>
      ) : (
        <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Connecte-toi pour ajouter ce plat à tes favoris.
        </p>
      )}
    </div>
  );
}