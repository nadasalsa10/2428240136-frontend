// Mengurutkan array pemain berdasarkan field dengan awalan '-' untuk urutan turun.
export function urutkanPemain(daftar, sort) {
  const turun = sort.startsWith('-');
  const field = turun ? sort.slice(1) : sort;
  const faktor = turun ? -1 : 1;

  return [...daftar].sort((a, b) => {
    const valA = a[field] ?? '';
    const valB = b[field] ?? '';
    if (typeof valA === 'number' && typeof valB === 'number') {
      return (valA - valB) * faktor;
    }
    return String(valA).localeCompare(String(valB), 'id') * faktor;
  });
}
