import { useState } from 'react';
import { Link } from 'react-router';

const BARIS_FORMASI = [
  { key: 'penyerang', label: 'Penyerang', maks: 3, warna: '#E5467F' },
  { key: 'gelandang', label: 'Gelandang', maks: 3, warna: '#F4D72A' },
  { key: 'bek', label: 'Bek', maks: 4, warna: '#0B9A86' },
  { key: 'kiper', label: 'Kiper', maks: 1, warna: '#EE602B' },
];

export default function FormasiLapangan({ players = [], loading = false }) {
  const [selectedId, setSelectedId] = useState(null);

  const skuadPerBaris = BARIS_FORMASI.map((baris) => ({
    ...baris,
    pemain: players
      .filter((p) => p.posisi?.toLowerCase() === baris.key)
      .slice(0, baris.maks),
  }));

  const semuaDiLapangan = skuadPerBaris.flatMap((b) => b.pemain);
  const pemainAktif =
    semuaDiLapangan.find((p) => p.id === selectedId) ||
    semuaDiLapangan[0] ||
    players[0] ||
    null;

  return (
    <section className="pitch-section" aria-labelledby="judul-formasi">
      <div className="pitch-section-inner">
        <div className="pitch-section-head">
          <div>
            <span className="pitch-eyebrow">FORMASI SKUAD LIVE</span>
            <h2 id="judul-formasi" className="pitch-heading">
              Susunan Pemain di Lapangan
            </h2>
            <p className="pitch-desc">
              Klik jersey pemain di lapangan untuk melihat profil singkatnya
              langsung dari REST API MongoDB Atlas.
            </p>
          </div>
          <Link to="/players" className="pitch-all-link">
            Lihat semua pemain →
          </Link>
        </div>

        {loading ? (
          <div className="pitch-loading">Memuat susunan pemain dari API…</div>
        ) : (
          <div className="pitch-grid">
            {/* Lapangan Taktik Sepak Bola */}
            <div className="tactical-pitch" role="region" aria-label="Lapangan taktik sepak bola">
              <div className="pitch-markings" aria-hidden="true">
                <div className="pitch-box-top" />
                <div className="pitch-midline" />
                <div className="pitch-center-circle" />
                <div className="pitch-box-bottom" />
              </div>

              <div className="pitch-rows">
                {skuadPerBaris.map((baris) => (
                  <div key={baris.key} className="pitch-row">
                    <span className="pitch-row-label">{baris.label}</span>
                    <div className="pitch-row-players">
                      {baris.pemain.length === 0 ? (
                        <span className="pitch-empty-slot">Belum ada {baris.label.toLowerCase()}</span>
                      ) : (
                        baris.pemain.map((p) => {
                          const aktif = pemainAktif?.id === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              className={`jersey-pin${aktif ? ' aktif' : ''}`}
                              onClick={() => setSelectedId(p.id)}
                              title={`${p.nama} — ${p.klub}`}
                            >
                              <span
                                className="jersey-badge"
                                style={{ '--jersey-color': baris.warna }}
                              >
                                <svg
                                  viewBox="0 0 64 60"
                                  className="jersey-icon"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M19 4 L4 18 L13 28 L19 23 L19 56 L45 56 L45 23 L51 28 L60 18 L45 4 C40 11 24 11 19 4 Z"
                                    fill="var(--jersey-color)"
                                    stroke="#141416"
                                    strokeWidth="2.5"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                <span className="jersey-number">
                                  {p.nomorPunggung ?? '?'}
                                </span>
                              </span>
                              <span className="jersey-name">
                                {p.nama.split(' ')[0]}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Kartu Profil Pemain Terpilih */}
            <aside className="spotlight-card">
              {pemainAktif ? (
                <>
                  <div className="spotlight-top">
                    <span className="spotlight-pos">{pemainAktif.posisi}</span>
                    <span className="spotlight-num">
                      #{pemainAktif.nomorPunggung ?? '—'}
                    </span>
                  </div>

                  <h3 className="spotlight-name">{pemainAktif.nama}</h3>
                  <p className="spotlight-club">{pemainAktif.klub}</p>

                  <dl className="spotlight-meta">
                    <div>
                      <dt>Kewarganegaraan</dt>
                      <dd>{pemainAktif.kewarganegaraan || 'Indonesia'}</dd>
                    </div>
                    <div>
                      <dt>Asal Kota</dt>
                      <dd>{pemainAktif.alamat?.kota || '—'}</dd>
                    </div>
                    <div>
                      <dt>Alamat</dt>
                      <dd>
                        {[pemainAktif.alamat?.jalan, pemainAktif.alamat?.kota]
                          .filter(Boolean)
                          .join(', ') || '—'}
                      </dd>
                    </div>
                  </dl>

                  <div className="spotlight-actions">
                    <Link
                      to={`/players/${pemainAktif.id}`}
                      className="landing-cta spotlight-btn"
                    >
                      <span>DETAIL PEMAIN</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      to={`/players?posisi=${encodeURIComponent(pemainAktif.posisi)}`}
                      className="spotlight-filter-link"
                    >
                      Filter semua {pemainAktif.posisi}
                    </Link>
                  </div>
                </>
              ) : (
                <p className="pitch-desc">
                  Belum ada data pemain tersedia dari API.
                </p>
              )}

              <div className="position-pills">
                {BARIS_FORMASI.map((b) => (
                  <Link
                    key={b.key}
                    to={`/players?posisi=${b.key}`}
                    className="position-pill"
                  >
                    <span
                      className="position-dot"
                      style={{ backgroundColor: b.warna }}
                    />
                    {b.label}
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
