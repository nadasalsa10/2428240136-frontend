import { Navigate, Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import WajibLogin from './components/WajibLogin.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import Login from './pages/Login.jsx';
import PlayerDetailPage from './pages/PlayerDetailPage.jsx';
import PlayersPage from './pages/PlayersPage.jsx';
import ProfilPage from './pages/ProfilPage.jsx';
import Register from './pages/Register.jsx';
import TentangPage from './pages/TentangPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/players" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/players/:id" element={<PlayerDetailPage />} />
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
