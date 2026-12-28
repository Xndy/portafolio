export function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 320 360" role="img" aria-label="Ilustración de un desarrollador detrás de su portátil">
      <defs>
        <linearGradient id="piel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9b48c" /><stop offset="1" stopColor="#c98a60" /></linearGradient>
        <linearGradient id="pelo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3a34" /><stop offset="1" stopColor="#1d1513" /></linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe1e6" /><stop offset="1" stopColor="#8f939c" /></linearGradient>
      </defs>
      <path d="M8 350q2-92 82-112h140q80 20 82 112z" fill="#26262b" />
      <path d="M132 190h56v56q-28 26-56 0z" fill="#b87a52" />
      <ellipse cx="72" cy="140" rx="16" ry="24" fill="#cf9268" /><ellipse cx="248" cy="140" rx="16" ry="24" fill="#c07f57" />
      <path d="M74 104q0-66 86-66t86 66v46q0 82-86 82t-86-82z" fill="url(#piel)" />
      <path d="M66 130q-14-62 22-92 20-24 58-22 26-16 58 0 54 14 52 76 0 22-6 38-6-40-28-54-54 18-116 2-30 10-40 52z" fill="url(#pelo)" />
      <path d="M96 58q36-30 88-22" fill="none" stroke="#7a625a" strokeWidth="6" strokeLinecap="round" opacity=".6" />
      <path d="M100 112q16-12 34-3M186 109q18-9 34 3" fill="none" stroke="#1d1513" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="119" cy="142" rx="17" ry="19" fill="#fff" /><ellipse cx="201" cy="142" rx="17" ry="19" fill="#fff" />
      <circle cx="121" cy="145" r="11" fill="#3a241a" /><circle cx="199" cy="145" r="11" fill="#3a241a" />
      <circle cx="125" cy="140" r="4" fill="#fff" /><circle cx="203" cy="140" r="4" fill="#fff" />
      <path d="M154 168q6 6 13 0" fill="none" stroke="#a9683f" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 196h232q10 0 10 10l12 146H22l12-146q0-10 10-10z" fill="url(#metal)" />
      <path d="M44 196h232q10 0 10 5H34q0-5 10-5z" fill="#f6f7f9" />
      <path d="m140 254-22 22 22 22M180 254l22 22-22 22M168 246l-16 60" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const qr = '111010111 101001101 111011111 000110010 110101101 011011010 111010011 101101100 111011011'.split(' ')
export function Pase() {
  return (
    <svg className="pase" viewBox="0 0 440 440" aria-hidden="true">
      <defs>
        <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f8fd6" /><stop offset="1" stopColor="#4d4a96" /></linearGradient>
        <linearGradient id="p2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4cf94" /><stop offset="1" stopColor="#dd9a6c" /></linearGradient>
      </defs>
      <ellipse cx="225" cy="412" rx="150" ry="14" opacity=".14" />
      <g transform="rotate(-9 150 230)"><rect x="50" y="110" width="200" height="270" rx="20" fill="url(#p2)" /><text x="70" y="150" fontSize="17" fontWeight="700" fill="#3b2413">Cupón</text></g>
      <g transform="rotate(5 270 220)">
        <rect x="165" y="24" width="206" height="380" rx="34" fill="#0c0c0c" /><rect x="174" y="33" width="188" height="362" rx="26" fill="#f4f4f6" />
        <rect x="238" y="42" width="60" height="15" rx="8" fill="#0c0c0c" />
        <rect x="186" y="74" width="164" height="254" rx="16" fill="url(#p1)" />
        <text x="200" y="106" fontSize="17" fontWeight="700" fill="#fff">Tu cafetería</text>
        <text x="200" y="140" fontSize="13" fill="#fff">Tarjeta de lealtad</text><text x="200" y="164" fontSize="19" fontWeight="700" fill="#fff">8 de 10 visitas</text>
        <rect x="216" y="192" width="104" height="104" rx="10" fill="#fff" />
        {qr.flatMap((f, y) => [...f].map((v, x) => v === '1' && <rect key={`${x}-${y}`} x={227 + x * 9.1} y={203 + y * 9.1} width="9.200" height="9.200" fill="#0c0c0c" />))}
        <rect x="186" y="342" width="164" height="38" rx="19" fill="#0c0c0c" /><text x="268" y="366" fontSize="13.500" fontWeight="600" fill="#fff" textAnchor="middle">Guardar en Wallet</text>
      </g>
    </svg>
  )
}

export function Paisaje() {
  return (
    <svg className="paisaje" viewBox="0 0 640 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0c0c" /><stop offset=".55" stopColor="#5a4a86" /><stop offset="1" stopColor="#f0b27a" /></linearGradient>
        <linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8c78b8" /><stop offset="1" stopColor="#54467f" /></linearGradient>
      </defs>
      <path d="M0 0h640v520H0z" fill="url(#s1)" /><circle cx="430" cy="250" r="50" fill="#ffe2b0" />
      <path d="M60 400 280 130q18-20 38 0l240 270z" fill="url(#s2)" />
      <path d="m280 130-62 76 34-8 24 24 26-26 28 18 48-20-60-64q-20-20-38 0z" fill="#fff" />
      <path d="M0 400q90-90 190-50t170 10 280-30v190H0z" fill="#33295a" />
      <path d="M0 450q160-60 320-14t320-20v104H0z" fill="#1c1636" />
      <path d="M470 440q-40-46-40-76a40 40 0 0 1 80 0q0 30-40 76z" fill="#f4cf94" /><circle cx="470" cy="363" r="15" fill="#1c1636" />
      <path d="M80 480q120-50 210-14t166-20" fill="none" stroke="#f4cf94" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
    </svg>
  )
}
