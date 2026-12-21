import { useApi } from '../useApi.js';

// <select> yang opsinya diambil dinamis dari endpoint backend (mis. /klub atau /posisi)
export default function SelectField({ field, value, onChange }) {
  const { data, loading } = useApi(field.optionsFrom);
  const opsi = Array.isArray(data) ? data : [];

  return (
    <select
      id={field.name}
      value={value}
      required={field.required}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">
        {loading
          ? 'Memuat…'
          : field.required
            ? '— pilih —'
            : '— tidak ada —'}
      </option>
      {opsi.map((o) => {
        const key = o.id || o._id;
        return (
          <option key={key} value={key}>
            {field.optionLabel(o)}
          </option>
        );
      })}
    </select>
  );
}
