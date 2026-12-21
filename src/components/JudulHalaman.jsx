export default function JudulHalaman({ judul, jumlah }) {
  return (
    <h1>
      {judul}
      {typeof jumlah === 'number' && (
        <span className="jumlah-badge"> ({jumlah})</span>
      )}
    </h1>
  );
}
