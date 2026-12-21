import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../auth.jsx';
import IkonBola from './IkonBola.jsx';
import PitchBackground from './PitchBackground.jsx';

const MENU = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/players', label: 'Pemain' },
  { to: '/klub', label: 'Klub' },
  { to: '/posisi', label: 'Posisi' },
  { to: '/profil', label: 'Profil' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="app">
      <PitchBackground variant="app" />

      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-kiri">
            <Link to="/" className="brand">
              <IkonBola size={20} />
              <span>Liga Sepak Bola</span>
            </Link>
            <nav className="menu" aria-label="Navigasi utama">
              {MENU.map((m) => (
                <NavLink key={m.to} to={m.to} end={m.end}>
                  {m.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="akun">
            <span className="identitas-npm">
              <IkonBola size={14} />
              <span>NPM: 2428240136</span>
            </span>
            {user ? (
              <>
                <span
                  className="nama-user"
                  title={
                    user.berlakuSampai
                      ? `Token berlaku sampai: ${new Date(
                          user.berlakuSampai
                        ).toLocaleString('id-ID')}`
                      : undefined
                  }
                >
                  {user.username}{' '}
                  <span className={`badge role-${user.role}`}>{user.role}</span>
                </span>
                <button
                  type="button"
                  className="btn tipis"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link className="btn tipis" to="/login">
                  Masuk
                </Link>
                <Link className="btn utama tipis" to="/register">
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="konten">
        <Outlet />
      </main>

      <footer className="footer-aplikasi">
        <span>PAW II — Liga Sepak Bola | NPM: 2428240136</span>
        {' · '}
        <Link to="/" className="footer-link">
          Beranda
        </Link>
        {' · '}
        <Link to="/tentang" className="footer-link">
          Tentang
        </Link>
      </footer>
    </div>
  );
}
