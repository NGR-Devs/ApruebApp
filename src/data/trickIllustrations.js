/**
 * 24 lightweight, theme-aware inline SVG illustrations for the Tricks tab.
 * Uses CSS custom properties so every diagram stays crisp in Claro, Oscuro, Noche, and Negro (OLED).
 */

const wrap = (label, body) =>
  `<svg viewBox="0 0 300 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">` +
  `<rect width="300" height="116" fill="var(--surface-muted)"/>` +
  body +
  `</svg>`;

export const TRICK_SVGS = {
  1: wrap(
    'Alcohol y fatiga: Tiempo Aumenta, Capacidad Disminuye',
    `<rect x="18" y="20" width="120" height="76" rx="10" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.8"/>
     <text x="78" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">TIEMPO</text>
     <text x="78" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="var(--danger)">▲ +</text>
     <text x="78" y="88" text-anchor="middle" font-size="10" fill="var(--text-muted)">Aumenta (tardas más)</text>
     <rect x="162" y="20" width="120" height="76" rx="10" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.8"/>
     <text x="222" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">CAPACIDAD</text>
     <text x="222" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="var(--warn)">▼ −</text>
     <text x="222" y="88" text-anchor="middle" font-size="10" fill="var(--text-muted)">Disminuye (peor)</text>`
  ),
  2: wrap(
    'Escalera de velocidades interurbanas 120 / 100 / 90',
    `<text x="150" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">AUTOPISTA  ·  CONVENCIONAL</text>
     <rect x="16" y="30" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
     <text x="58" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Turismo/Moto</text>
     <text x="58" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent)">120</text>
     <text x="58" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">90 km/h</text>
     <rect x="108" y="30" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>
     <text x="150" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Bus / Mixto</text>
     <text x="150" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ok)">100</text>
     <text x="150" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">90 km/h</text>
     <rect x="200" y="30" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.5"/>
     <text x="242" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Camión/Rem.</text>
     <text x="242" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--warn)">90</text>
     <text x="242" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">80 km/h</text>`
  ),
  3: wrap(
    'Antiniebla trasera: adverbio MUY solo para lluvia',
    `<rect x="18" y="18" width="124" height="80" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
     <text x="80" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger)">Lluvia normal</text>
     <text x="80" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="var(--danger)">NO trasera</text>
     <text x="80" y="86" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Solo delantera opcional</text>
     <rect x="158" y="18" width="124" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
     <text x="220" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">Lluvia MUY intensa</text>
     <text x="220" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ok)">SÍ obligatoria</text>
     <text x="220" y="86" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Niebla espesa · Nieve fuerte</text>`
  ),
  4: wrap(
    'Círculo rojo amplio frente a círculo azul concreto',
    `<circle cx="78" cy="52" r="30" fill="#ffffff" stroke="#e11d48" stroke-width="8"/>
     <text x="78" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#111827">PROH.</text>
     <text x="78" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger)">Grupo AMPLIO</text>
     <line x1="150" y1="22" x2="150" y2="96" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 3"/>
     <circle cx="222" cy="52" r="32" fill="#0284c7" stroke="#ffffff" stroke-width="2.5"/>
     <text x="222" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">OBLIG.</text>
     <text x="222" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">Subgrupo CONCRETO</text>`
  ),
  5: wrap(
    'Peso real (R-201) frente a MMA de papeles (R-107)',
    `<circle cx="78" cy="48" r="28" fill="#ffffff" stroke="#e11d48" stroke-width="7"/>
     <text x="78" y="53" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">5,5 t</text>
     <text x="78" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Solo cifra = BÁSCULA</text>
     <text x="78" y="105" text-anchor="middle" font-size="9" fill="var(--text-muted)">Masa real en carga</text>
     <circle cx="222" cy="48" r="28" fill="#ffffff" stroke="#e11d48" stroke-width="7"/>
     <rect x="206" y="34" width="24" height="15" rx="2" fill="#111827"/>
     <rect x="230" y="39" width="8" height="10" rx="1" fill="#111827"/>
     <text x="222" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="#111827">5,5 t</text>
     <text x="222" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Con camión = PAPELES</text>
     <text x="222" y="105" text-anchor="middle" font-size="9" fill="var(--text-muted)">MMA (aunque vaya vacío)</text>`
  ),
  6: wrap(
    'Velocidades en ciudad 20 / 30 / 50 / 80',
    `<rect x="14" y="22" width="62" height="72" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="45" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="var(--accent)">20</text>
     <text x="45" y="72" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Plataforma</text>
     <text x="45" y="83" text-anchor="middle" font-size="9" fill="var(--text-secondary)">única</text>
     <rect x="84" y="22" width="62" height="72" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.6"/>
     <text x="115" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ok)">30</text>
     <text x="115" y="72" text-anchor="middle" font-size="9" fill="var(--text-secondary)">1 carril</text>
     <text x="115" y="83" text-anchor="middle" font-size="9" fill="var(--text-secondary)">por sentido</text>
     <rect x="154" y="22" width="62" height="72" rx="8" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.6"/>
     <text x="185" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="var(--warn)">50</text>
     <text x="185" y="72" text-anchor="middle" font-size="9" fill="var(--text-secondary)">2+ carriles</text>
     <text x="185" y="83" text-anchor="middle" font-size="9" fill="var(--text-secondary)">o travesía</text>
     <rect x="224" y="22" width="62" height="72" rx="8" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.6"/>
     <text x="255" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="var(--danger)">80</text>
     <text x="255" y="72" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Autovía</text>
     <text x="255" y="83" text-anchor="middle" font-size="9" fill="var(--text-secondary)">urbana</text>`
  ),
  7: wrap(
    'Semáforo amarillo intermitente no anula el STOP',
    `<rect x="46" y="12" width="32" height="68" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
     <circle cx="62" cy="28" r="7" fill="var(--surface-hover)"/>
     <circle cx="62" cy="46" r="8" fill="#fbbf24"/>
     <circle cx="62" cy="64" r="7" fill="var(--surface-hover)"/>
     <line x1="62" y1="80" x2="62" y2="104" stroke="var(--border-strong)" stroke-width="3"/>
     <text x="122" y="51" text-anchor="middle" font-size="18" font-weight="800" fill="var(--accent)">+</text>
     <polygon points="165,24 195,24 208,37 208,65 195,78 165,78 152,65 152,37" fill="#e11d48" stroke="#ffffff" stroke-width="2.5"/>
     <text x="180" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">STOP</text>
     <text x="252" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="var(--danger)">¡PARAR!</text>
     <text x="252" y="63" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Solo verde fijo</text>
     <text x="252" y="75" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">lo anula</text>`
  ),
  8: wrap(
    'Adelantar sin visibilidad si no invades el sentido contrario',
    `<rect x="24" y="22" width="252" height="72" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
     <line x1="24" y1="58" x2="276" y2="58" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="10 8"/>
     <rect x="66" y="66" width="46" height="20" rx="5" fill="var(--text-secondary)"/>
     <rect x="172" y="30" width="46" height="20" rx="5" fill="var(--accent)"/>
     <path d="M116,74 Q142,40 168,40" fill="none" stroke="var(--ok)" stroke-width="3"/>
     <polygon points="170,40 161,35 161,45" fill="var(--ok)"/>
     <text x="150" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ok)">Mismo sentido (sin invadir contrario) = SÍ</text>`
  ),
  9: wrap(
    'Peligro y velocidad en el mismo poste',
    `<line x1="68" y1="12" x2="68" y2="104" stroke="var(--border-strong)" stroke-width="4"/>
     <polygon points="68,12 96,54 40,54" fill="#ffffff" stroke="#e11d48" stroke-width="4.5"/>
     <text x="68" y="48" text-anchor="middle" font-size="16" font-weight="800" fill="#111827">!</text>
     <circle cx="68" cy="78" r="19" fill="#ffffff" stroke="#e11d48" stroke-width="4.5"/>
     <text x="68" y="83" text-anchor="middle" font-size="12" font-weight="800" fill="#111827">50</text>
     <path d="M108,58 L138,58" stroke="var(--accent)" stroke-width="2.5"/>
     <polygon points="140,58 132,53 132,63" fill="var(--accent)"/>
     <rect x="148" y="20" width="134" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
     <text x="215" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ok)">Velocidad: SÍ termina</text>
     <rect x="148" y="64" width="134" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
     <text x="215" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger)">Adelantar: NO termina</text>`
  ),
  10: wrap(
    'Siglas ADAS: W avisa, A interviene, B frena',
    `<rect x="16" y="24" width="84" height="68" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
     <text x="58" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="var(--warn)">W</text>
     <text x="58" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Warning: avisa</text>
     <text x="58" y="84" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">LDW · ADDW</text>
     <rect x="108" y="24" width="84" height="68" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="150" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="var(--accent)">A</text>
     <text x="150" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Assist: corrige</text>
     <text x="150" y="84" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">LKA · ISA</text>
     <rect x="200" y="24" width="84" height="68" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/>
     <text x="242" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="var(--danger)">B</text>
     <text x="242" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">Brake: frena</text>
     <text x="242" y="84" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">AEB</text>`
  ),
  11: wrap(
    'Colores carreteras autonómicas: Naranja, Marrón, Amarillo',
    `<rect x="18" y="26" width="80" height="44" rx="7" fill="#ea580c"/>
     <text x="58" y="53" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">1.ª</text>
     <text x="58" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Naranja (S-430)</text>
     <rect x="110" y="26" width="80" height="44" rx="7" fill="#78350f"/>
     <text x="150" y="53" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">2.ª</text>
     <text x="150" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Marrón (S-440)</text>
     <rect x="202" y="26" width="80" height="44" rx="7" fill="#eab308"/>
     <text x="242" y="53" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">3.ª</text>
     <text x="242" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Amarillo (S-450)</text>`
  ),
  12: wrap(
    'Silbato del agente: toques cortos parar, largo seguir',
    `<rect x="18" y="20" width="124" height="76" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/>
     <rect x="34" y="42" width="18" height="14" rx="3" fill="var(--danger)"/>
     <rect x="60" y="42" width="18" height="14" rx="3" fill="var(--danger)"/>
     <rect x="86" y="42" width="18" height="14" rx="3" fill="var(--danger)"/>
     <rect x="112" y="42" width="14" height="14" rx="3" fill="var(--danger)"/>
     <text x="80" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="var(--danger)">CORTOS = ¡PARA!</text>
     <rect x="158" y="20" width="124" height="76" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
     <rect x="174" y="42" width="92" height="14" rx="4" fill="var(--ok)"/>
     <text x="220" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">LARGO = ¡SIGUE!</text>`
  ),
  13: wrap(
    'Filtro anti-absolutismos: desconfía de siempre y nunca',
    `<rect x="20" y="18" width="260" height="80" rx="10" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.8"/>
     <text x="150" y="41" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn)">¡ALERTA DE PALABRA TRAMPA!</text>
     <rect x="34" y="54" width="66" height="26" rx="13" fill="var(--danger-soft)"/>
     <text x="67" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger)">siempre</text>
     <rect x="117" y="54" width="66" height="26" rx="13" fill="var(--danger-soft)"/>
     <text x="150" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger)">nunca</text>
     <rect x="200" y="54" width="66" height="26" rx="13" fill="var(--danger-soft)"/>
     <text x="233" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger)">todos</text>`
  ),
  14: wrap(
    'Quincenas de estacionamiento cambian a las 09:00',
    `<circle cx="58" cy="58" r="29" fill="var(--surface)" stroke="var(--accent)" stroke-width="3"/>
     <line x1="58" y1="58" x2="58" y2="38" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
     <line x1="58" y1="58" x2="39" y2="58" stroke="var(--text)" stroke-width="3" stroke-linecap="round"/>
     <text x="58" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent)">09:00 h</text>
     <rect x="108" y="20" width="174" height="32" rx="7" fill="var(--surface)" stroke="var(--border-strong)"/>
     <text x="195" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1–15: día 1 (09:00) → 16 (09:00)</text>
     <rect x="108" y="64" width="174" height="32" rx="7" fill="var(--surface)" stroke="var(--border-strong)"/>
     <text x="195" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">16–31: día 16 (09:00) → 1 (09:00)</text>`
  ),
  15: wrap(
    'Vado R-308e: prohibido estacionar, sí parada breve',
    `<rect x="28" y="18" width="66" height="80" rx="6" fill="#ffffff" stroke="#111827" stroke-width="2.5"/>
     <circle cx="61" cy="48" r="19" fill="#1d4ed8" stroke="#e11d48" stroke-width="5"/>
     <line x1="47" y1="34" x2="75" y2="62" stroke="#e11d48" stroke-width="5"/>
     <text x="61" y="87" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">VADO</text>
     <rect x="116" y="20" width="164" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
     <text x="198" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger)">✕ Estacionar PROHIBIDO</text>
     <rect x="116" y="64" width="164" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>
     <text x="198" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">✓ Parada &lt; 2 min dentro</text>`
  ),
  16: wrap(
    'Estrechamiento gran pendiente >= 7%: pasa el que sube',
    `<polygon points="36,92 264,92 264,26" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
     <text x="195" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent)">≥ 7 %</text>
     <path d="M84,64 L190,34" stroke="var(--ok)" stroke-width="4" stroke-linecap="round"/>
     <polygon points="194,33 182,31 186,41" fill="var(--ok)"/>
     <text x="116" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">1.º el que SUBE</text>`
  ),
  17: wrap(
    'Balizas paso a nivel en tercios frente a salida autopista en metros',
    `<rect x="18" y="20" width="124" height="76" rx="8" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>
     <text x="80" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Paso a nivel (P-10)</text>
     <text x="80" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--danger)">3/3 · 2/3 · 1/3</text>
     <text x="80" y="86" text-anchor="middle" font-size="9" fill="var(--text-muted)">Fracciones, NO metros</text>
     <rect x="158" y="20" width="124" height="76" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
     <text x="220" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Salida autopista</text>
     <text x="220" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent)">300 · 200 · 100</text>
     <text x="220" y="86" text-anchor="middle" font-size="9" fill="var(--text-muted)">Metros fijos (S-26)</text>`
  ),
  18: wrap(
    'Alcohol: aire espirado es la mitad de sangre',
    `<text x="150" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">AIRE (mg/l)  =  MITAD DE SANGRE (g/l)</text>
     <rect x="16" y="30" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
     <text x="58" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">General</text>
     <text x="58" y="69" text-anchor="middle" font-size="15" font-weight="800" fill="var(--accent)">0,25</text>
     <text x="58" y="87" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">0,50 sangre</text>
     <rect x="108" y="30" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.5"/>
     <text x="150" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Novel / Prof.</text>
     <text x="150" y="69" text-anchor="middle" font-size="15" font-weight="800" fill="var(--warn)">0,15</text>
     <text x="150" y="87" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">0,30 sangre</text>
     <rect x="200" y="30" width="84" height="68" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>
     <text x="242" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger)">Menores</text>
     <text x="242" y="69" text-anchor="middle" font-size="17" font-weight="800" fill="var(--danger)">0,0</text>
     <text x="242" y="87" text-anchor="middle" font-size="10" fill="var(--text-secondary)">siempre</text>`
  ),
  19: wrap(
    'Sobresaliente carga turismo: 10% divisible, 15% indivisible y V-20',
    `<rect x="34" y="46" width="110" height="36" rx="10" fill="var(--accent)"/>
     <circle cx="58" cy="84" r="9" fill="var(--text)"/>
     <circle cx="122" cy="84" r="9" fill="var(--text)"/>
     <rect x="144" y="54" width="66" height="14" rx="2" fill="var(--warn)"/>
     <rect x="214" y="44" width="34" height="34" rx="3" fill="#ffffff" stroke="#e11d48" stroke-width="4"/>
     <line x1="214" y1="44" x2="248" y2="78" stroke="#e11d48" stroke-width="4"/>
     <text x="231" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--danger)">V-20</text>
     <text x="177" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">10% div. · 15% indiv.</text>`
  ),
  20: wrap(
    'Permisos de remolque: B 3500, B-96 4250, B+E 7000 kg',
    `<rect x="16" y="24" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.6"/>
     <text x="58" y="49" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">B</text>
     <text x="58" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">3.500 kg</text>
     <text x="58" y="85" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">≤ 750 lig. libre</text>
     <rect x="108" y="24" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="150" y="49" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent)">B-96</text>
     <text x="150" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">4.250 kg</text>
     <text x="150" y="85" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">rem. &gt; 750 kg</text>
     <rect x="200" y="24" width="84" height="68" rx="8" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.6"/>
     <text x="242" y="49" text-anchor="middle" font-size="14" font-weight="800" fill="var(--warn)">B+E</text>
     <text x="242" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">7.000 kg</text>
     <text x="242" y="85" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">rem. ≤ 3.500 kg</text>`
  ),
  21: wrap(
    'Seguridad activa antes del choque, pasiva posterior',
    `<rect x="18" y="20" width="124" height="76" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="80" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent)">ACTIVA</text>
     <text x="80" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Antes del golpe</text>
     <text x="80" y="81" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">ABS · ESP · Luces</text>
     <rect x="158" y="20" width="124" height="76" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
     <text x="220" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">PASIVA</text>
     <text x="220" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Posterior al golpe</text>
     <text x="220" y="81" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Cinturón · Airbag</text>`
  ),
  22: wrap(
    'Pasillo de emergencia izquierda y derecha y baliza V-16',
    `<rect x="20" y="18" width="150" height="80" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
     <rect x="34" y="34" width="38" height="48" rx="6" fill="var(--accent)"/>
     <text x="53" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-contrast)">←</text>
     <rect x="118" y="34" width="38" height="48" rx="6" fill="var(--accent)"/>
     <text x="137" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-contrast)">→</text>
     <text x="95" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ok)">Pasillo central</text>
     <rect x="190" y="18" width="90" height="80" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
     <circle cx="235" cy="48" r="14" fill="var(--warn)"/>
     <text x="235" y="52" text-anchor="middle" font-size="9" font-weight="800" fill="#111827">V-16</text>
     <text x="235" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">DGT 3.0</text>`
  ),
  23: wrap(
    'Regla 4-2-1 para ITV en turismos particulares',
    `<text x="150" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">ITV TURISMOS: REGLA 4 — 2 — 1</text>
     <rect x="16" y="34" width="84" height="60" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
     <text x="58" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ok)">4</text>
     <text x="58" y="80" text-anchor="middle" font-size="9.5" fill="var(--text)">0–4 años exento</text>
     <rect x="108" y="34" width="84" height="60" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="150" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--accent)">2</text>
     <text x="150" y="80" text-anchor="middle" font-size="9.5" fill="var(--text)">4–10 años</text>
     <rect x="200" y="34" width="84" height="60" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
     <text x="242" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--warn)">1</text>
     <text x="242" y="80" text-anchor="middle" font-size="9.5" fill="var(--text)">&gt; 10 años</text>`
  ),
  24: wrap(
    'Marcha atrás máximo 15 metros y batería primero negativo',
    `<rect x="18" y="20" width="124" height="76" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>
     <text x="80" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Marcha atrás</text>
     <text x="80" y="70" text-anchor="middle" font-size="18" font-weight="800" fill="var(--accent)">≤ 15 m</text>
     <text x="80" y="86" text-anchor="middle" font-size="9" fill="var(--text-muted)">Sin invadir cruce</text>
     <rect x="158" y="20" width="124" height="76" rx="8" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.6"/>
     <text x="220" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Quitar batería</text>
     <text x="220" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--danger)">1.º (−) masa</text>
     <text x="220" y="86" text-anchor="middle" font-size="9" fill="var(--text-muted)">Evita cortocircuito</text>`
  ),
};
