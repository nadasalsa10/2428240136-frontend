import { useEffect, useRef } from 'react';

export default function ConfirmDialog({
  title,
  message,
  busy = false,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    dlg.showModal();
    return () => {
      if (dlg.open) dlg.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
    >
      <div className="konfirmasi-isi">
        <h2>{title}</h2>
        <p className="redup">{message}</p>
        <div className="aksi-dialog">
          <button
            type="button"
            className="btn tipis"
            onClick={onCancel}
            disabled={busy}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn bahaya"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Menghapus…' : 'Hapus'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
