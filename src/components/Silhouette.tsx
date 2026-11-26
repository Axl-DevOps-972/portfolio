// Silhouette provisoire (profil tourné vers la gauche, éclairage rouge sur le contour).
// À remplacer par la vraie photo : public/portrait.png + next/image.

const PROFILE =
  "M232 62C184 58 152 88 146 124L141 152C133 162 126 172 122 181C119 188 125 192 134 193L135 202C132 208 135 212 141 214C137 220 140 226 147 228C151 242 161 252 176 255L182 292C122 302 72 342 52 420L40 500H400V382C382 332 342 302 302 287L292 242C322 212 333 172 322 122C312 82 282 64 232 62Z";

export function Silhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label="Portrait provisoire"
    >
      <defs>
        <linearGradient id="sil-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c1c22" />
          <stop offset="60%" stopColor="#0b0b0e" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <linearGradient id="sil-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--color-accent)" }} />
          <stop offset="45%" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0.35" />
          <stop offset="70%" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sil-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="75%" stopColor="#050506" stopOpacity="0" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <filter id="sil-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Halo diffus derrière le contour */}
      <path d={PROFILE} fill="none" stroke="url(#sil-rim)" strokeWidth="14" filter="url(#sil-blur)" opacity="0.7" />
      {/* Corps */}
      <path d={PROFILE} fill="url(#sil-body)" />
      {/* Liseré lumineux net */}
      <path d={PROFILE} fill="none" stroke="url(#sil-rim)" strokeWidth="2" />
      {/* Fondu vers le bas */}
      <rect x="0" y="0" width="400" height="500" fill="url(#sil-fade)" />
    </svg>
  );
}
