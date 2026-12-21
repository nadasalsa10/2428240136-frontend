import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { api, qs } from '../api.js';
import { useAuth } from '../auth.jsx';
import { useApi } from '../useApi.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import FormDialog from '../components/FormDialog.jsx';
import JudulHalaman from '../components/JudulHalaman.jsx';
import Pagination from '../components/Pagination.jsx';
import TabelPemain from '../components/TabelPemain.jsx';

const POSISI_OPSI = [
  { value: '', label: 'Semua posisi' },
  { value: 'kiper', label: 'Kiper' },
  { value: 'bek', label: 'Bek' },
  { value: 'gelandang', label: 'Gelandang' },
  { value: 'penyerang', label: 'Penyerang' },
];

const SORT_OPSI = [
  { value: '-id', label: 'Terbaru (ID turun)' },
  { value: 'id', label: 'Terlama (ID naik)' },
  { value: 'nama', label: 'Nama A–Z' },
  { value: '-nama', label: 'Nama Z–A' },
  { value: 'nomorPunggung', label: 'No. Punggung naik' },
  { value: '-nomorPunggung', label: 'No. Punggung turun' },
];

const LIMIT_OPSI = ['2', '5', '10', '25'];

const FIELDS = [
  {
    name: 'nama',
    label: 'Nama Pemain',
    required: true,
    placeholder: 'mis. Fajar Ramadhan',
  },
  {
    name: 'klub',
    label: 'Klub',
    required: true,
    placeholder: 'mis. Garuda FC',
  },
  {
    name: 'posisi',
    label: 'Posisi',
    type: 'select',
    required: true,
    options: POSISI_OPSI.filter((p) => p.value !== ''),
  },
  {
    name: 'nomorPunggung',
    label: 'Nomor Punggung',
    type: 'number',
    required: true,
    min: 1,
    max: 99,
    inputMode: 'numeric',
    placeholder: '1–99',
  },
  {
    name: 'kewarganegaraan',
    label: 'Kewarganegaraan',
    placeholder: 'mis. Indonesia',
  },
  {
    name: 'alamat.jalan',
    label: 'Alamat — Jalan',
    placeholder: 'mis. Jl. Sudirman No. 12',
  },
  {
    name: 'alamat.kota',
    label: 'Alamat — Kota',
    required: true,
    placeholder: 'mis. Palembang',
  },
];

// Data dari backend -> state formulir dengan objek bersarang (alamat.jalan & alamat.kota)
function keForm(p) {
  return {
    nama: p?.nama ?? '',
    klub: p?.klub ?? '',
    posisi: p?.posisi ?? '',
    nomorPunggung:
      p?.nomorPunggung !== undefined ? String(p.nomorPunggung) : '',
    kewarganegaraan: p?.kewarganegaraan ?? '',
    alamat: {
      jalan: p?.alamat?.jalan ?? '',
      kota: p?.alamat?.kota ?? '',
    },
  };
}

// State formulir bersarang -> body request JSON
function keBody(v) {
  return {
    nama: v.nama.trim(),
    klub: v.klub.trim(),
    posisi: v.posisi,
    nomorPunggung: Number(v.nomorPunggung),
    kewarganegaraan: v.kewarganegaraan.trim(),
    alamat: {
      jalan: v.alamat.jalan.trim(),
      kota: v.alamat.kota.trim(),
    },
  };
}

// Validasi sisi klien termasuk properti bersarang alamat.kota
function validasiPemain(v) {
  const errors = {};
  if (!v.nama.trim()) {
    errors.nama = 'Nama pemain wajib diisi.';
  } else if (v.nama.trim().length < 2) {
    errors.nama = 'Nama pemain minimal 2 karakter.';
  }

  if (!v.klub.trim()) {
    errors.klub = 'Nama klub wajib diisi.';
  }

  if (!v.posisi) {
    errors.posisi = 'Posisi pemain wajib dipilih.';
  }

  const nomor = Number(v.nomorPunggung);
  if (
    v.nomorPunggung === '' ||
    Number.isNaN(nomor) ||
    !Number.isInteger(nomor)
  ) {
    errors.nomorPunggung = 'Nomor punggung harus berupa bilangan bulat.';
  } else if (nomor < 1 || nomor > 99) {
    errors.nomorPunggung = 'Nomor punggung harus antara 1 sampai 99.';
  }

  if (!v.alamat.kota.trim()) {
    errors['alamat.kota'] = 'Kota pada alamat wajib diisi.';
  } else if (v.alamat.kota.trim().length < 2) {
    errors['alamat.kota'] = 'Nama kota minimal 2 karakter.';
  }

  return errors;
}

export default function PlayersPage() {
  const { punyaRole } = useAuth();
  const [params, setParams] = useSearchParams();
  const [form, setForm] = useState(null); // null | {} | { item }
  const [confirmHapus, setConfirmHapus] = useState(null);
  const [menghapus, setMenghapus] = useState(false);
  const [aksiError, setAksiError] = useState(null);
  const [suksesPesan, setSuksesPesan] = useState('');

  // Status filter disimpan di URL agar bisa dibagikan / di-refresh (GitBook Pertemuan 3)
  const q = {
    page: params.get('page') || '1',
    limit: params.get('limit') || '10',
    sort: params.get('sort') || '-id',
    posisi: params.get('posisi') || '',
    klub: params.get('klub') || '',
    kota: params.get('kota') || '',
  };

  const [klubInput, setKlubInput] = useState(q.klub);
  const [kotaInput, setKotaInput] = useState(q.kota);

  // Sinkronkan input teks bila URL berubah (tombol Back/Forward atau Reset)
  useEffect(() => {
    setKlubInput(q.klub);
  }, [q.klub]);

  useEffect(() => {
    setKotaInput(q.kota);
  }, [q.kota]);

  // Terapkan filter Klub & Kota otomatis saat pengguna mengetik (debounce 300ms)
  useEffect(() => {
    const klubBersih = klubInput.trim();
    const kotaBersih = kotaInput.trim();
    if (klubBersih === q.klub && kotaBersih === q.kota) return undefined;

    const timer = setTimeout(() => {
      const baru = {
        ...q,
        klub: klubBersih,
        kota: kotaBersih,
        page: '1',
      };
      setParams(
        Object.fromEntries(Object.entries(baru).filter(([, v]) => v !== '')),
        { replace: true }
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [klubInput, kotaInput]); // eslint-disable-line react-hooks/exhaustive-deps

  // Hilangkan pesan sukses otomatis setelah 3 detik (Latihan Pertemuan 5)
  useEffect(() => {
    if (!suksesPesan) return undefined;
    const t = setTimeout(() => setSuksesPesan(''), 3000);
    return () => clearTimeout(t);
  }, [suksesPesan]);

  // Seluruh parameter query dikirim ke backend GET /players?page=...&limit=...&sort=...
  const { data, error, loading, reload } = useApi(`/players${qs(q)}`);

  const setQ = (perubahan) => {
    const baru = { ...q, ...perubahan };
    // Filter berubah -> kembali ke halaman 1
    if (!('page' in perubahan)) baru.page = '1';
    setParams(
      Object.fromEntries(Object.entries(baru).filter(([, v]) => v !== ''))
    );
  };

  const bolehTulis = punyaRole('user', 'admin');
  const bolehHapus = punyaRole('admin');

  const baris = Array.isArray(data) ? data : (data?.data ?? []);
  const pageAngka = data?.page ?? (Number(q.page) || 1);
  const limitAngka = data?.limit ?? (Number(q.limit) || 10);
  const total = data?.total ?? baris.length;
  const totalPages = data?.totalPages ?? 1;
  const startIndex = (pageAngka - 1) * limitAngka;

  // Halaman terakhir menjadi kosong setelah penghapusan -> mundur satu halaman
  useEffect(() => {
    if (
      data &&
      !Array.isArray(data) &&
      data.data.length === 0 &&
      data.page > 1 &&
      data.totalPages > 0
    ) {
      setQ({ page: String(data.totalPages) });
    }
  }, [data]); // eslint-disable-line react-hooks/exhaustive-deps

  const adaFilterAktif =
    q.posisi !== '' ||
    q.klub !== '' ||
    q.kota !== '' ||
    q.sort !== '-id' ||
    q.limit !== '10' ||
    q.page !== '1';

  const simpan = async (values) => {
    const item = form.item;
    await api(item ? `/players/${item.id}` : '/players', {
      method: item ? 'PUT' : 'POST',
      body: keBody(values),
    });
    setForm(null);
    setAksiError(null);
    setSuksesPesan(
      item
        ? 'Data pemain berhasil diperbarui.'
        : 'Data pemain berhasil ditambahkan.'
    );
    reload();
  };

  const hapus = async () => {
    if (!confirmHapus) return;
    setMenghapus(true);
    setAksiError(null);
    try {
      await api(`/players/${confirmHapus.id}`, { method: 'DELETE' });
      setConfirmHapus(null);
      setSuksesPesan('Data pemain berhasil dihapus.');
      reload();
    } catch (err) {
      setAksiError(err);
      setConfirmHapus(null);
    } finally {
      setMenghapus(false);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <JudulHalaman
          judul="Daftar Pemain"
          jumlah={!loading && !error ? total : undefined}
        />
        <div className="judul-aksi">
          {adaFilterAktif && (
            <button
              type="button"
              className="btn tipis"
              onClick={() => setParams({})}
            >
              Reset filter
            </button>
          )}
          {bolehTulis && (
            <button
              type="button"
              className="btn utama"
              onClick={() => setForm({})}
            >
              + Tambah Pemain
            </button>
          )}
        </div>
      </div>

      <form
        className="filter"
        onSubmit={(e) => {
          e.preventDefault();
          setQ({ klub: klubInput.trim(), kota: kotaInput.trim() });
        }}
      >
        <label className="field">
          <span>Posisi</span>
          <select
            value={q.posisi}
            onChange={(e) => setQ({ posisi: e.target.value })}
          >
            {POSISI_OPSI.map((p) => (
              <option key={p.value || 'semua'} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Klub</span>
          <input
            value={klubInput}
            placeholder="mis. Garuda FC"
            onChange={(e) => setKlubInput(e.target.value)}
            onBlur={() =>
              klubInput.trim() !== q.klub && setQ({ klub: klubInput.trim() })
            }
          />
        </label>

        <label className="field">
          <span>Kota</span>
          <input
            value={kotaInput}
            placeholder="mis. Palembang"
            onChange={(e) => setKotaInput(e.target.value)}
            onBlur={() =>
              kotaInput.trim() !== q.kota && setQ({ kota: kotaInput.trim() })
            }
          />
        </label>

        <label className="field">
          <span>Urutkan</span>
          <select
            value={q.sort}
            onChange={(e) => setQ({ sort: e.target.value })}
          >
            {SORT_OPSI.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Per halaman</span>
          <select
            value={q.limit}
            onChange={(e) => setQ({ limit: e.target.value })}
          >
            {LIMIT_OPSI.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        {/* Memastikan tombol Enter pada input Klub/Kota langsung memicu onSubmit */}
        <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
      </form>

      {suksesPesan && (
        <div className="sukses" role="status">
          {suksesPesan}
        </div>
      )}

      <ErrorBox error={error || aksiError} />

      <TabelPemain
        data={baris}
        loading={loading}
        startIndex={startIndex}
        bolehTulis={bolehTulis}
        bolehHapus={bolehHapus}
        onEdit={(p) => setForm({ item: p })}
        onDelete={(p) => setConfirmHapus(p)}
      />

      {!loading && !error && (
        <Pagination
          page={pageAngka}
          totalPages={totalPages}
          total={total}
          onChange={(p) => setQ({ page: String(p) })}
        />
      )}

      {form && (
        <FormDialog
          title={form.item ? 'Ubah Pemain' : 'Tambah Pemain'}
          fields={FIELDS}
          initial={keForm(form.item)}
          validate={validasiPemain}
          onSubmit={simpan}
          onClose={() => setForm(null)}
        />
      )}

      {confirmHapus && (
        <ConfirmDialog
          title="Hapus Pemain"
          message={`Yakin ingin menghapus pemain ${confirmHapus.nama} (${confirmHapus.klub})?`}
          busy={menghapus}
          onConfirm={hapus}
          onCancel={() => setConfirmHapus(null)}
        />
      )}
    </section>
  );
}
