export default function PlaceholderImage({ label = "Image", className = "", dark = false, src }) {
  if (src) {
    return (
      <div className={`tick-corners relative overflow-hidden bg-ink-soft flex items-center justify-center ${className}`}>
        <img src={src} alt={label} loading="lazy" className="h-full w-full object-contain" />
      </div>
    );
  }

  return (
    <div
      className={`tick-corners relative flex items-center justify-center overflow-hidden ${
        dark ? "text-signal" : "text-ink"
      } ${className}`}
      style={{
        background: dark
          ? "linear-gradient(135deg, #10141B 0%, #1E242E 100%)"
          : "linear-gradient(135deg, #EFEBE0 0%, #DFDACB 100%)",
      }}
      role="img"
      aria-label={label}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,209,197,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(79,209,197,0.15) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <span className="relative font-mono text-[11px] tracking-[0.15em] uppercase text-mist">
        {label}
      </span>
    </div>
  );
}
