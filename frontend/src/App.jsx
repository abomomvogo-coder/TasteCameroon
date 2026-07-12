import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Region from './pages/Region.jsx';
import RecipeDetail from './pages/RecipeDetail.jsx';
import Login from './pages/Login.jsx';

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function loadAuth() {
  try {
    const raw = localStorage_safe_get();
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Guard against environments without localStorage (kept in-memory as fallback)
let memoryAuth = null;
function localStorage_safe_get() {
  try { return window.localStorage.getItem('tastecameroon_auth'); } catch { return memoryAuth; }
}
function localStorage_safe_set(value) {
  try { window.localStorage.setItem('tastecameroon_auth', value); } catch { memoryAuth = value; }
}
function localStorage_safe_clear() {
  try { window.localStorage.removeItem('tastecameroon_auth'); } catch { memoryAuth = null; }
}

const REGIONS = [
  'Adamaoua', 'Centre', 'Est', 'Extrême-Nord', 'Littoral',
  'Nord', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Ouest'
];

export default function App() {
  const [auth, setAuth] = useState(loadAuth);
  const navigate = useNavigate();

  const signIn = (user, token) => {
    const value = JSON.stringify({ user, token });
    localStorage_safe_set(value);
    setAuth({ user, token });
  };

  const signOut = () => {
    localStorage_safe_clear();
    setAuth(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ auth, signIn, signOut }}>
      <header className="site-header">
        <Link to="/" className="logo">Taste<span>Cameroon</span></Link>
        <nav>
          {auth ? (
            <>
              <span style={{ marginRight: '1.5rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                {auth.user.name || auth.user.email}
              </span>
              <a onClick={signOut} style={{ cursor: 'pointer' }}>Déconnexion</a>
            </>
          ) : (
            <Link to="/login">Connexion</Link>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/region/:regionName" element={<Region />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="footer-logo">Taste<span>Cameroon</span></p>
            <p className="footer-tagline">
              Les saveurs du Cameroun, expliquées plat par plat. Une invitation
              à découvrir le patrimoine culinaire des dix régions.
            </p>
            <div className="footer-links">
              <h4>Régions</h4>
              <ul>
                {REGIONS.map(r => (
                  <li key={r}>
                    <Link to={`/region/${encodeURIComponent(r)}`}>{r}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/login">Connexion</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} TasteCameroon. Tous droits réservés.
        </div>
      </footer>
    </AuthContext.Provider>
  );
}
