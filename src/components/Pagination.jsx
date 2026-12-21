export default function Pagination({ page, totalPages, total, onChange }) {
  if (!total) return null;

  const nomorHalaman =
    totalPages <= 7
      ? Array.from({ length: totalPages }, (_, i) => i + 1)
      : [];

  return (
    <div className="pagination">
      <span className="redup">{total} data</span>
      <div className="pagination-tombol">
        <button
          type="button"
          className="btn tipis"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          ‹ Sebelumnya
        </button>

        {nomorHalaman.length > 0 ? (
          <div className="pagination-nomor" role="group" aria-label="Halaman">
            {nomorHalaman.map((n) => (
              <button
                key={n}
                type="button"
                className={`btn tipis${n === page ? ' aktif' : ''}`}
                aria-current={n === page ? 'page' : undefined}
                onClick={() => onChange(n)}
              >
                {n}
              </button>
            ))}
          </div>
        ) : (
          <span>
            Halaman {page} dari {totalPages}
          </span>
        )}

        <button
          type="button"
          className="btn tipis"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
        >
          Berikutnya ›
        </button>
      </div>
    </div>
  );
}
