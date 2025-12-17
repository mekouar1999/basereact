import React, { useState } from 'react';
import './Inscription.css';

const Inscription = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMessage('Les mots de passe ne correspondent pas.');
      return;
    }
    // Placeholder logique d'inscription
    setMessage(`Inscription simulée pour ${fullName}`);
  };

  return (
    <section className="signup">
      <div className="signup__card">
        <div className="signup__header">
          <div className="signup__badge">Créer un compte</div>
          <h1>Rejoindre la plateforme</h1>
          <p>Accédez à vos projets et collaborez en toute sérénité.</p>
        </div>

        <form className="signup__form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Nom complet</span>
            <input
              type="text"
              name="fullName"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex. Alex Dupont"
              required
            />
          </label>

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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <label className="field">
            <span>Confirmer le mot de passe</span>
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <button type="submit" className="btn btn--primary">
            Créer un compte
          </button>

          <div className="signup__footer">
            <span>Déjà inscrit ?</span>
            <a href="#login" className="link">
              Se connecter
            </a>
          </div>

          {message && <div className="signup__message">{message}</div>}
        </form>
      </div>
    </section>
  );
};

export default Inscription;
