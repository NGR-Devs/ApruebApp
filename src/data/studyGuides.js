/**
 * Structured Spanish driving exam study guides (December 2026 verified edition).
 * Strictly study-focused: NO driving school directories, prices, or administrative fee tables.
 * All mnemonic tricks are written with 100% original wording.
 */

export const LEGAL_SOURCES = [
  {
    name: 'RDL 6/2015 — Ley sobre Tráfico, Circulación y Seguridad Vial',
    status: 'Vigente',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722',
    note: 'Régimen sancionador, permiso por puntos (Anexos II y IV) y normas generales.',
  },
  {
    name: 'RD 1428/2003 — Reglamento General de Circulación (RGCir)',
    status: 'Vigente (actualizado)',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514',
    note: 'Velocidades, alumbrado, señales, carga (Art. 15) y maniobras.',
  },
  {
    name: 'RD 518/2026, de 24 de junio — Reforma Usuarios Vulnerables',
    status: 'Vigente desde 01/10/2026',
    url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889',
    note: 'Adelantamiento a ciclistas (-20 km/h), casco sin excepciones, pasillo emergencia, VMP, fin de exenciones cinturón.',
  },
  {
    name: 'Nota oficial DGT sobre entrada en vigor RD 518/2026',
    status: 'Publicada 30/09/2026',
    url: 'https://www.dgt.es/comunicacion/notas-de-prensa/20260930-reforma-del-reglamento-de-circulacion-usuarios-vulnerables/',
    note: 'Casco y chaleco en uso profesional de bici/VMP/moto y equipamiento en interurbanas.',
  },
  {
    name: 'Directiva (UE) 2025/2205 — Permisos de conducción',
    status: 'DOUE 05/11/2025 · Transposición hasta 26/11/2028',
    url: 'https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=OJ:L_202502205',
    note: 'Permiso móvil europeo en la Cartera Digital UE, periodo de prueba armonizado y formación ADAS.',
  },
  {
    name: 'RD 818/2009 — Reglamento General de Conductores (RGCon)',
    status: 'Vigente',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481',
    note: 'Clases de permisos (B, C, C+E), vigencias y maniobras en circuito cerrado (Anexo V).',
  },
  {
    name: 'Reglamento (CE) 561/2006 — Tiempos de conducción y descanso',
    status: 'Vigente UE',
    url: 'https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32006R0561',
    note: 'Pausas (45 min o 15+30), límites 9/10 h, 56 h/sem, 90 h/2 sem y descansos.',
  },
];

export const REFORMS_2026 = [
  {
    title: 'Baliza V-16 conectada y geolocalizada',
    badge: 'Desde 01/01/2026',
    kind: 'Novedad obligatoria (RD 159/2021)',
    body: 'Sustituye definitivamente a los triángulos de emergencia en España. Debe estar homologada, conectada a DGT 3.0 y guardarse al alcance del conductor (guantera). No llevarla o usar una sin conectividad conlleva sanción. De noche en arcén se mantiene también la luz de posición.',
  },
  {
    title: 'Adelantar a ciclistas y vehículos en arcén',
    badge: 'RD 518/2026',
    kind: 'Se amplía y endurece (01/10/2026)',
    body: 'Se mantiene la separación lateral mínima de 1,5 m (dentro y fuera de poblado). Fuera de poblado, al adelantar ciclistas o rebasar vehículos averiados/asistencia en arcén, hay que reducir la velocidad al menos 20 km/h respecto al límite máximo de la vía y cambiar completamente de carril si hay dos o más por sentido. En ciudad: 5 m detrás de un ciclista.',
  },
  {
    title: 'Casco ciclista sin excepciones en interurbanas',
    badge: 'RD 518/2026',
    kind: 'Elimina excepciones (01/10/2026)',
    body: 'Desaparecen las antiguas exenciones por rampas ascendentes prolongadas o calor extremo. El casco homologado es obligatorio para ciclistas en todas las vías interurbanas.',
  },
  {
    title: 'Fin de exenciones al cinturón en poblado',
    badge: 'RD 518/2026',
    kind: 'Elimina excepciones (01/10/2026)',
    body: 'Taxistas, repartidores en trayectos cortos y profesores de autoescuela dejan de estar exentos en poblado. Solo siguen exentos: maniobras de marcha atrás o estacionamiento, certificado médico acreditado y servicios de urgencia en poblado.',
  },
  {
    title: 'Patinetes eléctricos (VMP) y uso profesional',
    badge: 'RD 518/2026',
    kind: 'Se refuerza (01/10/2026)',
    body: 'Edad mínima 15 años, casco obligatorio, chaleco reflectante de noche o con baja visibilidad, velocidad entre 6 y 25 km/h e inscripción en el Registro de VMP. Prohibido por aceras y vías interurbanas. En actividad profesional (bici, VMP, ciclomotor o moto): casco y chaleco reflectante siempre.',
  },
  {
    title: 'Equipamiento de motoristas y arcén en atascos',
    badge: 'RD 518/2026',
    kind: 'Novedad (01/10/2026)',
    body: 'En vías interurbanas, los motoristas deben llevar guantes de protección y calzado cerrado junto con el casco. En atascos, las motos solo pueden circular por el arcén cuando el tramo esté expresamente señalizado, máximo 30 km/h y respetando a quienes están obligados a usar el arcén.',
  },
  {
    title: 'Pasillo de emergencia, línea continua y pasos',
    badge: 'RD 518/2026',
    kind: 'Novedad (01/10/2026)',
    body: 'Pasillo de emergencia obligatorio en retenciones: en 2 carriles, se abre por el centro; en 3 o más, el izquierdo se pega a la mediana y los demás a la derecha. Se permite pisar línea continua para adelantar vehículos especiales ≤ 3.500 kg. Prohibido adelantar en pasos de peatones sin excepciones.',
  },
  {
    title: 'Tasas de alcoholemia vigentes (y borrador)',
    badge: 'Estado dic-2026',
    kind: 'Sin cambio aprobado',
    body: 'En examen siguen vigentes: 0,25 mg/l aire (0,50 g/l sangre) general; 0,15 mg/l aire (0,30 g/l sangre) noveles (2 primeros años) y profesionales; y 0,0 para menores de edad. La propuesta de rebaja general a 0,10 mg/l (0,20 g/l sangre) continúa en fase de borrador sin entrada en vigor.',
  },
];

export const SPEED_MATRIX = [
  { group: 'Turismos, motos, pick-up, autocaravanas ≤ 3,5 t', autopista: '120 km/h', convencional: '90 km/h', minima: '60 / 45 km/h' },
  { group: 'Autobuses, derivados de turismo, mixtos adaptables', autopista: '100 km/h', convencional: '90 km/h', minima: '60 / 45 km/h' },
  { group: 'Camiones, furgonetas, autocaravanas > 3,5 t, articulados y con remolque', autopista: '90 km/h', convencional: '80 km/h', minima: '60 / 40 km/h' },
  { group: 'Vehículos con mercancías peligrosas (ADR)', autopista: '−10 km/h', convencional: '−10 km/h', minima: 'También en poblado' },
  { group: 'Cuadriciclo NO ligero', autopista: 'Prohibido*', convencional: '70 km/h', minima: '35 km/h' },
  { group: 'Ciclomotor / cuadriciclo ligero', autopista: 'Prohibido', convencional: '45 km/h', minima: '22,5 km/h' },
  { group: 'Ciudad: plataforma única (acera = calzada)', autopista: '—', convencional: '20 km/h', minima: '—' },
  { group: 'Ciudad: 1 carril utilizable por sentido', autopista: '—', convencional: '30 km/h', minima: 'Carril reservado no cuenta' },
  { group: 'Ciudad: 2+ carriles utilizables / travesías', autopista: '—', convencional: '50 km/h', minima: '—' },
  { group: 'Autopista / autovía dentro de poblado', autopista: '80 km/h', convencional: '—', minima: 'Salvo señal específica' },
];

export const POINTS_TABLE = {
  progression: [
    'Inicio (novel o recuperación total): 8 puntos',
    'Tras 2 años sin infracciones que resten: 12 puntos (saldo general)',
    'Tras otros 3 años limpios: 14 puntos (+2)',
    'Tras otros 3 años limpios (8 años desde novel): 15 puntos (máximo)',
    'Tope diario por acumulación: 8 puntos/día (salvo infracciones muy graves)',
    'Recuperación parcial: curso de 10 h sin examen → hasta +4 puntos (cada 2 años; 1 año prof.)',
    'Recuperación total (0 puntos): 6 meses sin conducir (3 prof.), curso 20 h + examen → 8 puntos',
  ],
  infractions: [
    { pts: '6 puntos', items: 'Alcohol > 0,50 mg/l (o > 0,30 noveles/prof.) · Drogas · Negativa a pruebas · Conducción temeraria o sentido contrario · Móvil sujetado con la mano · Arrojar objetos peligrosos · Adelantar poniendo en riesgo a ciclistas (o sin 1,5 m) · Inhibidores de radar' },
    { pts: '4 puntos', items: 'Alcohol 0,26–0,50 mg/l (o 0,16–0,30 noveles/prof.) · Sin cinturón, SRI o casco · Saltarse STOP, ceda o semáforo en rojo · No respetar distancia de seguridad · Adelantamiento indebido · Marcha atrás en autopista' },
    { pts: '3 puntos', items: 'Cambio de sentido prohibido · Usar auriculares o cascos de audio · Llevar detectores de radar' },
    { pts: 'Exceso velocidad', items: 'Tabla específica del Anexo IV RDL 6/2015: según límite y exceso, pérdida de 2, 4 o 6 puntos (y multa de 100 a 600 €).' },
  ],
};

export const ITV_ZBE_DIGITAL = [
  {
    title: 'Periodicidad ITV — Turismos particulares',
    body: 'Hasta 4 años: exento · De 4 a 10 años: cada 2 años · Más de 10 años: anual. Pegatina V-19 en ángulo superior derecho interior del parabrisas.',
  },
  {
    title: 'Resultado ITV',
    body: 'Favorable: circula normal · Desfavorable: solo taller ↔ ITV (máx. 2 meses) · Negativa: prohibido circular por sus medios (solo grúa).',
  },
  {
    title: 'ITV — Camiones y remolques > 3.500 kg',
    body: 'Hasta 10 años: anual · A partir de 10 años: cada 6 meses (semestral).',
  },
  {
    title: 'Seguro Obligatorio (SOA)',
    body: 'Cubre responsabilidad civil frente a terceros (daños materiales y lesiones de terceros y ocupantes). NO cubre daños materiales propios ni lesiones del conductor culpable. El recibo en papel no es obligatorio (consulta FIVA).',
  },
  {
    title: 'Etiquetas ambientales y ZBE (señal R-120)',
    body: '0 (Azul): eléctricos puros, pila combustible y PHEV ≥ 40 km · ECO (Verde/Azul): híbridos no enchufables, PHEV < 40 km y gas (GLP/GNC) · C (Verde): gasolina Euro 4+ / diésel Euro 6+ · B (Amarilla): gasolina Euro 3 / diésel Euro 4–5.',
  },
  {
    title: 'Permiso móvil UE vs. miDGT (Dir. UE 2025/2205)',
    body: 'Hoy la app miDGT solo tiene validez dentro de España. La Directiva (UE) 2025/2205 (publicada el 05/11/2025; transposición límite 26/11/2028) introduce el permiso móvil europeo integrado en la Cartera Digital Europea de Identidad (válido en toda la UE), periodo de prueba armonizado de al menos 2 años y formación ADAS.',
  },
];

export const ADAS_GUIDE = [
  { code: 'LDW', type: 'Solo avisa', desc: 'Alerta de salida involuntaria de carril (vibración, sonido o testigo).' },
  { code: 'LKA', type: 'Interviene', desc: 'Mantenimiento de carril: corrige suavemente la dirección.' },
  { code: 'BSM', type: 'Solo avisa', desc: 'Control de ángulo muerto mediante luz en espejo o aviso sonoro.' },
  { code: 'AEB', type: 'Interviene', desc: 'Frenada autónoma de emergencia ante colisión inminente.' },
  { code: 'ISA', type: 'Avisa / Asiste', desc: 'Asistente inteligente de velocidad según señalización y mapa.' },
  { code: 'DDR / ADDW', type: 'Solo avisa', desc: 'Detección de somnolencia/fatiga (DDR) y distracciones (ADDW).' },
  { code: 'RCTA', type: 'Avisa / Frena', desc: 'Alerta de tráfico cruzado trasero al salir marcha atrás (baja velocidad).' },
  { code: 'ESS', type: 'Solo avisa', desc: 'Parpadeo rápido de luces de freno ante frenada fuerte.' },
  { code: 'TPMS', type: 'Solo avisa', desc: 'Vigilancia de presión de los neumáticos en tiempo real.' },
  { code: 'EDR', type: 'Registra', desc: 'Registrador de datos de eventos («caja negra» antes y después de colisión).' },
];

/**
 * 13 original anti-trap memory tricks rewritten from scratch.
 */
export const ORIGINAL_TRICKS = [
  { n: 1, title: 'T-A / C-D con alcohol, sueño o fatiga', rule: 'El Tiempo de reacción siempre Aumenta (tardas más) y la Capacidad de reacción siempre Disminuye (respondes peor).' },
  { n: 2, title: 'Escalera interurbana 120 / 100 / 90', rule: 'Turismo/moto/pick-up: 120-90 · Bus/mixto/derivado: 100-90 · Camión/furgoneta/cualquier remolque: 90-80.' },
  { n: 3, title: 'El «MUY» en la antiniebla trasera', rule: 'Niebla espesa, nieve fuerte, humo o polvo activan la trasera; con lluvia solo es obligatoria si es lluvia MUY intensa.' },
  { n: 4, title: 'Círculo rojo amplio vs. azul concreto', rule: 'Con el mismo pictograma, la prohibición roja abarca al grupo amplio (todos los agrícolas/motor); la obligación azul al subgrupo (tractores/automóviles).' },
  { n: 5, title: 'Cifra sola vs. camión dibujado', rule: 'Solo el peso en la señal limita la masa real en carga (báscula). Si incluye dibujo de camión, limita la MMA de los papeles aunque vayas vacío.' },
  { n: 6, title: 'Regla urbana 20 / 30 / 50 / 80', rule: 'Cuenta únicamente los carriles utilizables por turismos (bus-taxi y bici no suman). Travesías parten en 50; autopistas en poblado, 80.' },
  { n: 7, title: 'Amarillo intermitente deja vivo al STOP', rule: 'Un semáforo amarillo intermitente equivale a apagado: obedeces la señal vertical de STOP. Solo el verde fijo lo anula.' },
  { n: 8, title: 'La llave de no invadir sentido contrario', rule: 'En curvas o cambios de rasante sin visibilidad, adelantar sí se permite cuando los carriles permiten hacerlo sin invadir el sentido contrario.' },
  { n: 9, title: 'Peligro + velocidad en el mismo poste', rule: 'Al superar el tramo de peligro se acaba únicamente el límite de velocidad; prohibido adelantar y demás restricciones siguen vigentes.' },
  { n: 10, title: 'Clave de siglas ADAS: W vs. A', rule: 'La W (Warning: LDW, ADDW) advierte. La A (Assist: LKA) ayuda e interviene. AEB lleva B de Brake (frena). TPMS vigila Tu Presión.' },
  { n: 11, title: 'Colores de carreteras autonómicas (S-430/440/450)', rule: 'Referencia del catálogo RGCir: 1.º Naranja, 2.º Marrón, 3.º Amarillo. Aviso: puede variar según comunidad autónoma.' },
  { n: 12, title: 'Silbato del agente', rule: 'Toques cortos y repetidos = párate. Toque largo = continúa la marcha.' },
  { n: 13, title: 'Filtro anti-absolutismos', rule: 'Lee dos veces las opciones con «siempre», «nunca», «todos» o «en ningún caso», y comprueba si preguntan quién pasa primero o quién cede.' },
];

export const PRO_CARDS = {
  C: {
    title: 'Permiso C — Camión rígido > 3.500 kg',
    points: [
      'Ruta legal: B → C (21 años, o 18 años con CAP inicial ordinario de 280 h).',
      'Examen teórico específico: 20 preguntas, 3 opciones, 20 min, máx. 2 fallos.',
      'Circuito cerrado (Anexo V RGCon): maniobras G (marcha atrás recta y curva), I (estacionamiento en línea) y K (aproximación a muelle).',
      'Dimensiones: anchura 2,55 m (2,60 m frigo) · altura 4,00 m · longitud rígido 12,00 m.',
      'Velocidades: 90 autopista/autovía · 80 convencional (−10 km/h con ADR dentro y fuera de poblado).',
      'Distancias: 50 m fuera de poblado (>3.500 kg o >10 m) · 150 m o 6 s en túneles · Prohibido 3.er carril.',
      'ITV: anual hasta 10 años; cada 6 meses desde los 10 años. Tasa alcohol profesional: 0,15 mg/l aire.',
    ],
  },
  'C+E': {
    title: 'Permiso C+E — Tráiler y tren de carretera',
    points: [
      'Requisito previo: poseer permiso C en vigor.',
      'Examen teórico específico: 20 preguntas, 3 opciones, 20 min, máx. 2 fallos.',
      'Circuito cerrado (Anexo V RGCon): maniobras G (articulado), K (muelle) y M (acoplamiento/desacoplamiento).',
      'Desacoplar: inmovilizar y calzar → bajar patas → manguera ROJA (alimentación/frena) → manguera AMARILLA (servicio) → cable eléctrico → quinta rueda.',
      'Acoplar: altura plato ligeramente baja → verificar mordaza/pasador → conectar AMARILLA → ROJA → cable → recoger patas → prueba suave de tracción.',
      'Longitudes: articulado 16,50 m · tren de carretera 18,75 m · placa trasera V-6 obligatoria (>12 m).',
      'Seguridad: evitar efecto tijera (suavidad con retardador en mojado) y balanceo/látigo (soltar gas recto).',
    ],
  },
  CAP: {
    title: 'CAP Mercancías — Inicial y Renovación',
    points: [
      'CAP Inicial acelerado: 140 h (desde 21 años) · Ordinario: 280 h (permite C/C+E desde 18 años).',
      'Examen oficial: 100 preguntas (75 comunes + 25 específicas), 4 opciones, 120 min. Acierto +1 · Fallo −0,5 · En blanco 0 · Aprobado ≥ 50 puntos.',
      'Plazo: 1 año para aprobar tras acabar el curso. Código armonizado: 95.',
      'CAP Renovación (formación continua): curso obligatorio de 35 horas cada 5 años, SIN examen final.',
      'Paquete de Movilidad: en controles en ruta se exige el día en curso + 56 días anteriores. Descarga tarjeta: 28 días · camión: 90 días.',
      'Documentación específica: carta de porte CMR (internacional), ATP (perecederos, ej. FRC −20 °C), ADR (panel naranja: arriba peligro / abajo ONU).',
    ],
  },
};
