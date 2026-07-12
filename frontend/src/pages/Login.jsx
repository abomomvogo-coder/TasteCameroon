import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api.js';
import { useAuth } from '../App.jsx';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = mode === 'login'
      ? await login(email, password)
      : await register(email, password, name);

    if (result.error) {
      setError(result.error);
      return;
    }
    signIn(result.user, result.token);
    navigate('/');
  };

  return (
    <div className="auth-page">
      <p className="eyebrow">{mode === 'login' ? 'Connexion' : 'Inscription'}</p>
      <h1>{mode === 'login' ? 'Content de te revoir' : 'Rejoins TasteCameroon'}</h1>

      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} />
        )}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <div className="error">{error}</div>}
        <button type="submit">{mode === 'login' ? 'Se connecter' : "S'inscrire"}</button>
      </form>

      <div className="switch">
        {mode === 'login' ? (
          <>Pas encore de compte ? <a onClick={() => setMode('register')} style={{ cursor: 'pointer', color: 'var(--accent-gold)' }}>S'inscrire</a></>
        ) : (
          <>Déjà un compte ? <a onClick={() => setMode('login')} style={{ cursor: 'pointer', color: 'var(--accent-gold)' }}>Se connecter</a></>
        )}
      </div>
    </div>
  );
}
