import { Link } from 'react-router';

export default function TabelPemain({
  data,
  loading,
  startIndex = 0,
  bolehTulis = false,
  bolehHapus = false,
  onEdit,
  onDelete,
}) {
  return (
    <div className="kartu tabel-wrap">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Klub</th>
            <th>Posisi</th>
            <th>No. Punggung</th>
            <th>Kewarganegaraan</th>
            <th>Alamat</th>
            {bolehTulis && <th className="kanan">Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((p, i) => (
            <tr key={p.id}>
              <td className="mono">{startIndex + i + 1}</td>
              <td>
                <Link to={`/players/${p.id}`} className="link-pemain">
                  <b>{p.nama}</b>
                </Link>
              </td>
              <td
                title={
                  p.klubId?.stadion
                    ? `${p.klubId.kode} — ${p.klubId.stadion}`
                    : undefined
                }
              >
                {p.klubId?.id || p.klubId?._id ? (
                  <Link
                    to={`/klub/${p.klubId.id || p.klubId._id}`}
                    className="link-pemain"
                  >
                    {p.klubId.nama}
                  </Link>
                ) : (
                  p.klub
                )}
              </td>
              <td>
                <span
                  className={`badge pos-${(p.posisiId?.nama ?? p.posisi)?.toLowerCase()}`}
                  title={
                    p.posisiId?.deskripsi
                      ? `${p.posisiId.kode} — ${p.posisiId.deskripsi}`
                      : undefined
                  }
                >
                  {p.posisiId?.nama ?? p.posisi}
                </span>
              </td>
              <td className="mono">{p.nomorPunggung ?? '—'}</td>
              <td>{p.kewarganegaraan || '—'}</td>
              <td>
                {p.alamat?.jalan || p.alamat?.kota ? (
                  <>
                    {p.alamat?.jalan}
                    {p.alamat?.jalan && p.alamat?.kota ? ', ' : ''}
                    {p.alamat?.kota && <strong>{p.alamat.kota}</strong>}
                  </>
                ) : (
                  '—'
                )}
              </td>
              {bolehTulis && (
                <td className="kanan nowrap">
                  <button
                    type="button"
                    className="btn tipis kecil"
                    onClick={() => onEdit?.(p)}
                  >
                    Ubah
                  </button>
                  {bolehHapus && (
                    <>
                      {' '}
                      <button
                        type="button"
                        className="btn bahaya kecil"
                        onClick={() => onDelete?.(p)}
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {loading && <p className="kosong">Memuat…</p>}
      {!loading && data.length === 0 && (
        <p className="kosong">Tidak ada pemain yang cocok.</p>
      )}
    </div>
  );
}
