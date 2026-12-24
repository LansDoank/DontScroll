// Logo gerbang + jam, disalin dari mockup (SVG = gambar yang ditulis pakai kode)
export default function GateIcon() {
  return (
    <div aria-hidden className="flex size-20 items-center justify-center rounded-3xl border border-line bg-surface">
      <svg className="size-12 drop-shadow-[0_0_4px_rgba(0,242,254,0.6)]" viewBox="0 0 64 64" fill="none" strokeLinecap="round">
        <path d="M14 54V28C14 18.06 22.06 10 32 10s18 8.06 18 18v26" stroke="#00F2FE" strokeWidth="2.5" />
        <path d="M20 54V29c0-6.63 5.37-12 12-12s12 5.37 12 12v25" stroke="#FE2C55" strokeWidth="1.75" strokeDasharray="3 3" />
        <path d="M10 54h44" stroke="#00F2FE" strokeWidth="2.2" />
        <circle cx="32" cy="34" r="10" fill="#0A0B10" stroke="#00F2FE" strokeWidth="2" />
        <path d="M32 28.5V34l4 2.5" stroke="#FE2C55" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
