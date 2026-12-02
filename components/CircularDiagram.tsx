export function CircularDiagram() {
  return (
    <div className="mt-12 rounded-[8px] border border-line bg-bg p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 540 170"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram cradle-to-cradle: ampas kopi ke baglog jamur, menjadi kompos SMS, kembali menyuburkan pertanian bahan baku"
          >
            {/* Nodes */}
            <rect x="10" y="55" width="110" height="44" rx="6" fill="#FFFFFF" stroke="#5A3E2B" strokeWidth="1.5" />
            <text x="65" y="75" textAnchor="middle" className="fill-coffee font-mono text-[10px]">KEDAI KOPI</text>
            <text x="65" y="90" textAnchor="middle" className="fill-text text-[11px]">Ampas Segar</text>

            <rect x="150" y="55" width="110" height="44" rx="6" fill="#FFFFFF" stroke="#2E5E4A" strokeWidth="1.5" />
            <text x="205" y="75" textAnchor="middle" className="fill-accent font-mono text-[10px]">BIOPROSES</text>
            <text x="205" y="90" textAnchor="middle" className="fill-text text-[11px]">Baglog &amp; Jamur</text>

            <rect x="290" y="55" width="110" height="44" rx="6" fill="#FFFFFF" stroke="#2E5E4A" strokeWidth="1.5" />
            <text x="345" y="75" textAnchor="middle" className="fill-accent font-mono text-[10px]">KOMPOS SMS</text>
            <text x="345" y="90" textAnchor="middle" className="fill-text text-[11px]">Pupuk Humat</text>

            <rect x="430" y="55" width="100" height="44" rx="6" fill="#F7F6F3" stroke="#E7E5E0" strokeWidth="1.5" />
            <text x="480" y="75" textAnchor="middle" className="fill-text-muted font-mono text-[10px]">HORTIKULTURA</text>
            <text x="480" y="90" textAnchor="middle" className="fill-text text-[11px]">Padi &amp; Kayu</text>

            {/* Forward arrows */}
            <line x1="120" y1="77" x2="146" y2="77" stroke="#2E5E4A" strokeWidth="1.5" />
            <polygon points="150,77 143,73 143,81" fill="#2E5E4A" />

            <line x1="260" y1="77" x2="286" y2="77" stroke="#2E5E4A" strokeWidth="1.5" />
            <polygon points="290,77 283,73 283,81" fill="#2E5E4A" />

            <line x1="400" y1="77" x2="426" y2="77" stroke="#2E5E4A" strokeWidth="1.5" />
            <polygon points="430,77 423,73 423,81" fill="#2E5E4A" />

            {/* Return loop */}
            <path
              d="M 480 99 L 480 135 Q 480 145 470 145 L 215 145 Q 205 145 205 135 L 205 104"
              fill="none"
              stroke="#2E5E4A"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <polygon points="205,99 201,106 209,106" fill="#2E5E4A" />
            <text x="342" y="138" textAnchor="middle" className="fill-accent font-mono text-[10px]">
              DEDAK HALUS &amp; SERBUK KAYU KEMBALI JADI BAHAN BAKU SUBSTRAT
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Prinsip Cradle-to-Cradle
          </p>
          <h3 className="mt-2 font-serif text-2xl text-text">
            Tidak ada yang berakhir di TPA.
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-text-muted">
            Kompos dari baglog bekas (SMS) mengembalikan unsur hara ke lahan
            pertanian yang memproduksi dedak padi dan biomassa kayu—menutup
            lingkar material secara utuh.
          </p>
        </div>
      </div>
    </div>
  );
}
