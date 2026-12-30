/**
 * Clean, crisp inline SVG road signs and traffic diagrams for study questions.
 * Self-contained (zero external image requests, works 100% offline).
 */
export const SIGNS_SVG = {
  v16: {
    title: 'Baliza V-16 conectada',
    caption: 'Señal de emergencia geolocalizada (DGT 3.0)',
    svg: `<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Baliza luminosa V-16 conectada">
      <rect x="0" y="0" width="180" height="120" rx="12" fill="var(--surface-muted)"/>
      <!-- signal waves -->
      <path d="M62 28 Q90 8 118 28" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <path d="M72 37 Q90 24 108 37" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <!-- amber dome -->
      <path d="M62 72 C62 46 118 46 118 72 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
      <rect x="54" y="72" width="72" height="14" rx="5" fill="#1F2937"/>
      <rect x="40" y="86" width="100" height="8" rx="4" fill="#64748B"/>
      <text x="90" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">V-16 · DGT 3.0</text>
    </svg>`,
  },
  r108: {
    title: 'Señal R-108',
    caption: 'Prohibida entrada a vehículos con remolque (excepto 1 eje o semirremolque)',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-108">
      <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#C81E1E" stroke-width="11"/>
      <g fill="#111827">
        <rect x="24" y="48" width="26" height="18" rx="2"/>
        <rect x="50" y="59" width="9" height="4"/>
        <rect x="59" y="46" width="32" height="20" rx="2"/>
        <circle cx="31" cy="70" r="5.5"/>
        <circle cx="44" cy="70" r="5.5"/>
        <circle cx="68" cy="70" r="5.5"/>
        <circle cx="83" cy="70" r="5.5"/>
      </g>
    </svg>`,
  },
  r120: {
    title: 'Señal R-120 · ZBE',
    caption: 'Zona de Bajas Emisiones (acceso sujeto a distintivo ambiental)',
    svg: `<svg viewBox="0 0 140 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-120 Zona de Bajas Emisiones">
      <rect x="14" y="6" width="112" height="144" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
      <circle cx="70" cy="56" r="38" fill="#FFFFFF" stroke="#C81E1E" stroke-width="9"/>
      <rect x="50" y="50" width="34" height="14" rx="3" fill="#111827"/>
      <circle cx="57" cy="65" r="4" fill="#111827"/>
      <circle cx="77" cy="65" r="4" fill="#111827"/>
      <circle cx="91" cy="48" r="3.5" fill="#64748B"/>
      <circle cx="96" cy="40" r="2.8" fill="#94A3B8"/>
      <rect x="26" y="106" width="88" height="34" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>
      <circle cx="44" cy="123" r="9" fill="#0284C7"/>
      <circle cx="68" cy="123" r="9" fill="#16A34A"/>
      <circle cx="92" cy="123" r="9" fill="#EAB308"/>
      <text x="44" y="126.5" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF">0</text>
      <text x="68" y="126" text-anchor="middle" font-size="6.5" font-weight="800" fill="#FFF">ECO</text>
      <text x="92" y="126.5" text-anchor="middle" font-size="8" font-weight="800" fill="#111">B/C</text>
    </svg>`,
  },
  r301_p1: {
    title: 'Peligro + límite de velocidad',
    caption: 'El límite finaliza al superar el tramo de peligro',
    svg: `<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal de peligro con límite de 60 km/h debajo">
      <rect x="57" y="18" width="6" height="146" fill="#64748B"/>
      <polygon points="60,10 104,84 16,84" fill="#FFFFFF" stroke="#C81E1E" stroke-width="8" stroke-linejoin="round"/>
      <path d="M52 72 L52 54 C52 44 68 44 68 34" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="60" cy="124" r="30" fill="#FFFFFF" stroke="#C81E1E" stroke-width="7"/>
      <text x="60" y="133" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">60</text>
    </svg>`,
  },
  r2_amarillo: {
    title: 'Amarillo intermitente + STOP',
    caption: 'Prevalece la obligación de detenerse ante el STOP',
    svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semáforo amarillo intermitente junto a señal de STOP">
      <rect x="34" y="14" width="44" height="106" rx="10" fill="#1E293B"/>
      <circle cx="56" cy="36" r="10" fill="#334155"/>
      <circle cx="56" cy="67" r="12" fill="#F59E0B" stroke="#FDE68A" stroke-width="3"/>
      <circle cx="56" cy="98" r="10" fill="#334155"/>
      <polygon points="116,38 144,38 164,58 164,86 144,106 116,106 96,86 96,58" fill="#C81E1E" stroke="#FFFFFF" stroke-width="4"/>
      <text x="130" y="79" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF">STOP</text>
    </svg>`,
  },
  s430_450: {
    title: 'Colores red autonómica (RGCir)',
    caption: 'S-430 1.er nivel · S-440 2.º nivel · S-450 3.er nivel (puede variar según CCAA)',
    svg: `<svg viewBox="0 0 260 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señales S-430 naranja, S-440 marrón y S-450 amarilla">
      <rect x="10" y="14" width="72" height="36" rx="5" fill="#EA580C"/>
      <text x="46" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">S-430</text>
      <text x="46" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">1.er nivel</text>
      <rect x="94" y="14" width="72" height="36" rx="5" fill="#78350F"/>
      <text x="130" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">S-440</text>
      <text x="130" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">2.º nivel</text>
      <rect x="178" y="14" width="72" height="36" rx="5" fill="#EAB308"/>
      <text x="214" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#111827">S-450</text>
      <text x="214" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">3.er nivel</text>
    </svg>`,
  },
  v20: {
    title: 'Panel V-20 (carga sobresaliente)',
    caption: 'Dos paneles en V invertida si la carga ocupa todo el ancho posterior',
    svg: `<svg viewBox="0 0 210 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paneles V-20 formando una V invertida">
      <g transform="translate(24,18)">
        <rect width="62" height="62" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <path d="M0 44 L44 0 L62 0 L62 4 L4 62 L0 62 Z" fill="#DC2626"/>
        <path d="M0 16 L16 0 L28 0 L0 28 Z" fill="#DC2626"/>
        <path d="M36 62 L62 36 L62 50 L50 62 Z" fill="#DC2626"/>
      </g>
      <g transform="translate(124,18)">
        <rect width="62" height="62" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <path d="M62 44 L18 0 L0 0 L0 4 L58 62 L62 62 Z" fill="#DC2626"/>
        <path d="M62 16 L46 0 L34 0 L62 28 Z" fill="#DC2626"/>
        <path d="M26 62 L0 36 L0 50 L12 62 Z" fill="#DC2626"/>
      </g>
      <text x="105" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">V-20 · V invertida en carga ancha</text>
    </svg>`,
  },
  pasillo_emergencia: {
    title: 'Pasillo de emergencia (RD 518/2026)',
    caption: 'Izquierda pegada a la mediana · resto de carriles a la derecha',
    svg: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de pasillo de emergencia en 3 carriles">
      <rect x="8" y="10" width="244" height="96" rx="8" fill="#334155"/>
      <line x1="8" y1="42" x2="252" y2="42" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="10 8"/>
      <line x1="8" y1="74" x2="252" y2="74" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="10 8"/>
      <!-- Corridor highlight -->
      <rect x="12" y="34" width="236" height="22" fill="#22C55E" opacity="0.28"/>
      <text x="130" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#DCFCE7">PASILLO EMERGENCIA →</text>
      <!-- Vehicles -->
      <rect x="30" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="112" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="192" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="44" y="57" width="38" height="16" rx="4" fill="#CBD5E1"/>
      <rect x="136" y="57" width="38" height="16" rx="4" fill="#CBD5E1"/>
      <rect x="36" y="84" width="38" height="16" rx="4" fill="#94A3B8"/>
      <rect x="148" y="84" width="38" height="16" rx="4" fill="#94A3B8"/>
    </svg>`,
  },
  r201_tonelaje: {
    title: 'Señal R-201 (masa en carga)',
    caption: 'Cifra sola = masa real en carga · Con camión dibujado = MMA documental',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-201 5,5 t">
      <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#C81E1E" stroke-width="11"/>
      <text x="60" y="69" text-anchor="middle" font-size="30" font-weight="800" fill="#111827">5,5 t</text>
    </svg>`,
  },
  r101_r400: {
    title: 'Prohibición vs. Obligación',
    caption: 'Roja = grupo amplio · Azul = subgrupo reducido',
    svg: `<svg viewBox="0 0 210 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa señal roja prohibición vs azul obligación">
      <circle cx="56" cy="48" r="36" fill="#FFFFFF" stroke="#C81E1E" stroke-width="9"/>
      <text x="56" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#111827">PROHIB.</text>
      <text x="56" y="99" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Grupo amplio</text>
      <circle cx="154" cy="48" r="36" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
      <text x="154" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">OBLIG.</text>
      <text x="154" y="99" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Solo subgrupo</text>
    </svg>`,
  },
  v6_largo: {
    title: 'Placa V-6 (vehículo largo)',
    caption: 'Obligatoria para vehículos o conjuntos > 12 metros',
    svg: `<svg viewBox="0 0 220 76" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placa V-6 amarilla con borde rojo">
      <rect x="14" y="16" width="192" height="44" rx="4" fill="#FACC15" stroke="#DC2626" stroke-width="7"/>
      <text x="110" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="#7F1D1D">V-6 · &gt; 12 m</text>
    </svg>`,
  },
  adr_naranja: {
    title: 'Panel naranja ADR',
    caption: 'Arriba: peligro (X = prohibido agua) · Abajo: código ONU',
    svg: `<svg viewBox="0 0 180 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel naranja ADR X336 / 1231">
      <rect x="20" y="12" width="140" height="88" rx="4" fill="#F97316" stroke="#111827" stroke-width="6"/>
      <line x1="20" y1="56" x2="160" y2="56" stroke="#111827" stroke-width="5"/>
      <text x="90" y="44" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">X336</text>
      <text x="90" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">1231</text>
    </svg>`,
  },
};
