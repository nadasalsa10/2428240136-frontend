import { useEffect, useRef, useState } from 'react';
import ErrorBox from './ErrorBox.jsx';
import SelectField from './SelectField.jsx';

// Membaca nilai dari state datar maupun bersarang (mis. "alamat.kota")
function ambilNilai(obj, path) {
  return path.split('.').reduce((acc, key) => acc?.[key], obj) ?? '';
}

// Memperbarui nilai state bersarang secara immutable
function ubahNilai(obj, path, value) {
  const keys = path.split('.');
  if (keys.length === 1) {
    return { ...obj, [keys[0]]: value };
  }
  const [head, ...rest] = keys;
  return {
    ...obj,
    [head]: ubahNilai(obj?.[head] ?? {}, rest.join('.'), value),
  };
}

// Dialog formulir generik (metode GitBook Pertemuan 5) dengan dukungan
// SelectField dinamis (/klub, /posisi), validasi sisi klien, dan state bersarang.
export default function FormDialog({
  title,
  fields,
  initial,
  validate,
  onSubmit,
  onClose,
}) {
  const ref = useRef(null);
  const [values, setValues] = useState(initial);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const dlg = ref.current;
    dlg.showModal();
    return () => {
      if (dlg.open) dlg.close();
    };
  }, []);

  const ubah = (name, v) => {
    setValues((s) => ubahNilai(s, name, v));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const kirim = async (e) => {
    e.preventDefault();
    setError(null);

    if (validate) {
      const errs = validate(values);
      setFieldErrors(errs);
      if (Object.keys(errs).length > 0) return;
    }

    setSaving(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={ref}
      className="dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <form onSubmit={kirim} noValidate>
        <h2>{title}</h2>
        <ErrorBox error={error} />

        {fields.map((f) => (
          <label key={f.name} htmlFor={f.name} className="field">
            <span>
              {f.label}
              {f.required && <i className="wajib"> *</i>}
            </span>

            {f.type === 'select' && f.optionsFrom ? (
              <SelectField
                field={f}
                value={ambilNilai(values, f.name)}
                onChange={(v) => ubah(f.name, v)}
              />
            ) : f.type === 'select' ? (
              <select
                id={f.name}
                value={ambilNilai(values, f.name)}
                onChange={(e) => ubah(f.name, e.target.value)}
              >
                <option value="">— pilih —</option>
                {(f.options ?? []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={f.name}
                type={f.type || 'text'}
                value={ambilNilai(values, f.name)}
                placeholder={f.placeholder}
                min={f.min}
                max={f.max}
                inputMode={f.inputMode}
                onChange={(e) => ubah(f.name, e.target.value)}
              />
            )}

            {fieldErrors[f.name] && (
              <small className="pesan-validasi">{fieldErrors[f.name]}</small>
            )}
          </label>
        ))}

        <div className="aksi-dialog">
          <button
            type="button"
            className="btn tipis"
            onClick={onClose}
            disabled={saving}
          >
            Batal
          </button>
          <button type="submit" className="btn utama" disabled={saving}>
            {saving ? 'Menyimpan…' : 'Simpan'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
