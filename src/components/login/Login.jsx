import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder logique de connexion
    setMessage(`Connexion simulée pour ${email}`);
  };

  return (
    <section className="login">
      <div className="login__card">
        <div className="login__header">
          <div className="login__badge">Accès sécurisé</div>
          <h1>Connexion</h1>
          <p>Retrouvez vos données et continuez là où vous vous êtes arrêté.</p>
        </div>

        <form className="login__form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@example.com"
              required
            />
          </label>

          <label className="field">
            <span>Mot de passe</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <div className="login__options">
            <label className="checkbox">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Se souvenir de moi</span>
            </label>
            <a href="#reset" className="link">
              Mot de passe oublié ?
            </a>
          </div>

          <button type="submit" className="btn btn--primary">
            Se connecter
          </button>

          <div className="login__footer">
            <span>Pas de compte ?</span>
            <a href="#signup" className="link">
              Créer un compte
            </a>
          </div>

          {message && <div className="login__message">{message}</div>}
        </form>
      </div>
    </section>
  );
};

export default Login;
