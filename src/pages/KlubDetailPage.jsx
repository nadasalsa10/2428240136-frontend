import { Link, useParams } from 'react-router';
import { useApi } from '../useApi.js';
import ErrorBox from '../components/ErrorBox.jsx';
import JudulHalaman from '../components/JudulHalaman.jsx';
import TabelPemain from '../components/TabelPemain.jsx';

export default function KlubDetailPage() {
  const { id } = useParams();
  const { data: klub, error, loading } = useApi(`/klub/${id}`);
  const players = klub?.players ?? [];

  return (
    <section>
      <div className="judul-halaman">
        <JudulHalaman
          judul={klub ? klub.nama : 'Detail Klub'}
          jumlah={!loading && !error && klub ? players.length : undefined}
        />
        <div className="judul-aksi">
          <Link to="/klub" className="btn-link">
            ← Kembali ke Daftar Klub
          </Link>
          {klub && (
            <Link to={`/players?klub=${klub.id}`} className="btn utama">
              Kelola Pemain Klub →
            </Link>
          )}
        </div>
      </div>

      <ErrorBox error={error} />

      {loading && (
        <div className="kartu">
          <p className="kosong">Memuat…</p>
        </div>
      )}

      {!loading && !error && klub && (
        <>
          <div className="kartu kartu-pad" style={{ marginBottom: '1.5rem' }}>
            <dl className="detail-list">
              <div>
                <dt>Kode Klub</dt>
                <dd className="mono">{klub.kode}</dd>
              </div>
              <div>
                <dt>Nama Klub</dt>
                <dd>{klub.nama}</dd>
              </div>
              <div>
                <dt>Kota Markas</dt>
                <dd>{klub.kota || '—'}</dd>
              </div>
              <div>
                <dt>Stadion</dt>
                <dd>{klub.stadion || '—'}</dd>
              </div>
              <div>
                <dt>Total Pemain Terhubung</dt>
                <dd>{players.length} pemain</dd>
              </div>
            </dl>
          </div>

          <div className="judul-halaman">
            <h2 className="subjudul">Daftar Pemain {klub.nama}</h2>
          </div>

          <TabelPemain data={players} loading={false} />
        </>
      )}
    </section>
  );
}
