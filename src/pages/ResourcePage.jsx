import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import { useApi } from '../useApi.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ErrorBox from '../components/ErrorBox.jsx';
import FormDialog from '../components/FormDialog.jsx';
import JudulHalaman from '../components/JudulHalaman.jsx';

// Halaman daftar + tambah/ubah/hapus berbasis konfigurasi (resources.jsx) — GitBook Pertemuan 6
export default function ResourcePage({ config }) {
  const { punyaRole } = useAuth();
  const { data, error, loading, reload } = useApi(config.endpoint);
  const [form, setForm] = useState(null); // null | { item?: object }
  const [confirmHapus, setConfirmHapus] = useState(null);
  const [menghapus, setMenghapus] = useState(false);
  const [aksiError, setAksiError] = useState(null);
  const [suksesPesan, setSuksesPesan] = useState('');

  useEffect(() => {
    if (!suksesPesan) return undefined;
    const t = setTimeout(() => setSuksesPesan(''), 3000);
    return () => clearTimeout(t);
  }, [suksesPesan]);

  const bolehTulis = punyaRole(...config.writeRoles);
  const baris = Array.isArray(data) ? data : [];

  const nilaiAwal = (item) =>
    Object.fromEntries(
      config.fields.map((f) => [
        f.name,
        item ? (f.fromItem ? f.fromItem(item) : (item[f.name] ?? '')) : '',
      ])
    );

  const simpan = async (values) => {
    const item = form.item;
    const itemId = item?.id || item?._id;
    await api(item ? `${config.endpoint}/${itemId}` : config.endpoint, {
      method: item ? 'PUT' : 'POST',
      body: values,
    });
    setForm(null);
    setAksiError(null);
    setSuksesPesan(
      item
        ? `Data ${config.single.toLowerCase()} berhasil diperbarui.`
        : `Data ${config.single.toLowerCase()} berhasil ditambahkan.`
    );
    reload();
  };

  const hapus = async () => {
    if (!confirmHapus) return;
    setMenghapus(true);
    setAksiError(null);
    try {
      const itemId = confirmHapus.id || confirmHapus._id;
      await api(`${config.endpoint}/${itemId}`, { method: 'DELETE' });
      setConfirmHapus(null);
      setSuksesPesan(`Data ${config.single.toLowerCase()} berhasil dihapus.`);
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
          judul={config.title}
          jumlah={!loading && !error ? baris.length : undefined}
        />
        {bolehTulis && (
          <button
            type="button"
            className="btn utama"
            onClick={() => setForm({})}
          >
            + Tambah {config.single}
          </button>
        )}
      </div>

      {suksesPesan && (
        <div className="sukses" role="status">
          {suksesPesan}
        </div>
      )}

      <ErrorBox error={error || aksiError} />

      <div className="kartu tabel-wrap">
        <table>
          <thead>
            <tr>
              <th>No</th>
              {config.columns.map((c) => (
                <th key={c.label}>{c.label}</th>
              ))}
              {bolehTulis && <th className="kanan">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {baris.map((r, i) => (
              <tr key={r.id || r._id}>
                <td className="mono">{i + 1}</td>
                {config.columns.map((c) => (
                  <td key={c.label}>{c.render(r)}</td>
                ))}
                {bolehTulis && (
                  <td className="kanan nowrap">
                    <button
                      type="button"
                      className="btn tipis kecil"
                      onClick={() => setForm({ item: r })}
                    >
                      Ubah
                    </button>{' '}
                    <button
                      type="button"
                      className="btn bahaya kecil"
                      onClick={() => setConfirmHapus(r)}
                    >
                      Hapus
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="kosong">Memuat…</p>}
        {!loading && !error && baris.length === 0 && (
          <p className="kosong">Belum ada data {config.single.toLowerCase()}.</p>
        )}
      </div>

      {form && (
        <FormDialog
          title={
            form.item ? `Ubah ${config.single}` : `Tambah ${config.single}`
          }
          fields={config.fields}
          initial={nilaiAwal(form.item)}
          validate={config.validate}
          onSubmit={simpan}
          onClose={() => setForm(null)}
        />
      )}

      {confirmHapus && (
        <ConfirmDialog
          title={`Hapus ${config.single}`}
          message={`Yakin ingin menghapus ${config.single.toLowerCase()} ${confirmHapus.nama}?`}
          busy={menghapus}
          onConfirm={hapus}
          onCancel={() => setConfirmHapus(null)}
        />
      )}
    </section>
  );
}
