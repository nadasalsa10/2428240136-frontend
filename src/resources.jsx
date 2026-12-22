import { Link } from 'react-router';

// Konfigurasi halaman CRUD collection terpisah (Klub & Posisi) — pola GitBook Pertemuan 6.
export const resources = [
  {
    path: '/klub',
    title: 'Daftar Klub',
    single: 'Klub',
    endpoint: '/klub',
    writeRoles: ['admin'],
    fields: [
      {
        name: 'kode',
        label: 'Kode Klub',
        required: true,
        placeholder: 'mis. SFC',
      },
      {
        name: 'nama',
        label: 'Nama Klub',
        required: true,
        placeholder: 'mis. Sriwijaya United',
      },
      {
        name: 'kota',
        label: 'Kota Markas',
        placeholder: 'mis. Palembang',
      },
      {
        name: 'stadion',
        label: 'Stadion',
        placeholder: 'mis. Gelora Sriwijaya Jakabaring',
      },
    ],
    validate(v) {
      const errors = {};
      const kode = (v.kode || '').trim();
      const nama = (v.nama || '').trim();
      if (!kode) errors.kode = 'Kode klub wajib diisi.';
      else if (kode.length < 2 || kode.length > 10)
        errors.kode = 'Kode klub harus 2–10 karakter.';

      if (!nama) errors.nama = 'Nama klub wajib diisi.';
      else if (nama.length < 2) errors.nama = 'Nama klub minimal 2 karakter.';
      return errors;
    },
    columns: [
      { label: 'Kode', render: (r) => <b className="mono">{r.kode}</b> },
      {
        label: 'Nama Klub',
        render: (r) => (
          <Link to={`/klub/${r.id || r._id}`} className="link-pemain">
            <b>{r.nama}</b>
          </Link>
        ),
      },
      { label: 'Kota', render: (r) => r.kota || '—' },
      { label: 'Stadion', render: (r) => r.stadion || '—' },
      {
        label: 'Pemain',
        render: (r) => (
          <Link
            to={`/players?klub=${r.id || r._id}`}
            className="badge"
            title={`Lihat semua pemain ${r.nama}`}
          >
            {r.jumlahPemain ?? 0} pemain
          </Link>
        ),
      },
    ],
  },
  {
    path: '/posisi',
    title: 'Daftar Posisi',
    single: 'Posisi',
    endpoint: '/posisi',
    writeRoles: ['admin'],
    fields: [
      {
        name: 'kode',
        label: 'Kode Posisi',
        required: true,
        placeholder: 'mis. GK',
      },
      {
        name: 'nama',
        label: 'Nama Posisi',
        required: true,
        placeholder: 'mis. kiper',
      },
      {
        name: 'deskripsi',
        label: 'Deskripsi',
        placeholder: 'mis. Penjaga gawang utama tim',
      },
    ],
    validate(v) {
      const errors = {};
      const kode = (v.kode || '').trim();
      const nama = (v.nama || '').trim();
      if (!kode) errors.kode = 'Kode posisi wajib diisi.';
      else if (kode.length < 2 || kode.length > 10)
        errors.kode = 'Kode posisi harus 2–10 karakter.';

      if (!nama) errors.nama = 'Nama posisi wajib diisi.';
      else if (nama.length < 2) errors.nama = 'Nama posisi minimal 2 karakter.';
      return errors;
    },
    columns: [
      { label: 'Kode', render: (r) => <b className="mono">{r.kode}</b> },
      {
        label: 'Nama Posisi',
        render: (r) => (
          <span className={`badge pos-${r.nama?.toLowerCase()}`}>{r.nama}</span>
        ),
      },
      { label: 'Deskripsi', render: (r) => r.deskripsi || '—' },
    ],
  },
];
