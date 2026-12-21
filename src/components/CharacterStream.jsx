import { useEffect, useState } from 'react';

const WARNA = {
  kuning: '#F4D72A',
  oranye: '#EE602B',
  pink: '#E5467F',
  hijau: '#49A04F',
  teal: '#0B9A86',
  ungu: '#9B6BE0',
  putihBola: '#F8FAFC',
  gelapBola: '#1E293B',
};

function buatPathBunga(kelopak, rLuar, rDalam) {
  const titik = [];
  const total = kelopak * 2;
  for (let i = 0; i < total; i++) {
    const sudut = (i * Math.PI) / kelopak - Math.PI / 2;
    const r = i % 2 === 0 ? rLuar : rDalam;
    titik.push([Math.cos(sudut) * r, Math.sin(sudut) * r]);
  }
  let d = '';
  for (let i = 0; i < titik.length; i++) {
    const curr = titik[i];
    const next = titik[(i + 1) % titik.length];
    const midX = (curr[0] + next[0]) / 2;
    const midY = (curr[1] + next[1]) / 2;
    if (i === 0) {
      const prev = titik[titik.length - 1];
      d += `M ${(prev[0] + curr[0]) / 2} ${(prev[1] + curr[1]) / 2} `;
    }
    d += `Q ${curr[0]} ${curr[1]} ${midX} ${midY} `;
  }
  return `${d}Z`;
}

function buatPathBintangTajam(ujung, rLuar, rDalam) {
  const pts = [];
  for (let i = 0; i < ujung * 2; i++) {
    const sudut = (i * Math.PI) / ujung - Math.PI / 2;
    const r = i % 2 === 0 ? rLuar : rDalam;
    pts.push(
      `${(Math.cos(sudut) * r).toFixed(1)},${(Math.sin(sudut) * r).toFixed(1)}`
    );
  }
  return `M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`;
}

function BentukKarakter({ bentuk, warna, nomor }) {
  switch (bentuk) {
    case 'bola':
      return (
        <g>
          <circle
            cx="0"
            cy="0"
            r="46"
            fill={WARNA.putihBola}
            stroke={WARNA.gelapBola}
            strokeWidth="4.5"
          />
          {/* Panel pentagon bola sepak klasik */}
          <polygon
            points="0,-43 13,-31 8,-18 -8,-18 -13,-31"
            fill={WARNA.gelapBola}
          />
          <polygon points="-44,-12 -32,-22 -24,-8 -33,8 -45,2" fill={WARNA.gelapBola} />
          <polygon points="44,-12 32,-22 24,-8 33,8 45,2" fill={WARNA.gelapBola} />
          <polygon points="-24,38 -10,27 10,27 24,38 0,46" fill={WARNA.gelapBola} />
        </g>
      );
    case 'jersey':
      return (
        <g>
          <path
            d="M -22 -42 L -48 -20 L -34 -2 L -25 -10 L -25 44 L 25 44 L 25 -10 L 34 -2 L 48 -20 L 22 -42 C 14 -32 -14 -32 -22 -42 Z"
            fill={warna}
            stroke="#161618"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Garis kerah */}
          <path
            d="M -16 -39 C -8 -28 8 -28 16 -39"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {nomor && (
            <text
              x="0"
              y="32"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="20"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {nomor}
            </text>
          )}
        </g>
      );
    case 'trofi':
      return (
        <g>
          {/* Gagang kiri-kanan trofi */}
          <path
            d="M -26 -24 C -46 -24 -46 4 -24 6"
            fill="none"
            stroke={warna}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 26 -24 C 46 -24 46 4 24 6"
            fill="none"
            stroke={warna}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Badan piala */}
          <path
            d="M -30 -36 L 30 -36 L 24 6 C 20 22 -20 22 -24 6 Z"
            fill={warna}
          />
          <rect x="-8" y="16" width="16" height="16" rx="4" fill={warna} />
          <rect x="-24" y="30" width="48" height="12" rx="6" fill="#18181b" />
        </g>
      );
    case 'perisai':
      return (
        <g>
          <path
            d="M 0 -46 L 38 -32 L 34 6 C 30 26 14 38 0 46 C -14 38 -30 26 -34 6 L -38 -32 Z"
            fill={warna}
          />
          <path
            d="M 0 -36 L 28 -25 L 25 4 C 22 19 10 28 0 35"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      );
    case 'peluit':
      return (
        <g>
          <path
            d="M -42 -12 L 8 -12 C 30 -12 44 2 44 18 C 44 34 28 44 12 44 C -8 44 -20 30 -18 10 L -42 4 Z"
            fill={warna}
          />
          <circle cx="-30" cy="-16" r="10" fill="none" stroke="#18181b" strokeWidth="4.5" />
        </g>
      );
    case 'bulat':
      return <circle cx="0" cy="0" r="46" fill={warna} />;
    case 'bunga6':
      return <path d={buatPathBunga(6, 52, 31)} fill={warna} />;
    case 'bunga8':
      return <path d={buatPathBunga(8, 52, 26)} fill={warna} />;
    case 'duri12':
      return <path d={buatPathBintangTajam(12, 54, 29)} fill={warna} />;
    case 'bintang5':
      return <path d={buatPathBunga(5, 55, 29)} fill={warna} />;
    case 'mahkota':
      return (
        <path
          d="M -38 22 C -46 -2 -44 -28 -26 -30 C -14 -31 -12 -10 -4 -14 C 2 -40 16 -46 26 -32 C 34 -20 26 -6 34 -10 C 48 -14 52 8 36 28 C 22 44 -24 44 -38 22 Z"
          fill={warna}
        />
      );
    case 'lengkung':
      return (
        <path
          d="M -40 44 C -44 6 -36 -42 0 -44 C 36 -42 44 6 40 44 C 28 46 22 22 0 22 C -22 22 -28 46 -40 44 Z"
          fill={warna}
        />
      );
    case 'tumpuk':
      return (
        <path
          d="M -36 -30 C -20 -46 22 -46 36 -28 C 46 -14 32 -2 40 8 C 48 20 42 44 16 46 C -10 48 -44 46 -42 20 C -40 8 -28 2 -38 -8 C -46 -16 -44 -22 -36 -30 Z"
          fill={warna}
        />
      );
    default:
      return <circle cx="0" cy="0" r="46" fill={warna} />;
  }
}

function MataKarakter({ gaya = 'normal', offset, yShift = 0 }) {
  const dx = offset.x * 3.4;
  const dy = offset.y * 2.6;

  if (gaya === 'santai') {
    return (
      <g transform={`translate(0 ${yShift})`}>
        <ellipse cx="-13" cy="2" rx="10" ry="8" fill="#ffffff" />
        <ellipse cx="13" cy="2" rx="10" ry="8" fill="#ffffff" />
        <circle cx={-13 + dx * 0.7} cy={3 + dy * 0.6} r="4.8" fill="#141414" />
        <circle cx={13 + dx * 0.7} cy={3 + dy * 0.6} r="4.8" fill="#141414" />
        <path d="M -25 -6 L -1 -3 L -1 1 L -25 -1 Z" fill="#141414" />
        <path d="M 1 -3 L 25 -6 L 25 -1 L 1 1 Z" fill="#141414" />
      </g>
    );
  }

  if (gaya === 'usil') {
    return (
      <g transform={`translate(0 ${yShift})`}>
        <ellipse cx="-13" cy="4" rx="9.5" ry="12" fill="#ffffff" />
        <ellipse cx="13" cy="4" rx="9.5" ry="12" fill="#ffffff" />
        <ellipse cx={-12 + dx} cy={5 + dy} rx="4.8" ry="6.5" fill="#141414" />
        <ellipse cx={12 + dx} cy={5 + dy} rx="4.8" ry="6.5" fill="#141414" />
        <path
          d="M -25 -10 L -2 -2"
          stroke="#141414"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M 25 -10 L 2 -2"
          stroke="#141414"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      </g>
    );
  }

  return (
    <g transform={`translate(0 ${yShift})`}>
      <ellipse cx="-13" cy="0" rx="10" ry="16" fill="#ffffff" />
      <ellipse cx="13" cy="0" rx="10" ry="16" fill="#ffffff" />
      <ellipse cx={-12 + dx} cy={dy} rx="5.3" ry="10.2" fill="#141414" />
      <ellipse cx={12 + dx} cy={dy} rx="5.3" ry="10.2" fill="#141414" />
    </g>
  );
}

// Aliran kurva S memadukan karakter ceria Vellum + elemen sepak bola (bola, jersey, trofi, perisai, peluit)
const DAFTAR_KARAKTER = [
  // Ekor kanan atas (kecil)
  { x: 932, y: 16, s: 0.27, r: -10, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 970, y: 28, s: 0.27, r: 10, b: 'bunga8', w: WARNA.ungu, m: 'normal' },
  { x: 1006, y: 18, s: 0.26, r: -8, b: 'trofi', w: WARNA.kuning, m: 'normal', yEye: -12 },
  { x: 980, y: 60, s: 0.28, r: 14, b: 'perisai', w: WARNA.teal, m: 'normal' },
  { x: 1022, y: 58, s: 0.29, r: -6, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 1056, y: 42, s: 0.28, r: 12, b: 'jersey', w: WARNA.pink, m: 'normal', nomor: '7', yEye: -8 },
  { x: 1070, y: 82, s: 0.31, r: -14, b: 'duri12', w: WARNA.hijau, m: 'normal' },
  { x: 1028, y: 98, s: 0.33, r: 8, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 1116, y: 98, s: 0.35, r: 6, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 1070, y: 126, s: 0.34, r: -10, b: 'peluit', w: WARNA.oranye, m: 'santai', yEye: 12 },
  { x: 1114, y: 150, s: 0.36, r: 15, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 1066, y: 170, s: 0.37, r: -8, b: 'perisai', w: WARNA.hijau, m: 'normal' },
  { x: 1154, y: 174, s: 0.39, r: 10, b: 'trofi', w: WARNA.kuning, m: 'normal', yEye: -14 },
  { x: 1076, y: 206, s: 0.4, r: -12, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 1134, y: 216, s: 0.42, r: 8, b: 'jersey', w: WARNA.oranye, m: 'normal', nomor: '9', yEye: -8 },
  { x: 1096, y: 258, s: 0.43, r: -6, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 1156, y: 274, s: 0.44, r: 12, b: 'bunga8', w: WARNA.oranye, m: 'normal' },

  // Lengkungan tengah kanan menuju tengah
  { x: 1066, y: 306, s: 0.46, r: -10, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 1126, y: 328, s: 0.48, r: 8, b: 'perisai', w: WARNA.ungu, m: 'normal' },
  { x: 1108, y: 370, s: 0.5, r: -8, b: 'lengkung', w: WARNA.hijau, m: 'usil' },
  { x: 1032, y: 364, s: 0.52, r: 6, b: 'bintang5', w: WARNA.oranye, m: 'usil' },
  { x: 966, y: 344, s: 0.5, r: -12, b: 'trofi', w: WARNA.kuning, m: 'santai', yEye: -14 },
  { x: 932, y: 386, s: 0.54, r: 6, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 1074, y: 426, s: 0.54, r: -8, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 1006, y: 430, s: 0.53, r: 10, b: 'jersey', w: WARNA.ungu, m: 'normal', nomor: '8', yEye: -8 },
  { x: 954, y: 454, s: 0.56, r: -6, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 882, y: 424, s: 0.62, r: 8, b: 'lengkung', w: WARNA.kuning, m: 'santai' },
  { x: 886, y: 494, s: 0.62, r: -10, b: 'duri12', w: WARNA.pink, m: 'normal' },

  // Lengkungan tengah ke kiri
  { x: 802, y: 416, s: 0.64, r: 12, b: 'perisai', w: WARNA.ungu, m: 'normal' },
  { x: 742, y: 410, s: 0.68, r: -8, b: 'mahkota', w: WARNA.hijau, m: 'normal' },
  { x: 766, y: 500, s: 0.74, r: 6, b: 'jersey', w: WARNA.teal, m: 'santai', nomor: '10', yEye: -10 },
  { x: 820, y: 510, s: 0.54, r: -6, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 668, y: 462, s: 0.68, r: 10, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 696, y: 568, s: 0.74, r: -8, b: 'mahkota', w: WARNA.ungu, m: 'normal' },
  { x: 582, y: 446, s: 0.74, r: 6, b: 'trofi', w: WARNA.kuning, m: 'normal', yEye: -14 },
  { x: 538, y: 440, s: 0.74, r: -12, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 576, y: 544, s: 0.74, r: 8, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 472, y: 496, s: 0.8, r: -10, b: 'perisai', w: WARNA.teal, m: 'normal' },
  { x: 368, y: 500, s: 0.84, r: 8, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 492, y: 616, s: 0.74, r: -6, b: 'peluit', w: WARNA.oranye, m: 'santai', yEye: 12 },

  // Lapisan besar kiri bawah
  { x: 294, y: 574, s: 0.88, r: 6, b: 'bintang5', w: WARNA.oranye, m: 'normal' },
  { x: 196, y: 556, s: 1.06, r: -6, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 398, y: 576, s: 0.94, r: 10, b: 'bunga8', w: WARNA.hijau, m: 'normal' },
  { x: 416, y: 680, s: 1.08, r: -8, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 266, y: 678, s: 1.12, r: 6, b: 'jersey', w: WARNA.hijau, m: 'normal', nomor: '1', yEye: -10 },
  { x: 140, y: 718, s: 1.05, r: -10, b: 'mahkota', w: WARNA.oranye, m: 'normal' },
  { x: 222, y: 844, s: 1.04, r: 14, b: 'duri12', w: WARNA.ungu, m: 'normal' },
  { x: 396, y: 774, s: 1.08, r: -6, b: 'bintang5', w: WARNA.pink, m: 'usil' },
  { x: 364, y: 838, s: 1.18, r: 4, b: 'bunga6', w: WARNA.pink, m: 'normal' },
  { x: 528, y: 726, s: 1.16, r: -8, b: 'perisai', w: WARNA.teal, m: 'normal' },
  { x: 500, y: 848, s: 1.18, r: 10, b: 'bulat', w: WARNA.ungu, m: 'normal' },

  // Barisan raksasa bawah tengah sampai kanan bawah
  { x: 586, y: 792, s: 1.38, r: -8, b: 'tumpuk', w: WARNA.pink, m: 'normal' },
  { x: 750, y: 866, s: 1.32, r: 10, b: 'bunga8', w: WARNA.kuning, m: 'normal' },
  { x: 744, y: 742, s: 1.36, r: -6, b: 'jersey', w: WARNA.oranye, m: 'normal', nomor: '10', yEye: -10 },
  { x: 888, y: 786, s: 1.54, r: 4, b: 'trofi', w: WARNA.kuning, m: 'normal', yEye: -14 },
  { x: 1024, y: 760, s: 1.62, r: -6, b: 'bulat', w: WARNA.hijau, m: 'normal' },
  { x: 1084, y: 834, s: 1.56, r: 6, b: 'perisai', w: WARNA.ungu, m: 'normal' },
  { x: 1266, y: 742, s: 1.92, r: -8, b: 'bola', w: WARNA.putihBola, m: 'normal' },
  { x: 1324, y: 886, s: 1.82, r: 8, b: 'bulat', w: WARNA.pink, m: 'normal' },
];

export default function CharacterStream() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="landing-art" aria-hidden="true">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="landing-svg"
      >
        {/* Garis potongan rumput & lapangan sepak bola terlihat jelas di latar */}
        <defs>
          <pattern
            id="rumput-landing"
            width="180"
            height="900"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="90" height="900" fill="rgba(22, 163, 74, 0.06)" />
            <rect x="90" y="0" width="90" height="900" fill="rgba(22, 163, 74, 0.015)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="1440" height="900" fill="url(#rumput-landing)" />

        <g
          className="pitch-watermark"
          fill="none"
          stroke="rgba(21, 128, 61, 0.24)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="44" y="40" width="1352" height="820" rx="18" />
          <line x1="720" y1="40" x2="720" y2="860" />
          <circle cx="720" cy="450" r="136" />
          <circle cx="720" cy="450" r="7" fill="rgba(21, 128, 61, 0.3)" />
          <rect x="44" y="235" width="210" height="430" />
          <rect x="44" y="335" width="84" height="230" />
          <circle cx="188" cy="450" r="5" fill="rgba(21, 128, 61, 0.3)" />
          <path d="M 254 352 A 120 120 0 0 1 254 548" />
          <rect x="1186" y="235" width="210" height="430" />
          <rect x="1312" y="335" width="84" height="230" />
          <circle cx="1252" cy="450" r="5" fill="rgba(21, 128, 61, 0.3)" />
          <path d="M 1186 352 A 120 120 0 0 0 1186 548" />
          <path d="M 44 72 A 32 32 0 0 0 76 40" />
          <path d="M 1364 40 A 32 32 0 0 0 1396 72" />
          <path d="M 44 828 A 32 32 0 0 1 76 860" />
          <path d="M 1364 860 A 32 32 0 0 1 1396 828" />
        </g>

        {DAFTAR_KARAKTER.map((c, idx) => (
          <g
            key={idx}
            transform={`translate(${c.x} ${c.y}) rotate(${c.r}) scale(${c.s})`}
          >
            <g
              className="karakter-apung"
              style={{
                animationDelay: `${(idx % 9) * -0.45}s`,
                animationDuration: `${4.6 + (idx % 5) * 0.65}s`,
              }}
            >
              <BentukKarakter bentuk={c.b} warna={c.w} nomor={c.nomor} />
              <MataKarakter gaya={c.m} offset={offset} yShift={c.yEye || 0} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
