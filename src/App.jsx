import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import WajibLogin from './components/WajibLogin.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import KlubDetailPage from './pages/KlubDetailPage.jsx';
import LandingPage from './pages/LandingPage.jsx';
import Login from './pages/Login.jsx';
import PlayerDetailPage from './pages/PlayerDetailPage.jsx';
import PlayersPage from './pages/PlayersPage.jsx';
import ProfilPage from './pages/ProfilPage.jsx';
import Register from './pages/Register.jsx';
import ResourcePage from './pages/ResourcePage.jsx';
import TentangPage from './pages/TentangPage.jsx';
import { resources } from './resources.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/players/:id" element={<PlayerDetailPage />} />
        <Route path="/klub/:id" element={<KlubDetailPage />} />
        {resources.map((r) => (
          <Route
            key={r.path}
            path={r.path}
            element={<ResourcePage key={r.path} config={r} />}
          />
        ))}
        <Route
          path="/profil"
          element={
            <WajibLogin>
              <ProfilPage />
            </WajibLogin>
          }
        />
        <Route path="/tentang" element={<TentangPage />} />
        <Route
          path="*"
          element={<p className="kosong">Halaman tidak ditemukan.</p>}
        />
      </Route>
    </Routes>
  );
}
