import { useAuth } from '../auth.jsx';

export default function ProfilPage() {
  const { user } = useAuth();

  return (
    <section>
      <div className="judul-halaman">
        <h1>Profil Pengguna</h1>
      </div>

      <div className="kartu kartu-pad">
        <dl className="detail-list">
          <div>
            <dt>ID Pengguna</dt>
            <dd className="mono">{user.id}</dd>
          </div>
          <div>
            <dt>Username</dt>
            <dd>{user.username}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>
              <span className={`badge role-${user.role}`}>{user.role}</span>
            </dd>
          </div>
          <div>
            <dt>Token Berlaku Sampai</dt>
            <dd>
              {user.berlakuSampai
                ? new Date(user.berlakuSampai).toLocaleString('id-ID')
                : '—'}
            </dd>
          </div>
          <div>
            <dt>Alamat</dt>
            <dd>
              {[user.alamat?.jalan, user.alamat?.kota]
                .filter(Boolean)
                .join(', ') || '—'}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
