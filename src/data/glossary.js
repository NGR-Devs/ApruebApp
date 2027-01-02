import { escapeHtml } from '../ui/utils.js';

/**
 * Interactive beginner-friendly glossary of every acronym, rule, and technical
 * concept used across ApruebApp (Spain DGT / EU regulations, Dec 2026).
 */
export const GLOSSARY = [
  // Normativa y organismos
  {
    term: 'DGT',
    fullName: 'Dirección General de Tráfico',
    category: 'Normativa',
    icon: 'shield',
    shortDef: 'Organismo público español dependiente del Ministerio del Interior que regula el tráfico, expide permisos y realiza los exámenes teóricos y prácticos.',
    example: 'ApruebApp es independiente y no pertenece a la DGT.',
  },
  {
    term: 'BOE',
    fullName: 'Boletín Oficial del Estado',
    category: 'Normativa',
    icon: 'doc',
    shortDef: 'Diario oficial de España donde se publican las leyes y reales decretos para que entren en vigor legalmente.',
    example: 'El RD 518/2026 se publicó con referencia BOE-A-2026-13889.',
  },
  {
    term: 'DOUE',
    fullName: 'Diario Oficial de la Unión Europea',
    category: 'Normativa',
    icon: 'doc',
    shortDef: 'Publicación oficial donde aparecen las directivas y reglamentos europeos comunes a todos los países miembros.',
    example: 'La Directiva (UE) 2025/2205 se publicó en el DOUE el 5/11/2025.',
  },
  {
    term: 'RDL 6/2015',
    fullName: 'Real Decreto Legislativo 6/2015',
    category: 'Normativa',
    icon: 'doc',
    shortDef: 'Texto refundido de la Ley sobre Tráfico, Circulación de Vehículos a Motor y Seguridad Vial. Define infracciones, sanciones y el sistema de puntos.',
    example: 'Su Anexo II enumera las infracciones que restan 3, 4 o 6 puntos.',
  },
  {
    term: 'RGCir',
    fullName: 'Reglamento General de Circulación (RD 1428/2003)',
    category: 'Normativa',
    icon: 'road',
    shortDef: 'Norma principal que desarrolla las reglas de conducción: velocidades, alumbrado, señales, prioridades, carga y maniobras.',
    example: 'El Art. 15 RGCir regula cuánto puede sobresalir la carga.',
  },
  {
    term: 'RGCon',
    fullName: 'Reglamento General de Conductores (RD 818/2009)',
    category: 'Normativa',
    icon: 'graduation',
    shortDef: 'Reglamento que establece las clases de permisos (B, C, C+E…), edades mínimas, renovaciones y maniobras de examen.',
    example: 'El Anexo V recoge las maniobras G, I, K y M.',
  },
  {
    term: 'RGVeh',
    fullName: 'Reglamento General de Vehículos (RD 2822/1998)',
    category: 'Normativa',
    icon: 'car',
    shortDef: 'Regula requisitos técnicos, masas máximas, dimensiones, matrículas y placas «V» obligatorias en los vehículos.',
    example: 'El Anexo IX fija los 12 m máximos de un camión rígido.',
  },
  {
    term: 'RD 465/2025',
    fullName: 'Real Decreto 465/2025 (Catálogo de Señales)',
    category: 'Normativa',
    icon: 'sign',
    shortDef: 'Reforma oficial (BOE-A-2025-12199, vigente desde julio de 2025) que actualiza el catálogo de señales verticales, incorporando VMP, ZBE, P-24a (jabalíes) y pictogramas modernizados.',
    example: 'Crea señales como R-118 (prohibido VMP) y P-22b (ciclistas).',
  },
  {
    term: 'RD 518/2026',
    fullName: 'Real Decreto 518/2026 (Usuarios Vulnerables)',
    category: 'Normativa',
    icon: 'alert',
    shortDef: 'Reforma del RGCir en vigor desde el 1 de octubre de 2026 para proteger a peatones, ciclistas, motoristas y VMP.',
    example: 'Introduce -20 km/h al adelantar ciclistas fuera de poblado y casco bici sin excepciones.',
  },

  // Conceptos básicos de permisos y vía
  {
    term: 'Permiso por puntos',
    aliases: ['permiso por puntos'],
    fullName: 'Sistema de crédito de puntos del carnet',
    category: 'Conceptos base',
    icon: 'star',
    shortDef: 'En España cada conductor tiene un saldo de puntos (empieza con 8 si es novel; pasa a 12 tras 2 años sin multas con puntos y puede llegar a 15). Las infracciones graves o muy graves restan 2, 3, 4 o 6 puntos; si llegas a 0 pierdes temporalmente el permiso y debes hacer un curso y examen para recuperarlo.',
    example: 'Usar el móvil sujetándolo con la mano resta 6 puntos de golpe.',
  },
  {
    term: 'MMA',
    fullName: 'Masa Máxima Autorizada',
    category: 'Vehículo y carga',
    icon: 'truck',
    shortDef: 'Peso máximo legal (vehículo vacío + carga + ocupantes) con el que se permite circular por la vía pública según la ficha técnica.',
    example: 'Con el permiso B puedes conducir automóviles hasta 3.500 kg de MMA.',
  },
  {
    term: 'MMTA',
    fullName: 'Masa Máxima Técnicamente Admisible',
    category: 'Vehículo y carga',
    icon: 'wrench',
    shortDef: 'Peso máximo que la estructura del vehículo puede soportar por diseño del fabricante. La MMA nunca puede superar la MMTA.',
    example: 'Un camión puede tener MMTA 19 t pero estar matriculado con MMA 18 t.',
  },
  {
    term: 'Tara',
    aliases: ['tara'],
    fullName: 'Masa en vacío (Tara)',
    category: 'Vehículo y carga',
    icon: 'truck',
    shortDef: 'Peso del vehículo listo para circular (líquidos, herramienta, repuesto) sin conductor ni carga (nota: la «masa en orden de marcha» suele sumar 75 kg de conductor).',
    example: 'Carga útil = MMA − Tara.',
  },
  {
    term: 'Carga útil',
    aliases: ['carga útil', 'carga util'],
    fullName: 'Capacidad de carga disponible',
    category: 'Vehículo y carga',
    icon: 'box',
    shortDef: 'Peso máximo de mercancía/ocupantes que puedes transportar legalmente sin pasarte de la MMA.',
    example: 'Si MMA = 18.000 kg y Tara = 7.000 kg, la carga útil es 11.000 kg.',
  },
  {
    term: 'Calzada',
    aliases: ['calzada', 'calzadas', 'Calzadas'],
    fullName: 'Parte de la carretera destinada a vehículos',
    category: 'Conceptos base',
    icon: 'road',
    shortDef: 'Zona de la vía asfaltada destinada a la circulación de vehículos. Puede dividirse en uno o varios carriles mediante marcas viales.',
    example: 'No incluye ni las aceras ni el arcén.',
  },
  {
    term: 'Arcén',
    aliases: ['arcén', 'arcen', 'Arcen', 'arcenes', 'Arcenes'],
    fullName: 'Franja lateral contigua a la calzada',
    category: 'Conceptos base',
    icon: 'road',
    shortDef: 'Franja longitudinal junto a la calzada reservada principalmente para emergencias y vehículos obligados a ir lentos (bicis, ciclomotores, PMR, especiales ≤3,5 t).',
    example: 'No puedes aparcar ni adelantar por el arcén con un turismo.',
  },
  {
    term: 'Travesía',
    aliases: ['travesía', 'travesia', 'travesías', 'travesias', 'Travesías'],
    fullName: 'Tramo de carretera que atraviesa un poblado',
    category: 'Conceptos base',
    icon: 'building',
    shortDef: 'Parte de una carretera interurbana que cruza por dentro de una población con edificaciones consolidadas. Su límite genérico es siempre 50 km/h.',
    example: 'Aunque tenga un solo carril por sentido, parte en 50 km/h (salvo señal distinta).',
  },
  {
    term: 'Plataforma única',
    aliases: ['plataforma única', 'plataforma unica'],
    fullName: 'Calle con acera y calzada al mismo nivel',
    category: 'Conceptos base',
    icon: 'pedestrian',
    shortDef: 'Vía urbana sin bordillo que separe acera y calzada; su límite genérico de velocidad es 20 km/h.',
    example: 'Frecuente en cascos históricos y calles residenciales.',
  },
  {
    term: 'VMP',
    fullName: 'Vehículo de Movilidad Personal',
    category: 'Vehículo y carga',
    icon: 'scooter',
    shortDef: 'Vehículo eléctrico de una o más ruedas con una sola plaza y velocidad por construcción entre 6 y 25 km/h (principalmente patinetes eléctricos).',
    example: 'Desde oct-2026: edad mínima 15 años, casco, registro y chaleco de noche.',
  },
  {
    term: 'VAO',
    fullName: 'Vehículo de Alta Ocupación',
    category: 'Circulación',
    icon: 'car',
    shortDef: 'Carril especial reservado a vehículos con un número mínimo de ocupantes (normalmente 2+), motos, autobuses, etiqueta 0 y vehículos con señal V-15.',
    example: 'Prohibido entrar con un turismo con remolque aunque vayan 4 personas.',
  },
  {
    term: 'PMR',
    fullName: 'Persona con Movilidad Reducida',
    category: 'Conceptos base',
    icon: 'heart',
    shortDef: 'Usuarios con discapacidad física o dificultad de desplazamiento que utilizan vehículos especiales o tarjetas de estacionamiento (señal V-15).',
    example: 'Un vehículo con V-15 puede circular por el carril VAO con un solo ocupante.',
  },

  // Documentación, medio ambiente y placas V
  {
    term: 'ITV',
    fullName: 'Inspección Técnica de Vehículos',
    category: 'Documentación',
    icon: 'wrench',
    shortDef: 'Revisión periódica obligatoria en estación autorizada para comprobar frenos, luces, neumáticos, dirección y emisiones.',
    example: 'Turismos: primera a los 4 años, luego cada 2 hasta los 10, después anual.',
  },
  {
    term: 'SOA',
    fullName: 'Seguro Obligatorio de Automóviles',
    category: 'Documentación',
    icon: 'shield',
    shortDef: 'Póliza mínima de responsabilidad civil que cubre los daños personales y materiales causados a terceros. No cubre los daños propios ni las lesiones del conductor culpable.',
    example: 'Sin SOA vigente no se puede circular ni siquiera tener el coche parado en la calle.',
  },
  {
    term: 'FIVA',
    fullName: 'Fichero Informativo de Vehículos Asegurados',
    category: 'Documentación',
    icon: 'doc',
    shortDef: 'Base de datos oficial del Consorcio de Compensación de Seguros que permite a los agentes comprobar telemáticamente si un coche tiene seguro.',
    example: 'Gracias a FIVA no es obligatorio llevar el recibo en papel dentro del coche.',
  },
  {
    term: 'ZBE',
    fullName: 'Zona de Bajas Emisiones',
    category: 'Documentación',
    icon: 'leaf',
    shortDef: 'Área urbana delimitada (señal R-120) donde los ayuntamientos restringen el acceso a vehículos más contaminantes según su etiqueta ambiental (0, ECO, C, B).',
    example: 'Obligatoria en municipios españoles de más de 50.000 habitantes.',
  },
  {
    term: 'SRI',
    fullName: 'Sistema de Retención Infantil',
    category: 'Seguridad',
    icon: 'heart',
    shortDef: 'Silla o elevador homologado adaptado a la altura/peso del menor. Obligatorio hasta 135 cm de estatura (recomendado hasta 150 cm).',
    example: 'A contramarcha en asiento delantero exige desactivar el airbag frontal.',
  },
  {
    term: 'V-16',
    fullName: 'Señal luminosa de peligro (baliza conectada)',
    category: 'Señales V',
    icon: 'alert',
    shortDef: 'Luz amarilla giratoria conectada a la plataforma DGT 3.0 que se coloca en el techo sin bajar del coche. Desde el 01/01/2026 sustituye definitivamente a los triángulos.',
    example: 'Guárdala siempre en la guantera para alcanzarla desde el asiento.',
  },
  {
    term: 'V-19',
    fullName: 'Distintivo de inspección ITV favorable',
    category: 'Señales V',
    icon: 'doc',
    shortDef: 'Pegatina de color que acredita haber superado la ITV y su mes/año de caducidad.',
    example: 'Se pega en la esquina superior derecha interior del parabrisas.',
  },
  {
    term: 'V-20',
    fullName: 'Panel para cargas que sobresalen',
    category: 'Señales V',
    icon: 'sign',
    shortDef: 'Placa cuadrada con franjas rojas y blancas diagonales que señaliza cargas sobresalientes por la parte trasera.',
    example: 'Si la carga ocupa todo el ancho, se ponen dos paneles formando una «V» invertida.',
  },
  {
    term: 'V-6',
    fullName: 'Placa de vehículo largo',
    category: 'Señales V',
    icon: 'trailer',
    shortDef: 'Placa amarilla reflectante con borde rojo que avisa de que el vehículo o conjunto supera los 12 metros de longitud.',
    example: 'Obligatoria en tráilers (16,50 m) y trenes de carretera (18,75 m).',
  },
  {
    term: 'V-13',
    fullName: 'Placa de conductor novel («L»)',
    category: 'Señales V',
    icon: 'graduation',
    shortDef: 'Placa verde con la letra «L» blanca que deben llevar los conductores durante su primer año tras sacar su primer permiso.',
    example: 'Se coloca en la luna trasera izquierda; el límite 0,15 de alcohol dura 2 años.',
  },
  {
    term: 'B96',
    fullName: 'Autorización B-96 (remolque hasta 4.250 kg)',
    category: 'Permisos',
    icon: 'car',
    shortDef: 'Ampliación del permiso B (solo prueba práctica de pista y circulación) para conjuntos entre 3.501 kg y 4.250 kg de MMA.',
    example: 'Para caravanas o remolques pesados que pasen de 3.500 kg pero no de 4.250 kg.',
  },
  {
    term: 'miDGT',
    fullName: 'Aplicación móvil oficial de la DGT',
    category: 'Documentación',
    icon: 'phone',
    shortDef: 'App oficial donde llevar el permiso de conducir y documentación del vehículo en formato digital. Solo es válida dentro de España.',
    example: 'Para viajar a otros países de la UE necesitarás el carnet físico hasta implantarse la Cartera Digital Europea.',
  },

  // Seguridad activa y ADAS
  {
    term: 'ADAS',
    fullName: 'Advanced Driver Assistance Systems',
    category: 'Seguridad y ADAS',
    icon: 'radar',
    shortDef: 'Sistemas avanzados de asistencia a la conducción obligatorios progresivamente en vehículos nuevos en la UE. Unos solo avisan y otros intervienen.',
    example: 'LDW solo avisa de salida de carril; LKA corrige suavemente el volante.',
  },
  {
    term: 'ABS',
    fullName: 'Anti-lock Braking System',
    category: 'Seguridad y ADAS',
    icon: 'disc',
    shortDef: 'Sistema antibloqueo de frenos que evita que las ruedas patinen fijas en una frenada fuerte, permitiéndote seguir girando el volante.',
    example: 'Con ABS pisa a fondo y no sueltes aunque vibre el pedal.',
  },
  {
    term: 'ASR',
    fullName: 'Anti-Slip Regulation (Control de tracción)',
    category: 'Seguridad y ADAS',
    icon: 'disc',
    shortDef: 'Evita que las ruedas motrices patinen en vacío al acelerar sobre firme mojado, nieve o grava (también llamado TCS).',
    example: 'Complementa al ABS al arrancar o acelerar.',
  },
  {
    term: 'ESP',
    fullName: 'Electronic Stability Program (ESC)',
    category: 'Seguridad y ADAS',
    icon: 'shield',
    shortDef: 'Control electrónico de estabilidad: frena ruedas de forma independiente para evitar derrapes o salidas de curva.',
    example: 'Muy eficaz ante volantazos imprevistos.',
  },
  {
    term: 'EBS',
    fullName: 'Electronic Braking System',
    category: 'Profesional C/C+E/CAP',
    icon: 'truck',
    shortDef: 'Sistema de frenado electrónico en camiones y tráilers que transmite la señal por cable más rápido que el aire, sincronizando tractora y remolque.',
    example: 'Acorta la distancia de frenada y reduce el riesgo de efecto tijera.',
  },
  {
    term: 'RSP',
    fullName: 'Roll Stability Program',
    category: 'Profesional C/C+E/CAP',
    icon: 'trailer',
    shortDef: 'Control antivuelco específico de semirremolques que detecta inclinación lateral excesiva en curva y frena selectivamente.',
    example: 'Imprescindible en cisternas y cargas altas.',
  },
  {
    term: 'LDW',
    fullName: 'Lane Departure Warning',
    category: 'Seguridad y ADAS',
    icon: 'radar',
    shortDef: 'Alerta de salida involuntaria de carril: SOLO avisa (pitido, luz o vibración) si pisas una línea sin intermitente.',
    example: 'La «W» de Warning significa aviso.',
  },
  {
    term: 'LKA',
    fullName: 'Lane Keeping Assist',
    category: 'Seguridad y ADAS',
    icon: 'radar',
    shortDef: 'Asistente de mantenimiento de carril: INTERVIENE corrigiendo suavemente la dirección para mantener el coche dentro del carril.',
    example: 'La «A» de Assist significa ayuda activa.',
  },
  {
    term: 'BSM',
    fullName: 'Blind Spot Monitor',
    category: 'Seguridad y ADAS',
    icon: 'radar',
    shortDef: 'Detector de ángulo muerto: SOLO avisa (testigo en espejo o sonido) cuando hay otro vehículo en el punto ciego lateral.',
    example: 'No actúa sobre el volante.',
  },
  {
    term: 'AEB',
    fullName: 'Autonomous Emergency Braking',
    category: 'Seguridad y ADAS',
    icon: 'alert',
    shortDef: 'Frenada autónoma de emergencia: alerta de colisión inminente y FRENA por sí solo si el conductor no reacciona.',
    example: 'La «B» es de Brake (freno).',
  },
  {
    term: 'ISA',
    fullName: 'Intelligent Speed Assistance',
    category: 'Seguridad y ADAS',
    icon: 'speed',
    shortDef: 'Asistente inteligente de velocidad que lee señales/GPS y avisa o ayuda a no sobrepasar el límite de la vía.',
    example: 'El conductor puede superarlo voluntariamente pisando firme el acelerador.',
  },
  {
    term: 'DDR',
    fullName: 'Driver Drowsiness Recognition',
    category: 'Seguridad y ADAS',
    icon: 'clock',
    shortDef: 'Detector de fatiga y somnolencia que analiza correcciones de volante o parpadeo y recomienda parar a descansar.',
    example: 'Suele ir acompañado de ADDW (detector de distracciones).',
  },
  {
    term: 'ADDW',
    fullName: 'Advanced Driver Distraction Warning',
    category: 'Seguridad y ADAS',
    icon: 'alert',
    shortDef: 'Sistema que avisa cuando la mirada del conductor se aparta demasiado tiempo de la carretera.',
    example: 'Complementa al DDR en vehículos de nueva homologación.',
  },
  {
    term: 'RCTA',
    fullName: 'Rear Cross Traffic Alert',
    category: 'Seguridad y ADAS',
    icon: 'radar',
    shortDef: 'Alerta de tráfico cruzado trasero al salir marcha atrás de un aparcamiento (habitualmente hasta unos 15 km/h).',
    example: 'Algunos modelos añaden frenada automática.',
  },
  {
    term: 'TPMS',
    fullName: 'Tyre Pressure Monitoring System',
    category: 'Seguridad y ADAS',
    icon: 'disc',
    shortDef: 'Monitor continuo de la presión de inflado de cada neumático; enciende un testigo en el cuadro si baja la presión.',
    example: 'Ahorra carburante y previene reventones.',
  },
  {
    term: 'EDR',
    fullName: 'Event Data Recorder',
    category: 'Seguridad y ADAS',
    icon: 'doc',
    shortDef: '«Caja negra» que registra de forma anónima datos técnicos (velocidad, frenada, cinturón, airbag) segundos antes y después de un choque.',
    example: 'Sirve para investigar accidentes.',
  },
  {
    term: 'ESS',
    fullName: 'Emergency Stop Signal',
    category: 'Seguridad y ADAS',
    icon: 'headlight',
    shortDef: 'Señal de frenada de emergencia que hace parpadear rápido las luces de freno ante una deceleración brusca.',
    example: 'Reduce colisiones por alcance.',
  },
  {
    term: 'PAS',
    fullName: 'Proteger · Avisar · Socorrer',
    category: 'Seguridad',
    icon: 'heart',
    shortDef: 'Orden obligatorio de actuación ante un accidente de tráfico: 1.º Proteger la zona, 2.º Avisar al 112 y 3.º Socorrer sin mover a los heridos.',
    example: 'Nunca quites el casco a un motorista salvo riesgo vital inminente.',
  },

  // Transporte profesional C, C+E y CAP
  {
    term: 'CAP',
    fullName: 'Certificado de Aptitud Profesional',
    category: 'Profesional C/C+E/CAP',
    icon: 'graduation',
    shortDef: 'Acreditación obligatoria para trabajar profesionalmente conduciendo camiones o autobuses. Inicial: 140 h (acelerado) o 280 h (ordinario) + examen. Renovación: 35 h cada 5 años sin examen.',
    example: 'Se refleja en el carnet o tarjeta con el código 95.',
  },
  {
    term: 'Código 95',
    fullName: 'Código armonizado UE del CAP',
    category: 'Profesional C/C+E/CAP',
    icon: 'doc',
    shortDef: 'Número impreso junto a la categoría C/C+E/D (o en la tarjeta CAP) que confirma que el conductor tiene su formación CAP al día y su fecha de caducidad.',
    example: 'Sin código 95 vigente no puedes conducir comercialmente.',
  },
  {
    term: 'ADR',
    fullName: 'Acuerdo sobre Mercancías Peligrosas por Carretera',
    category: 'Profesional C/C+E/CAP',
    icon: 'alert',
    shortDef: 'Normativa internacional que regula el transporte seguro de materias inflamables, tóxicas, corrosivas o explosivas (paneles naranjas y reducción de −10 km/h).',
    example: 'En el panel naranja, una «X» delante significa prohibido apagar con agua.',
  },
  {
    term: 'ATP',
    fullName: 'Acuerdo sobre Transportes de Mercancías Perecederas',
    category: 'Profesional C/C+E/CAP',
    icon: 'truck',
    shortDef: 'Norma que regula vehículos isotermos, refrigerantes y frigoríficos que mantienen la cadena de frío en alimentos.',
    example: 'FRC identifica un frigorífico reforzado de clase C (hasta −20 °C).',
  },
  {
    term: 'CMR',
    fullName: 'Convenio / Carta de porte internacional',
    category: 'Profesional C/C+E/CAP',
    icon: 'doc',
    shortDef: 'Documento contractual que ampara el transporte internacional de mercancías por carretera (suele expedirse en 3 copias originales).',
    example: 'Si la carga llega dañada, deben anotarse reservas por escrito en el CMR.',
  },
  {
    term: 'TIR',
    fullName: 'Transports Internationaux Routiers',
    category: 'Profesional C/C+E/CAP',
    icon: 'link',
    shortDef: 'Sistema aduanero de precintado que permite cruzar países en tránsito sin abrir la carga ni pagar aranceles en cada frontera intermedia.',
    example: 'Habitual en rutas hacia o desde países fuera de la Unión Europea.',
  },
  {
    term: 'NOx',
    fullName: 'Óxidos de nitrógeno',
    category: 'Profesional C/C+E/CAP',
    icon: 'leaf',
    shortDef: 'Gases contaminantes generados en la combustión diésel a alta temperatura. Los sistemas EGR y SCR (con AdBlue) los reducen drásticamente.',
    example: 'El AdBlue (urea al 32,5%) nunca se mezcla en el depósito de gasoil.',
  },
  {
    term: 'DPF',
    fullName: 'Diesel Particulate Filter (Filtro de partículas)',
    category: 'Profesional C/C+E/CAP',
    icon: 'leaf',
    shortDef: 'Filtro en el escape que atrapa hollín y partículas sólidas de la combustión diésel (también llamado FAP).',
    example: 'Regenera quemando el hollín acumulado a alta temperatura.',
  },
  {
    term: 'SCR',
    fullName: 'Selective Catalytic Reduction',
    category: 'Profesional C/C+E/CAP',
    icon: 'leaf',
    shortDef: 'Catalizador que inyecta AdBlue en los gases de escape para convertir los óxidos de nitrógeno (NOx) en nitrógeno y vapor de agua.',
    example: 'Obligatorio en la mayoría de camiones Euro VI.',
  },
  {
    term: 'Tacógrafo',
    aliases: ['tacógrafo', 'tacografo', 'Tacografo', 'Tacógrafo UE', 'tacógrafo UE', 'tacógrafo digital'],
    fullName: 'Aparato de control de tiempos de conducción y descanso (UE)',
    category: 'Profesional C/C+E/CAP',
    icon: 'clock',
    shortDef: 'Dispositivo electrónico obligatorio instalado en camiones de más de 3.500 kg de MMA y autobuses de más de 9 plazas que registra automáticamente la velocidad, la distancia recorrida y los tiempos de conducción, pausas, otros trabajos y descansos en la tarjeta personal del conductor (Reglamento CE 561/2006).',
    example: 'En controles en carretera se revisa el día en curso y los 56 días anteriores.',
  },
];

const GLOSSARY_BY_EXACT = new Map();
const GLOSSARY_BY_UPPER = new Map();
const GLOSSARY_BY_NORM = new Map();
const ALL_TOKENS = new Set();

function normalizeLookup(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

for (const g of GLOSSARY) {
  GLOSSARY_BY_EXACT.set(g.term, g);
  GLOSSARY_BY_UPPER.set(g.term.toUpperCase(), g);
  GLOSSARY_BY_NORM.set(normalizeLookup(g.term), g);
  ALL_TOKENS.add(g.term);
  for (const alias of g.aliases || []) {
    GLOSSARY_BY_EXACT.set(alias, g);
    GLOSSARY_BY_UPPER.set(alias.toUpperCase(), g);
    GLOSSARY_BY_NORM.set(normalizeLookup(alias), g);
    ALL_TOKENS.add(alias);
  }
}

// Longest tokens first so e.g. "Tacógrafo UE" matches before "Tacógrafo" and "RD 518/2026" before "RD"
const SORTED_MATCH_TOKENS = Array.from(ALL_TOKENS).sort((a, b) => b.length - a.length);

const ESCAPED_PATTERN = SORTED_MATCH_TOKENS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
// Keep case-sensitive ('gu') so uppercase acronyms like MMA/VMP/ABS never match lowercase Spanish words
const TERM_REGEX = new RegExp(`(?<![\\p{L}\\p{N}_/-])(${ESCAPED_PATTERN})(?![\\p{L}\\p{N}_/-])`, 'gu');

export function findGlossaryEntry(term) {
  if (!term) return null;
  const raw = String(term).trim();
  return (
    GLOSSARY_BY_EXACT.get(raw) ||
    GLOSSARY_BY_UPPER.get(raw.toUpperCase()) ||
    GLOSSARY_BY_NORM.get(normalizeLookup(raw)) ||
    null
  );
}

export function normalizeSearchText(value) {
  return normalizeLookup(value);
}

export function filterGlossary(query, list = GLOSSARY) {
  const normalized = normalizeSearchText(query);
  if (!normalized) return list;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return list.filter((g) => {
    const hay = normalizeSearchText(
      `${g.term} ${(g.aliases || []).join(' ')} ${g.fullName} ${g.shortDef} ${g.example || ''} ${g.category}`
    );
    return tokens.every((tok) => hay.includes(tok));
  });
}

/**
 * Escapes HTML safely and wraps recognized acronyms/terms (and word aliases like calzada/arcén)
 * in accessible clickable buttons that open the glossary definition modal.
 * Only wraps the first occurrence of each canonical term per text block to keep prose clean.
 */
export function enrichGlossaryTerms(plainText) {
  const safe = escapeHtml(plainText);
  const seen = new Set();
  return safe.replace(TERM_REGEX, (match) => {
    const entry = GLOSSARY_BY_EXACT.get(match) || GLOSSARY_BY_UPPER.get(match.toUpperCase());
    if (!entry || seen.has(entry.term)) return match;
    seen.add(entry.term);
    return `<button type="button" class="term-link" data-term="${escapeHtml(entry.term)}" title="Ver significado de ${escapeHtml(entry.term)}">${match}</button>`;
  });
}
