// Latar lapangan sepak bola editorial yang konsisten di seluruh halaman aplikasi
export default function PitchBackground({ variant = 'app' }) {
  return (
    <div
      className={`pitch-bg-layer pitch-bg-${variant}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pitch-bg-svg"
      >
        <defs>
          <pattern
            id={`rumput-${variant}`}
            width="180"
            height="900"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="90" height="900" fill="rgba(22, 163, 74, 0.055)" />
            <rect x="90" y="0" width="90" height="900" fill="rgba(22, 163, 74, 0.015)" />
          </pattern>
        </defs>

        {/* Garis potongan rumput halus */}
        <rect x="0" y="0" width="1440" height="900" fill={`url(#rumput-${variant})`} />

        {/* Garis taktik lapangan sepak bola yang terlihat jelas & elegan */}
        <g
          fill="none"
          stroke="rgba(21, 128, 61, 0.22)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Batas lapangan luar */}
          <rect x="44" y="40" width="1352" height="820" rx="18" />
          {/* Garis tengah & lingkaran tengah */}
          <line x1="720" y1="40" x2="720" y2="860" />
          <circle cx="720" cy="450" r="136" />
          <circle cx="720" cy="450" r="7" fill="rgba(21, 128, 61, 0.28)" />

          {/* Area penalti kiri */}
          <rect x="44" y="235" width="210" height="430" />
          <rect x="44" y="335" width="84" height="230" />
          <circle cx="188" cy="450" r="5" fill="rgba(21, 128, 61, 0.28)" />
          <path d="M 254 352 A 120 120 0 0 1 254 548" />

          {/* Area penalti kanan */}
          <rect x="1186" y="235" width="210" height="430" />
          <rect x="1312" y="335" width="84" height="230" />
          <circle cx="1252" cy="450" r="5" fill="rgba(21, 128, 61, 0.28)" />
          <path d="M 1186 352 A 120 120 0 0 0 1186 548" />

          {/* Busur sudut lapangan */}
          <path d="M 44 72 A 32 32 0 0 0 76 40" />
          <path d="M 1364 40 A 32 32 0 0 0 1396 72" />
          <path d="M 44 828 A 32 32 0 0 1 76 860" />
          <path d="M 1364 860 A 32 32 0 0 1 1396 828" />
        </g>
      </svg>
    </div>
  );
}
