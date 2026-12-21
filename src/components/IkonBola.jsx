export default function IkonBola({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="ikon-bola"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="1.8"
      />
      <polygon
        points="12,7.2 15.8,10 14.3,14.5 9.7,14.5 8.2,10"
        fill="#18181b"
      />
      <path
        d="M12 7.2V2.5M15.8 10L21 8.5M14.3 14.5L17.8 19.6M9.7 14.5L6.2 19.6M8.2 10L3 8.5"
        stroke="#18181b"
        strokeWidth="1.3"
      />
    </svg>
  );
}
