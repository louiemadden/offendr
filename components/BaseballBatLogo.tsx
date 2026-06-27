export default function BaseballBatLogo({
  size = 64,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="OFFENDR baseball bat logo"
    >
      {/* Bat barrel */}
      <rect x="6" y="4" width="20" height="38" fill="#dc2626" />
      {/* Barrel highlight */}
      <rect x="6" y="4" width="4" height="38" fill="#ff4444" />
      {/* Taper section */}
      <rect x="10" y="42" width="12" height="8" fill="#dc2626" />
      <rect x="12" y="50" width="8" height="6" fill="#dc2626" />
      {/* Handle */}
      <rect x="14" y="56" width="4" height="4" fill="#991b1b" />
      {/* Knob */}
      <rect x="13" y="60" width="6" height="4" fill="#7f1d1d" />
      {/* Brand mark on barrel */}
      <rect x="10" y="14" width="12" height="2" fill="#7f1d1d" />
      <rect x="10" y="18" width="8" height="2" fill="#7f1d1d" />
      {/* Grain lines */}
      <rect x="22" y="8" width="2" height="30" fill="#b91c1c" />
    </svg>
  );
}
