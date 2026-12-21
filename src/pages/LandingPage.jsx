import { Link } from 'react-router';
import { useAuth } from '../auth.jsx';
import { useApi } from '../useApi.js';
import CharacterStream from '../components/CharacterStream.jsx';
import FormasiLapangan from '../components/FormasiLapangan.jsx';

function IkonBola({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="1.8"
      />
      <polygon points="12,7.2 15.8,10 14.3,14.5 9.7,14.5 8.2,10" fill="#18181b" />
      <path
        d="M12 7.2V2.5M15.8 10L21 8.5M14.3 14.5L17.8 19.6M9.7 14.5L6.2 19.6M8.2 10L3 8.5"
        stroke="#18181b"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export default function LandingPage() {
  const { user } = useAuth();
  const { data, loading } = useApi('/players');
  const players = Array.isArray(data) ? data : (data?.data ?? []);
  const jumlahKlub = new Set(players.map((p) => p.klub).filter(Boolean)).size;
  const jumlahKota = new Set(
    players.map((p) => p.alamat?.kota).filter(Boolean)
  ).size;

  return (
    <div className="landing-page">
      <div className="landing-stage">
        <header className="landing-nav">
          <span className="landing-npm">
            <IkonBola size={15} />
            <span>NPM: 2428240136</span>
          </span>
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
          <div className="landing-league-tag">
            <IkonBola size={15} />
            <span>PAW II · MUSIM 2026</span>
          </div>

          <h1 className="landing-title">Liga Sepak Bola</h1>
          <p className="landing-subtitle">
            Kelola skuad, nomor punggung, posisi pemain, dan statistik klub liga
            secara real-time.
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

          <div className="landing-stats" aria-label="Statistik liga singkat">
            <div className="landing-stat-pill">
              <b>{loading ? '…' : players.length}</b>
              <span>Pemain</span>
            </div>
            <div className="landing-stat-pill">
              <b>{loading ? '…' : jumlahKlub}</b>
              <span>Klub</span>
            </div>
            <div className="landing-stat-pill">
              <b>{loading ? '…' : jumlahKota}</b>
              <span>Kota Asal</span>
            </div>
          </div>
        </main>

        <CharacterStream />
      </div>

      <FormasiLapangan players={players} loading={loading} />

      <footer className="landing-footer">
        <span>PAW II — Liga Sepak Bola | NPM: 2428240136</span>
        {' · '}
        <Link to="/dashboard">Dashboard</Link>
        {' · '}
        <Link to="/players">Daftar Pemain</Link>
        {' · '}
        <Link to="/tentang">Tentang</Link>
      </footer>
    </div>
  );
}
