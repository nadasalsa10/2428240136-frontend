import { Link } from 'react-router';
import { useAuth } from '../auth.jsx';
import CharacterStream from '../components/CharacterStream.jsx';

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <span className="landing-npm">NPM: 2428240136</span>
        <nav className="landing-links" aria-label="Navigasi landing page">
          <Link to="/players">Pemain</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profil">Profil</Link>
          {user ? (
            <Link to="/profil" className="landing-user-chip">
              {user.username} ({user.role})
            </Link>
          ) : (
            <Link to="/login" className="landing-login-link">
              Masuk
            </Link>
          )}
        </nav>
      </header>

      <main className="landing-hero">
        <h1 className="landing-title">Liga Sepak Bola</h1>
        <p className="landing-subtitle">
          Platform modern untuk mengelola data pemain, klub, dan statistik liga.
        </p>

        <div className="landing-actions">
          <Link to="/players" className="landing-cta">
            <span>JELAJAHI PEMAIN</span>
            <span aria-hidden="true">→</span>
          </Link>
          {!user && (
            <Link to="/register" className="landing-secondary">
              Daftar akun
            </Link>
          )}
        </div>
      </main>

      <CharacterStream />
    </div>
  );
}
