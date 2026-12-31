/**
 * Visual guide for DGT closed-circuit maneuvers (Anexo V RGCon · RD 818/2009).
 * Includes clean, lightweight inline SVG diagrams inspired by official DGT sheets.
 */

export const DGT_MANEUVERS = [
  {
    id: 'G',
    code: 'Maniobra G',
    group: 'B / C / C+E',
    title: 'Marcha atrás en recta y curva',
    dimensions: '10 m en recta · curva de 90° (radio 3,5 m) · 10 m de salida · anchura 3,50 m',
    summary: 'Retroceder en línea recta, tomar una curva de 90° sin subir ni rozar el bordillo y continuar en línea recta manteniendo el vehículo dentro del carril.',
    tips: [
      'Mantén una velocidad muy lenta controlando el embrague/freno.',
      'Inicia el giro cuando la rueda trasera se aproxime al vértice interior de la curva.',
      'No detengas el vehículo bruscamente ni subas a la acera o toques conos.',
    ],
    eliminatory: 'Subir una rueda al bordillo, derribar conos o no completar la trayectoria en el sentido marcado.',
    svg: `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobra G marcha atrás en recta y curva">
      <rect width="320" height="260" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <path d="M52,20 L52,152 Q52,226 126,226 L290,226" fill="none" stroke="#9aa5a0" stroke-width="58" stroke-linecap="butt"/>
      <path d="M52,20 L52,152 Q52,226 126,226 L290,226" fill="none" stroke="#d5ddd9" stroke-width="48" stroke-dasharray="10 8"/>
      <path d="M81,20 L81,152 Q81,197 126,197 L290,197" fill="none" stroke="#6d7873" stroke-width="6"/>
      <rect x="40" y="28" width="24" height="44" rx="7" fill="#e5a922" stroke="#5b430a" stroke-width="2"/>
      <rect x="44" y="38" width="16" height="9" rx="2" fill="#2c3e50"/>
      <rect x="232" y="156" width="44" height="24" rx="7" fill="#e5a922" stroke="#5b430a" stroke-width="2"/>
      <rect x="257" y="160" width="9" height="16" rx="2" fill="#2c3e50"/>
      <path d="M52,78 L52,140 Q52,168 80,168 L220,168" fill="none" stroke="#0f6e6e" stroke-width="3.5" stroke-dasharray="6 4"/>
      <polygon points="222,168 212,162 212,174" fill="#0f6e6e"/>
      <text x="95" y="95" font-size="11" font-weight="700" fill="#2b3a36">10 m</text>
      <text x="195" y="190" font-size="11" font-weight="700" fill="#2b3a36">10 m</text>
      <text x="92" y="182" font-size="10" font-weight="700" fill="#0f6e6e">90° · R 3,5 m</text>
      <text x="278" y="220" font-size="10" fill="#2b3a36">3,50 m</text>
    </svg>`,
  },
  {
    id: 'I',
    code: 'Maniobra I',
    group: 'B / C / C+E',
    title: 'Estacionamiento en línea y salida',
    dimensions: 'Hueco limitado entre dos referencias · paralelismo al bordillo · máx. 3 movimientos',
    summary: 'Estacionar el vehículo en línea (paralelo al bordillo) en un espacio delimitado por dos vehículos o vallas y salir posteriormente.',
    tips: [
      'Alinea el eje trasero con el vehículo/marca de referencia antes de girar.',
      'Mantén una distancia lateral correcta respecto al bordillo (≤ 0,30 m en B).',
      'Señaliza siempre con intermitentes tanto al aparcar como al salir.',
    ],
    eliminatory: 'Golpear vallas o conos, subir al bordillo o exceder el número máximo de maniobras.',
    svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobra I estacionamiento en línea">
      <rect width="320" height="180" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <rect x="20" y="132" width="280" height="12" rx="3" fill="#6d7873"/>
      <rect x="34" y="96" width="58" height="30" rx="6" fill="#7c8b86"/>
      <rect x="228" y="96" width="58" height="30" rx="6" fill="#7c8b86"/>
      <rect x="128" y="96" width="60" height="30" rx="7" fill="#e5a922" stroke="#5b430a" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="215" y="42" width="58" height="28" rx="7" fill="#0f6e6e"/>
      <path d="M210,56 Q168,56 158,92" fill="none" stroke="#0f6e6e" stroke-width="3" stroke-dasharray="5 4"/>
      <polygon points="157,96 152,85 164,87" fill="#0f6e6e"/>
      <text x="115" y="160" font-size="11" font-weight="700" fill="#2b3a36">Hueco delimitado</text>
      <text x="108" y="34" font-size="10" font-weight="700" fill="#0f6e6e">Entrada marcha atrás</text>
    </svg>`,
  },
  {
    id: 'K',
    code: 'Maniobra K',
    group: 'C / C+E',
    title: 'Estacionamiento seguro para carga/descarga',
    dimensions: 'Aproximación marcha atrás hacia muelle o plataforma · distancia ≤ 0,60 m',
    summary: 'Situar la parte trasera del camión o conjunto alineada perpendicularmente frente a una plataforma o rampa de carga, dejándola centrada y paralela.',
    tips: [
      'Observa ambos espejos retrovisores de forma alterna para centrar la caja.',
      'Mantén la trayectoria recta en el tramo final para que la plataforma quede cuadrada.',
      'Detén el vehículo sin golpear el muelle de carga y asegura el freno de estacionamiento.',
    ],
    eliminatory: 'Chocar violentamente con la plataforma, dejar el vehículo excesivamente separado o torcido.',
    svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobra K rampa de carga">
      <rect width="320" height="180" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <rect x="245" y="35" width="46" height="110" rx="4" fill="#6d7873"/>
      <text x="268" y="94" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" transform="rotate(-90 268 94)">RAMPA / MUELLE</text>
      <line x1="20" y1="62" x2="245" y2="62" stroke="#9aa5a0" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="20" y1="118" x2="245" y2="118" stroke="#9aa5a0" stroke-width="2" stroke-dasharray="6 5"/>
      <rect x="40" y="72" width="110" height="36" rx="5" fill="#0f6e6e"/>
      <rect x="150" y="74" width="26" height="32" rx="4" fill="#e5a922"/>
      <path d="M190,90 L236,90" fill="none" stroke="#0f6e6e" stroke-width="3.5"/>
      <polygon points="240,90 230,84 230,96" fill="#0f6e6e"/>
      <text x="195" y="136" font-size="10" font-weight="700" fill="#2b3a36">≤ 0,60 m del muelle</text>
    </svg>`,
  },
  {
    id: 'M',
    code: 'Maniobra M',
    group: 'C+E / B+E',
    title: 'Acoplamiento y desacoplamiento del remolque',
    dimensions: 'Orden estricto de seguridad: patas, mangueras de aire y quinta rueda/enganche',
    summary: 'Separar y volver a enganchar el semirremolque o remolque siguiendo la secuencia reglamentaria de inmovilización, desconexión y verificación.',
    tips: [
      'Al desacoplar: freno de mano → calzos → mangueras (amarilla luego roja) y eléctrico → bajar patas → liberar quinta rueda.',
      'Al acoplar: centrar y enganchar → comprobar cierre del pestillo → recoger patas → conectar mangueras (roja luego amarilla) y luces → retirar calzos.',
    ],
    eliminatory: 'Olvidar inmovilizar el remolque, conectar/desconectar en orden peligroso o no verificar el bloqueo.',
    svg: `<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobra M enganche y desenganche">
      <rect width="320" height="160" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <rect x="28" y="42" width="136" height="48" rx="4" fill="#0f6e6e"/>
      <line x1="138" y1="90" x2="138" y2="118" stroke="#2b3a36" stroke-width="4"/>
      <rect x="130" y="114" width="16" height="6" fill="#2b3a36"/>
      <circle cx="58" cy="100" r="11" fill="#2b3a36"/>
      <circle cx="84" cy="100" r="11" fill="#2b3a36"/>
      <rect x="196" y="54" width="76" height="36" rx="6" fill="#e5a922" stroke="#5b430a" stroke-width="2"/>
      <circle cx="218" cy="100" r="11" fill="#2b3a36"/>
      <circle cx="254" cy="100" r="11" fill="#2b3a36"/>
      <path d="M192,72 L168,72" fill="none" stroke="#c0392b" stroke-width="3"/>
      <polygon points="166,72 175,67 175,77" fill="#c0392b"/>
      <text x="160" y="140" font-size="11" font-weight="700" fill="#2b3a36" text-anchor="middle">1. Calzos/Patas · 2. Mangueras (R/A) · 3. Cierre y luces</text>
    </svg>`,
  },
  {
    id: 'A-B',
    code: 'Maniobras A y B',
    group: 'AM / A1 / A2 / A',
    title: 'Zigzag entre jalones y franja de anchura limitada',
    dimensions: 'Franja de 0,25 m × 6 m · 5 jalones alternos a ritmo lento',
    summary: 'Prueba de equilibrio a baja velocidad: pasar entre jalones sin poner el pie en el suelo y recorrer la franja estrecha sin salirse.',
    tips: [
      'Mira al frente (no al suelo ni a la rueda delantera) para estabilizar la moto.',
      'Mantén ligera tensión con el freno trasero y el embrague en punto de fricción.',
    ],
    eliminatory: 'Apoyar el pie en el suelo, salirse de las líneas o derribar jalones.',
    svg: `<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobras A y B moto">
      <rect width="320" height="140" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <rect x="24" y="64" width="110" height="14" rx="2" fill="#d5ddd9" stroke="#6d7873" stroke-width="1.5"/>
      <circle cx="170" cy="54" r="6" fill="#e74c3c"/>
      <circle cx="205" cy="88" r="6" fill="#e74c3c"/>
      <circle cx="240" cy="54" r="6" fill="#e74c3c"/>
      <circle cx="275" cy="88" r="6" fill="#e74c3c"/>
      <path d="M26,71 L138,71 Q170,71 178,42 Q195,98 214,98 Q232,42 250,42 Q266,98 296,71" fill="none" stroke="#0f6e6e" stroke-width="3"/>
      <text x="79" y="102" font-size="10" font-weight="700" fill="#2b3a36" text-anchor="middle">Franja 0,25 m</text>
      <text x="225" y="122" font-size="10" font-weight="700" fill="#0f6e6e" text-anchor="middle">Zigzag lento (A)</text>
    </svg>`,
  },
  {
    id: 'C-F',
    code: 'Maniobras C, D, E y F',
    group: 'A1 / A2 / A',
    title: 'Circuito de velocidad (≤ 25 s) y frenada de emergencia',
    dimensions: 'Slalom de conos + obstáculo + aceleración/frenado controlado (máx. 25 s)',
    summary: 'Prueba cronometrada que evalúa agilidad, esquiva de obstáculo y capacidad de frenado de emergencia a mínimo 50 km/h (A1/A2/A).',
    tips: [
      'Acompaña el slalom con la mirada y el contramanillar suave.',
      'En la frenada de emergencia, dosifica ambos frenos progresivamente sin bloquear ruedas.',
    ],
    eliminatory: 'Superar el tiempo límite (25 s), derribar conos o bloquear/derrapar causando caída.',
    svg: `<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema Maniobras C a F circuito rápido moto">
      <rect width="320" height="140" rx="12" fill="var(--bg-soft, #f6f8f7)"/>
      <circle cx="52" cy="70" r="6" fill="#e5a922"/>
      <circle cx="96" cy="70" r="6" fill="#e5a922"/>
      <circle cx="140" cy="70" r="6" fill="#e5a922"/>
      <path d="M22,70 Q36,42 52,42 Q74,98 96,98 Q118,42 140,42 L205,42 Q220,70 238,70 L288,70" fill="none" stroke="#0f6e6e" stroke-width="3"/>
      <rect x="200" y="58" width="12" height="24" rx="2" fill="#e74c3c"/>
      <rect x="266" y="54" width="32" height="32" rx="4" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="96" y="120" font-size="10" font-weight="700" fill="#2b3a36" text-anchor="middle">Slalom conos (C)</text>
      <text x="206" y="120" font-size="10" font-weight="700" fill="#e74c3c" text-anchor="middle">Esquiva (D)</text>
      <text x="282" y="120" font-size="10" font-weight="700" fill="#c0392b" text-anchor="middle">Frenado (F)</text>
    </svg>`,
  },
];
