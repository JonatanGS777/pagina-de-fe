/** Lámpara de aceite de barro, de las que se usaban en tiempos bíblicos. */
export function Lampara() {
  return (
    <div className="lampara" aria-hidden="true">
      <svg viewBox="0 0 220 150">
        <defs>
          <radialGradient id="barro" cx="68%" cy="20%" r="85%">
            <stop offset="0" stopColor="#c98a4e" />
            <stop offset="0.45" stopColor="#8a5430" />
            <stop offset="1" stopColor="#3e2414" />
          </radialGradient>
          <radialGradient id="llama-color" cx="50%" cy="78%" r="70%">
            <stop offset="0" stopColor="#fff8e1" />
            <stop offset="0.35" stopColor="#ffd77a" />
            <stop offset="0.75" stopColor="#f29a2e" />
            <stop offset="1" stopColor="#c2551b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle className="halo" cx="186" cy="62" r="46" fill="url(#halo)" />

        {/* asa */}
        <path d="M44 104 C18 104 14 78 34 74" fill="none" stroke="#6d4125" strokeWidth="9" strokeLinecap="round" />
        {/* cuerpo */}
        <path
          d="M36 104 C36 82 70 70 110 70 C140 70 160 76 176 82 L188 84 C194 86 194 96 188 98 L176 100 C160 112 136 122 110 122 C70 122 36 120 36 104 Z"
          fill="url(#barro)"
        />
        {/* boca del aceite y decoración */}
        <ellipse cx="102" cy="80" rx="18" ry="5" fill="#2a170c" />
        <path d="M62 94 Q102 86 150 94" fill="none" stroke="#e2b07a" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M66 104 Q104 98 146 104" fill="none" stroke="#e2b07a" strokeOpacity="0.2" strokeWidth="1.2" />
        {/* base */}
        <ellipse cx="104" cy="124" rx="46" ry="5" fill="#000" opacity="0.45" />

        {/* mecha y llama */}
        <path d="M186 84 L187 76" stroke="#2a170c" strokeWidth="2.5" strokeLinecap="round" />
        <g className="llama">
          <path d="M187 78 C176 66 180 50 187 32 C194 50 198 66 187 78 Z" fill="url(#llama-color)" />
          <path d="M187 76 C183 70 184 62 187 54 C190 62 191 70 187 76 Z" fill="#fffdf2" opacity="0.85" />
        </g>
      </svg>
    </div>
  )
}
