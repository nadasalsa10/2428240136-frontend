import { useEffect, useState } from 'react';

const WARNA = {
  kuning: '#F4D72A',
  oranye: '#EE602B',
  pink: '#E5467F',
  hijau: '#49A04F',
  teal: '#0B9A86',
  ungu: '#9B6BE0',
};

// Generator path poligon bergelombang / bintang / bunga agar bentuk organik & tajam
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
    pts.push(`${(Math.cos(sudut) * r).toFixed(1)},${(Math.sin(sudut) * r).toFixed(1)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`;
}

function BentukKarakter({ bentuk, warna }) {
  switch (bentuk) {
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

function MataKarakter({ gaya = 'normal', offset }) {
  const dx = offset.x * 3.4;
  const dy = offset.y * 2.6;

  if (gaya === 'santai') {
    return (
      <g>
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
      <g>
        <ellipse cx="-13" cy="4" rx="9.5" ry="12" fill="#ffffff" />
        <ellipse cx="13" cy="4" rx="9.5" ry="12" fill="#ffffff" />
        <ellipse cx={-12 + dx} cy={5 + dy} rx="4.8" ry="6.5" fill="#141414" />
        <ellipse cx={12 + dx} cy={5 + dy} rx="4.8" ry="6.5" fill="#141414" />
        <path d="M -25 -10 L -2 -2" stroke="#141414" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 25 -10 L 2 -2" stroke="#141414" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g>
      <ellipse cx="-13" cy="0" rx="10" ry="16" fill="#ffffff" />
      <ellipse cx="13" cy="0" rx="10" ry="16" fill="#ffffff" />
      <ellipse cx={-12 + dx} cy={dy} rx="5.3" ry="10.2" fill="#141414" />
      <ellipse cx={12 + dx} cy={dy} rx="5.3" ry="10.2" fill="#141414" />
    </g>
  );
}

// Aliran kurva S karakter dari kanan atas (kecil) melengkung ke tengah lalu membesar di bawah
const DAFTAR_KARAKTER = [
  // Ekor kanan atas (kecil)
  { x: 928, y: 12, s: 0.25, r: -12, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 966, y: 26, s: 0.27, r: 10, b: 'bunga8', w: WARNA.ungu, m: 'normal' },
  { x: 1004, y: 18, s: 0.24, r: -8, b: 'bulat', w: WARNA.kuning, m: 'normal' },
  { x: 978, y: 58, s: 0.28, r: 14, b: 'duri12', w: WARNA.teal, m: 'normal' },
  { x: 1020, y: 56, s: 0.29, r: -6, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 1054, y: 40, s: 0.27, r: 12, b: 'bintang5', w: WARNA.pink, m: 'normal' },
  { x: 1068, y: 80, s: 0.31, r: -14, b: 'duri12', w: WARNA.hijau, m: 'normal' },
  { x: 1026, y: 98, s: 0.32, r: 8, b: 'bunga6', w: WARNA.ungu, m: 'normal' },
  { x: 1114, y: 98, s: 0.35, r: 6, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 1068, y: 124, s: 0.34, r: -10, b: 'duri12', w: WARNA.oranye, m: 'santai' },
  { x: 1112, y: 148, s: 0.36, r: 15, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 1064, y: 168, s: 0.36, r: -8, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 1152, y: 174, s: 0.38, r: 10, b: 'bunga8', w: WARNA.kuning, m: 'normal' },
  { x: 1074, y: 204, s: 0.39, r: -12, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 1132, y: 214, s: 0.41, r: 8, b: 'bunga6', w: WARNA.oranye, m: 'normal' },
  { x: 1094, y: 256, s: 0.42, r: -6, b: 'bintang5', w: WARNA.kuning, m: 'normal' },
  { x: 1154, y: 272, s: 0.44, r: 12, b: 'bunga8', w: WARNA.oranye, m: 'normal' },

  // Lengkungan tengah kanan menuju tengah
  { x: 1064, y: 304, s: 0.46, r: -10, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 1124, y: 326, s: 0.48, r: 8, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 1106, y: 368, s: 0.5, r: -8, b: 'lengkung', w: WARNA.hijau, m: 'usil' },
  { x: 1030, y: 362, s: 0.52, r: 6, b: 'bintang5', w: WARNA.oranye, m: 'usil' },
  { x: 964, y: 344, s: 0.48, r: -14, b: 'bunga6', w: WARNA.oranye, m: 'normal' },
  { x: 932, y: 382, s: 0.52, r: 4, b: 'bunga8', w: WARNA.kuning, m: 'santai' },
  { x: 1072, y: 424, s: 0.54, r: -8, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 1004, y: 428, s: 0.52, r: 10, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 954, y: 452, s: 0.56, r: -6, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 882, y: 422, s: 0.62, r: 8, b: 'lengkung', w: WARNA.kuning, m: 'santai' },
  { x: 884, y: 492, s: 0.62, r: -10, b: 'duri12', w: WARNA.pink, m: 'normal' },

  // Lengkungan tengah ke kiri
  { x: 800, y: 416, s: 0.64, r: 12, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 742, y: 410, s: 0.68, r: -8, b: 'mahkota', w: WARNA.hijau, m: 'normal' },
  { x: 764, y: 500, s: 0.74, r: 6, b: 'mahkota', w: WARNA.teal, m: 'santai' },
  { x: 816, y: 506, s: 0.52, r: -6, b: 'bulat', w: WARNA.kuning, m: 'normal' },
  { x: 668, y: 462, s: 0.68, r: 10, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 696, y: 566, s: 0.74, r: -8, b: 'mahkota', w: WARNA.ungu, m: 'normal' },
  { x: 582, y: 446, s: 0.72, r: 6, b: 'tumpuk', w: WARNA.kuning, m: 'normal' },
  { x: 540, y: 438, s: 0.74, r: -12, b: 'bintang5', w: WARNA.ungu, m: 'normal' },
  { x: 576, y: 542, s: 0.74, r: 8, b: 'duri12', w: WARNA.pink, m: 'normal' },
  { x: 472, y: 494, s: 0.78, r: -10, b: 'bintang5', w: WARNA.teal, m: 'normal' },
  { x: 368, y: 498, s: 0.84, r: 8, b: 'bunga6', w: WARNA.kuning, m: 'normal' },
  { x: 492, y: 616, s: 0.72, r: -6, b: 'duri12', w: WARNA.oranye, m: 'santai' },

  // Lapisan besar kiri bawah
  { x: 294, y: 572, s: 0.88, r: 6, b: 'bintang5', w: WARNA.oranye, m: 'normal' },
  { x: 196, y: 554, s: 1.05, r: -4, b: 'bulat', w: WARNA.kuning, m: 'normal' },
  { x: 398, y: 574, s: 0.94, r: 10, b: 'bunga8', w: WARNA.hijau, m: 'normal' },
  { x: 416, y: 678, s: 1.08, r: -8, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 266, y: 676, s: 1.12, r: 6, b: 'bunga6', w: WARNA.hijau, m: 'normal' },
  { x: 140, y: 716, s: 1.05, r: -10, b: 'mahkota', w: WARNA.oranye, m: 'normal' },
  { x: 222, y: 842, s: 1.04, r: 14, b: 'duri12', w: WARNA.ungu, m: 'normal' },
  { x: 396, y: 774, s: 1.08, r: -6, b: 'bintang5', w: WARNA.pink, m: 'usil' },
  { x: 364, y: 836, s: 1.18, r: 4, b: 'bunga6', w: WARNA.pink, m: 'normal' },
  { x: 528, y: 726, s: 1.16, r: -8, b: 'bintang5', w: WARNA.teal, m: 'normal' },
  { x: 500, y: 846, s: 1.18, r: 10, b: 'bulat', w: WARNA.ungu, m: 'normal' },

  // Barisan raksasa bawah tengah sampai kanan bawah
  { x: 586, y: 792, s: 1.38, r: -8, b: 'tumpuk', w: WARNA.pink, m: 'normal' },
  { x: 750, y: 866, s: 1.32, r: 10, b: 'bunga8', w: WARNA.kuning, m: 'normal' },
  { x: 744, y: 742, s: 1.36, r: -6, b: 'bunga8', w: WARNA.oranye, m: 'normal' },
  { x: 882, y: 786, s: 1.56, r: 4, b: 'bulat', w: WARNA.kuning, m: 'normal' },
  { x: 1020, y: 760, s: 1.66, r: -6, b: 'bulat', w: WARNA.hijau, m: 'normal' },
  { x: 1076, y: 834, s: 1.62, r: 6, b: 'mahkota', w: WARNA.ungu, m: 'normal' },
  { x: 1266, y: 742, s: 2.02, r: -4, b: 'bulat', w: WARNA.kuning, m: 'normal' },
  { x: 1322, y: 882, s: 1.85, r: 8, b: 'bulat', w: WARNA.pink, m: 'normal' },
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
              <BentukKarakter bentuk={c.b} warna={c.w} />
              <MataKarakter gaya={c.m} offset={offset} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
