import { Link, useSearchParams } from 'react-router';
import { useApi } from '../useApi.js';
import { urutkanPemain } from '../utils/sortPlayers.js';
import ErrorBox from '../components/ErrorBox.jsx';
import JudulHalaman from '../components/JudulHalaman.jsx';
import TabelPemain from '../components/TabelPemain.jsx';

const POSISI_DAFTAR = ['kiper', 'bek', 'gelandang', 'penyerang'];

const SORT_RINGKAS = [
  { value: '-id', label: 'Terbaru' },
  { value: 'id', label: 'Terlama' },
];

export default function DashboardPage() {
  const [params, setParams] = useSearchParams();
  const sort = params.get('sort') || '-id';

  const { data, error, loading } = useApi('/players');
  const { data: daftarKlub } = useApi('/klub');
  const { data: daftarPosisi } = useApi('/posisi');
  const players = data ?? [];
  const jumlahKlub = Array.isArray(daftarKlub)
    ? daftarKlub.length
    : new Set(players.map((p) => p.klub)).size;
  const playersTerurut = urutkanPemain(players, sort);

  const posisiList =
    Array.isArray(daftarPosisi) && daftarPosisi.length > 0
      ? daftarPosisi.map((pos) => pos.nama.toLowerCase())
      : POSISI_DAFTAR;

  const perPosisi = posisiList.map((pos) => ({
    posisi: pos,
    jumlah: players.filter(
      (p) => (p.posisiId?.nama ?? p.posisi)?.toLowerCase() === pos
    ).length,
  }));

  return (
    <section>
      <div className="judul-halaman">
        <JudulHalaman judul="Dashboard Liga Sepak Bola" />
        <Link to="/players" className="btn-link">
          Lihat Daftar Pemain →
        </Link>
      </div>

      <p className="redup">
        Ringkasan data pemain yang diambil langsung dari REST API backend.
      </p>

      <ErrorBox error={error} />

      {loading && (
        <div className="kartu">
          <p className="kosong">Memuat…</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="stat-grid">
            <div className="kartu stat-card">
              <div className="stat-label">Total Pemain</div>
              <div className="stat-nilai">{players.length}</div>
            </div>
            <div className="kartu stat-card">
              <div className="stat-label">Total Klub</div>
              <div className="stat-nilai">{jumlahKlub}</div>
            </div>
            {perPosisi.map((item) => (
              <div key={item.posisi} className="kartu stat-card">
                <div className="stat-label">{item.posisi}</div>
                <div className="stat-nilai">{item.jumlah}</div>
              </div>
            ))}
          </div>

          <div className="judul-halaman">
            <h2 className="subjudul">Daftar Pemain</h2>
            <label className="field field-inline">
              <span>Urutkan</span>
              <select
                value={sort}
                onChange={(e) => setParams({ sort: e.target.value })}
              >
                {SORT_RINGKAS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <TabelPemain data={playersTerurut} loading={false} />
        </>
      )}
    </section>
  );
}
