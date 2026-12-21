export default function TentangPage() {
  return (
    <section>
      <div className="judul-halaman">
        <h1>Tentang Aplikasi</h1>
      </div>

      <div className="kartu kartu-pad">
        <dl className="detail-list">
          <div>
            <dt>Nama Mahasiswa</dt>
            <dd>Nada Salsabilah</dd>
          </div>
          <div>
            <dt>NPM</dt>
            <dd className="mono">2428240136</dd>
          </div>
          <div>
            <dt>Mata Kuliah</dt>
            <dd>Pengembangan Aplikasi Web II (PAW II)</dd>
          </div>
          <div>
            <dt>Topik Proyek</dt>
            <dd>RESTful API Liga Sepak Bola — Data Pemain</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
