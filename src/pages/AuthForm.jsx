import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../auth.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import IkonBola from '../components/IkonBola.jsx';
import PitchBackground from '../components/PitchBackground.jsx';

function validasiAuth(daftar, form) {
  const errors = {};
  const userBersih = form.username.trim();

  if (!userBersih) {
    errors.username = 'Username wajib diisi.';
  } else if (userBersih.length < 3) {
    errors.username = 'Username minimal 3 karakter.';
  } else if (/\s/.test(userBersih)) {
    errors.username = 'Username tidak boleh mengandung spasi.';
  }

  if (!form.password) {
    errors.password = 'Password wajib diisi.';
  } else if (daftar && form.password.length < 8) {
    errors.password = 'Password minimal 8 karakter.';
  }

  if (daftar) {
    if (!form.confirmPassword) {
      errors.confirmPassword = 'Konfirmasi password wajib diisi.';
    } else if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Konfirmasi password tidak sama dengan password.';
    }

    if (!form.alamat.kota.trim()) {
      errors['alamat.kota'] = 'Kota pada alamat wajib diisi.';
    } else if (form.alamat.kota.trim().length < 2) {
      errors['alamat.kota'] = 'Nama kota minimal 2 karakter.';
    }
  }

  return errors;
}

// Formulir bersama untuk halaman Masuk dan Daftar (metode GitBook Pertemuan 4 + Kuis 3)
export default function AuthForm({ mode }) {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // State formulir dengan objek bersarang (form.alamat.jalan & form.alamat.kota)
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    alamat: { jalan: '', kota: '' },
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const daftar = mode === 'register';
  const tujuan = location.state?.from || '/players';
  if (user) return <Navigate to={tujuan} replace />;

  const ubahField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const ubahAlamat = (key, value) => {
    setForm((prev) => ({
      ...prev,
      alamat: { ...prev.alamat, [key]: value },
    }));
    const errorKey = `alamat.${key}`;
    if (fieldErrors[errorKey]) {
      setFieldErrors((prev) => ({ ...prev, [errorKey]: undefined }));
    }
  };

  const kirim = async (e) => {
    e.preventDefault();
    setError(null);

    const errs = validasiAuth(daftar, form);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    try {
      if (daftar) {
        await register(form.username.trim(), form.password, {
          jalan: form.alamat.jalan.trim(),
          kota: form.alamat.kota.trim(),
        });
      } else {
        await login(form.username.trim(), form.password);
      }
      navigate(tujuan, { replace: true });
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <PitchBackground variant="auth" />
      <form className="kartu auth" onSubmit={kirim} noValidate>
        <div className="auth-header">
          <div>
            <Link to="/" className="auth-brand-link">
              <IkonBola size={16} />
              <span>Liga Sepak Bola</span>
            </Link>
            <h1>{daftar ? 'Daftar akun' : 'Masuk'}</h1>
          </div>
          <span className="identitas-npm">
            <IkonBola size={13} />
            <span>NPM: 2428240136</span>
          </span>
        </div>

        <ErrorBox error={error} />

        <label className="field">
          <span>Username</span>
          <input
            value={form.username}
            onChange={(e) => ubahField('username', e.target.value)}
            autoComplete="username"
            placeholder="minimal 3 karakter"
            autoFocus
          />
          {fieldErrors.username && (
            <small className="pesan-validasi">{fieldErrors.username}</small>
          )}
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(e) => ubahField('password', e.target.value)}
            autoComplete={daftar ? 'new-password' : 'current-password'}
            placeholder={daftar ? 'minimal 8 karakter' : 'masukkan password'}
          />
          {fieldErrors.password ? (
            <small className="pesan-validasi">{fieldErrors.password}</small>
          ) : (
            daftar && <small className="redup">Minimal 8 karakter</small>
          )}
        </label>

        {daftar && (
          <>
            <label className="field">
              <span>Konfirmasi Password</span>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => ubahField('confirmPassword', e.target.value)}
                autoComplete="new-password"
                placeholder="ulangi password"
              />
              {fieldErrors.confirmPassword && (
                <small className="pesan-validasi">
                  {fieldErrors.confirmPassword}
                </small>
              )}
            </label>

            <label className="field">
              <span>Alamat — Jalan</span>
              <input
                value={form.alamat.jalan}
                onChange={(e) => ubahAlamat('jalan', e.target.value)}
                placeholder="mis. Jl. Merdeka No. 10 (opsional)"
              />
            </label>

            <label className="field">
              <span>Alamat — Kota</span>
              <input
                value={form.alamat.kota}
                onChange={(e) => ubahAlamat('kota', e.target.value)}
                placeholder="mis. Palembang"
              />
              {fieldErrors['alamat.kota'] && (
                <small className="pesan-validasi">
                  {fieldErrors['alamat.kota']}
                </small>
              )}
            </label>
          </>
        )}

        <button className="btn utama lebar" disabled={busy}>
          {busy ? 'Memproses…' : daftar ? 'Daftar' : 'Masuk'}
        </button>

        <p className="redup tengah">
          {daftar ? (
            <>
              Sudah punya akun? <Link to="/login">Masuk</Link>
            </>
          ) : (
            <>
              Belum punya akun? <Link to="/register">Daftar</Link>
            </>
          )}
          {' · '}
          <Link to="/players">Lihat data tanpa masuk</Link>
        </p>
      </form>
    </div>
  );
}
