import { Link, useParams } from 'react-router';
import { useApi } from '../useApi.js';
import ErrorBox from '../components/ErrorBox.jsx';

export default function PlayerDetailPage() {
  const { id } = useParams();
  const { data: player, error, loading } = useApi(`/players/${id}`);

  return (
    <section>
      <div className="judul-halaman">
        <h1>Detail Pemain</h1>
        <Link to="/players" className="btn-link">
          ← Kembali ke Daftar Pemain
        </Link>
      </div>

      <ErrorBox error={error} />

      {loading && (
        <div className="kartu">
          <p className="kosong">Memuat…</p>
        </div>
      )}

      {!loading && !error && player && (
        <div className="kartu kartu-pad">
          <dl className="detail-list">
            <div>
              <dt>ID Pemain</dt>
              <dd className="mono">{player.id}</dd>
            </div>
            <div>
              <dt>Nama Lengkap</dt>
              <dd>{player.nama}</dd>
            </div>
            <div>
              <dt>Klub</dt>
              <dd>
                {player.klubId?.id || player.klubId?._id ? (
                  <Link
                    to={`/klub/${player.klubId.id || player.klubId._id}`}
                    className="link-pemain"
                  >
                    {player.klubId.kode} — {player.klubId.nama}
                  </Link>
                ) : (
                  player.klub
                )}
              </dd>
            </div>
            {player.klubId?.stadion && (
              <div>
                <dt>Stadion Klub</dt>
                <dd>{player.klubId.stadion}</dd>
              </div>
            )}
            <div>
              <dt>Posisi</dt>
              <dd>
                <span
                  className={`badge pos-${(player.posisiId?.nama ?? player.posisi)?.toLowerCase()}`}
                >
                  {player.posisiId?.kode
                    ? `${player.posisiId.kode} — ${player.posisiId.nama}`
                    : player.posisi}
                </span>
              </dd>
            </div>
            <div>
              <dt>Nomor Punggung</dt>
              <dd className="mono">{player.nomorPunggung ?? '—'}</dd>
            </div>
            <div>
              <dt>Kewarganegaraan</dt>
              <dd>{player.kewarganegaraan || '—'}</dd>
            </div>
            <div>
              <dt>Alamat</dt>
              <dd>
                {[player.alamat?.jalan, player.alamat?.kota]
                  .filter(Boolean)
                  .join(', ') || '—'}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  );
}
