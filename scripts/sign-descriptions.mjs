/**
 * Curated, legally accurate and exam-focused Spanish explanations for DGT / RD 465/2025 signs.
 * Overrides Wikipedia <gallery> stubs (where only the title is listed), short descriptions,
 * and known Wikipedia typos (e.g., P-16b labeled "Bajada", R-407b/R-410 mismatches).
 */

export const SIGN_OVERRIDES = {
  // --- Peligro (P) fixes ---
  'P-16a': {
    nombre: 'Bajada con fuerte pendiente',
    descripcion:
      'Advierte de un tramo de vía con fuerte pendiente descendente (el porcentaje indica el desnivel). Conviene reducir marcha para usar el freno motor y evitar sobrecalentar los frenos.',
  },
  'P-16b': {
    nombre: 'Subida con fuerte pendiente',
    descripcion:
      'Advierte de un tramo de vía con fuerte pendiente ascendente (el porcentaje indica el desnivel). En estrechamientos sin señalizar con pendiente del 7 % o más, tiene prioridad el vehículo que sube.',
  },

  // --- Prohibición de entrada (R-100..R-120) ---
  'R-100': {
    nombre: 'Circulación prohibida',
    descripcion:
      'Prohíbe la circulación en ambos sentidos a toda clase de vehículos (de motor y sin motor). Se diferencia de la R-101 porque por este tramo tampoco pueden salir vehículos en sentido contrario.',
  },
  'R-101': {
    nombre: 'Entrada prohibida',
    descripcion:
      'Prohíbe el acceso por el sentido en el que está colocada a toda clase de vehículos, incluidos ciclos y VMP. A diferencia de la R-100, sí pueden circular vehículos que salgan en sentido contrario.',
  },
  'R-102': {
    nombre: 'Entrada prohibida a vehículos de motor',
    descripcion:
      'Prohíbe el acceso a todos los vehículos de motor (turismos, camiones, autobuses y motocicletas). Clave de examen: NO afecta a ciclomotores, ciclos ni vehículos de tracción animal, ya que no son vehículos de motor.',
  },
  'R-103': {
    nombre: 'Entrada prohibida a vehículos de motor, excepto motocicletas de dos ruedas',
    descripcion:
      'Prohíbe el acceso a los vehículos de motor, excepto motocicletas de dos ruedas sin sidecar y vehículos de tres ruedas asimilados a motocicletas. Tampoco prohíbe el paso a ciclomotores ni bicicletas.',
  },
  'R-104': {
    nombre: 'Entrada prohibida a motocicletas',
    descripcion:
      'Prohíbe el acceso a motocicletas y vehículos de tres ruedas asimilados a motocicletas. No afecta a ciclomotores, bicicletas ni turismos.',
  },
  'R-105': {
    nombre: 'Entrada prohibida a ciclomotores',
    descripcion:
      'Prohíbe el acceso a ciclomotores de dos, tres y cuatro ruedas (cuadriciclos ligeros) y a vehículos para personas de movilidad reducida (PMR). No prohíbe el paso a motocicletas ni bicicletas.',
  },
  'R-106': {
    nombre: 'Entrada prohibida a vehículos destinados al transporte de mercancías',
    descripcion:
      'Prohíbe el acceso a vehículos destinados al transporte de mercancías, es decir, camiones y furgones, con independencia de su MMA o de si circulan cargados o en vacío.',
  },
  'R-107': {
    nombre: 'Entrada prohibida a vehículos de mercancías con mayor MMA de la indicada',
    descripcion:
      'Prohíbe el acceso a camiones y furgones cuya masa máxima autorizada (MMA) supere la cifra indicada en toneladas, aunque en ese momento circulen vacíos. No afecta a turismos ni autobuses.',
  },
  'R-108': {
    nombre: 'Entrada prohibida a vehículos que transporten mercancías peligrosas',
    descripcion:
      'Prohíbe el acceso a vehículos que transporten mercancías peligrosas (ADR) y deban circular señalizados con los paneles naranjas reglamentarios.',
  },
  'R-109': {
    nombre: 'Entrada prohibida a vehículos que transporten mercancías explosivas o inflamables',
    descripcion:
      'Prohíbe el acceso a vehículos que transporten mercancías explosivas o fácilmente inflamables (ADR) y deban circular con la señalización reglamentaria correspondiente.',
  },
  'R-110': {
    nombre: 'Entrada prohibida a vehículos con productos contaminantes del agua',
    descripcion:
      'Prohíbe el acceso a vehículos que transporten más de 1.000 litros de productos capaces de contaminar el agua (ADR).',
  },
  'R-111': {
    nombre: 'Entrada prohibida a vehículos agrícolas de motor',
    descripcion:
      'Prohíbe el acceso a tractores y demás vehículos agrícolas de motor. Sí pueden pasar otros vehículos de motor o remolques no agrícolas.',
  },
  'R-112': {
    nombre: 'Entrada prohibida a vehículos de motor con remolque',
    descripcion:
      'Prohíbe el acceso a vehículos de motor que arrastren un remolque que no sea un semirremolque ni un remolque de un solo eje. Si figura una cifra en toneladas, la prohibición solo afecta a los remolques cuya MMA supere esa cifra.',
  },
  'R-113': {
    nombre: 'Entrada prohibida a vehículos de tracción animal',
    descripcion:
      'Prohíbe el acceso a carros y demás vehículos tirados por animales. No prohíbe el paso a jinetes ni a otros vehículos.',
  },
  'R-114': {
    nombre: 'Entrada prohibida a ciclos',
    descripcion:
      'Prohíbe el acceso a bicicletas y demás ciclos. Si el ciclista desmonta y conduce la bicicleta a pie, se considera peatón y podrá pasar si no existe la señal R-116.',
  },
  'R-115': {
    nombre: 'Entrada prohibida a carros de mano',
    descripcion:
      'Prohíbe el acceso a carretillas y carros empujados o arrastrados manualmente por personas.',
  },
  'R-116': {
    nombre: 'Entrada prohibida a peatones',
    descripcion:
      'Prohíbe el acceso a los peatones a la calzada o vía así señalizada por motivos de seguridad vial (como autopistas, autovías o túneles sin acera).',
  },
  'R-117': {
    nombre: 'Entrada prohibida a animales de montura',
    descripcion:
      'Prohíbe el acceso a jinetes y animales de montura a la vía o tramo señalizado.',
  },
  'R-118': {
    nombre: 'Entrada prohibida a vehículos de movilidad personal (VMP)',
    descripcion:
      'Prohíbe el acceso a vehículos de movilidad personal (VMP), como patinetes eléctricos, por la vía o tramo señalizado (RD 465/2025).',
  },
  'R-119': {
    nombre: 'Entrada prohibida a VMP y ciclos',
    descripcion:
      'Prohíbe conjuntamente el acceso tanto a vehículos de movilidad personal (VMP) como a bicicletas y demás ciclos (RD 465/2025).',
  },
  'R-120': {
    nombre: 'Entrada prohibida en función de distintivo ambiental (ZBE)',
    descripcion:
      'Prohíbe el acceso a vehículos en función de su distintivo ambiental u otros criterios ecológicos, habitual en Zonas de Bajas Emisiones (ZBE). El panel complementario detalla qué etiquetas tienen permitido entrar (RD 465/2025).',
  },

  // --- Restricción de paso (R-200..R-205) ---
  'R-200': {
    nombre: 'Prohibición de pasar sin detenerse',
    descripcion:
      'Obliga a detenerse completamente antes del lugar indicado en el texto interior de la señal (peaje, aduana, policía, control u otro puesto) y no reanudar la marcha hasta cumplir la prescripción correspondiente.',
  },
  'R-201': {
    nombre: 'Limitación de masa',
    descripcion:
      'Prohíbe el paso a los vehículos cuya masa en carga real (peso efectivo en ese momento, no la MMA de la ficha técnica) supere la cifra indicada en toneladas.',
  },
  'R-202': {
    nombre: 'Limitación de masa por eje',
    descripcion:
      'Prohíbe el paso a los vehículos cuya masa real transmitida al suelo por cualquiera de sus ejes supere la cifra indicada en toneladas.',
  },
  'R-203': {
    nombre: 'Limitación de longitud',
    descripcion:
      'Prohíbe el paso a los vehículos o conjuntos de vehículos cuya longitud total, incluida la carga, supere la cifra indicada en metros.',
  },
  'R-204': {
    nombre: 'Limitación de anchura',
    descripcion:
      'Prohíbe el paso a los vehículos cuya anchura máxima, incluida la carga y los retrovisores si procede, supere la cifra indicada en metros.',
  },
  'R-205': {
    nombre: 'Limitación de altura',
    descripcion:
      'Prohíbe el paso a los vehículos cuya altura total, incluida la carga, supere la cifra indicada en metros (muy habitual antes de puentes o túneles).',
  },

  // --- Otras prohibiciones o restricciones (R-300..R-310) ---
  'R-300': {
    nombre: 'Separación mínima',
    descripcion:
      'Prohíbe circular sin mantener con el vehículo precedente una separación igual o mayor a la indicada en metros. Clave de examen: se permite reducirla únicamente para adelantar.',
  },
  'R-301': {
    nombre: 'Velocidad máxima',
    descripcion:
      'Prohíbe circular a una velocidad superior en km/h a la indicada en la señal. Si se sitúa en el mismo poste bajo una señal de peligro, la limitación finaliza cuando acaba el peligro; si no, dura hasta otra R-301, R-500 o R-501.',
  },
  'R-302': {
    nombre: 'Giro a la derecha prohibido',
    descripcion:
      'Prohíbe girar a la derecha en la próxima intersección o acceso situado tras la señal.',
  },
  'R-303': {
    nombre: 'Giro a la izquierda prohibido',
    descripcion:
      'Prohíbe girar a la izquierda en la próxima intersección. Clave de examen: esta señal también prohíbe realizar el cambio de sentido (media vuelta).',
  },
  'R-304': {
    nombre: 'Media vuelta prohibida',
    descripcion:
      'Prohíbe realizar el cambio de sentido (dar media vuelta) en el tramo señalizado. Clave de examen: NO prohíbe girar a la izquierda ni entrar en otra vía.',
  },
  'R-305': {
    nombre: 'Adelantamiento prohibido',
    descripcion:
      'Prohíbe adelantar a los vehículos de motor que circulen por la calzada. Excepción de examen: sí se permite adelantar a motocicletas de dos ruedas siempre que no se invada el sentido contrario.',
  },
  'R-306': {
    nombre: 'Adelantamiento prohibido para camiones',
    descripcion:
      'Prohíbe adelantar a los camiones cuya MMA exceda de 3.500 kg. No afecta a turismos ni autobuses; los camiones sí pueden adelantar a motocicletas de dos ruedas sin invadir el sentido contrario.',
  },
  'R-307': {
    nombre: 'Parada y estacionamiento prohibido',
    descripcion:
      'Prohíbe TANTO parar (aunque sea menos de 2 minutos y dentro del coche) como estacionar en el lado de la calzada donde está colocada la señal, hasta la próxima intersección (salvo panel complementario).',
  },
  'R-307a': {
    nombre: 'Parada y estacionamiento prohibido a ambos lados',
    descripcion:
      'Prohíbe tanto parar como estacionar a ambos lados de la señal (antes y después de ella) en ese margen de la calzada.',
  },
  'R-307b': {
    nombre: 'Parada y estacionamiento prohibido hacia el lado indicado',
    descripcion:
      'Prohíbe tanto parar como estacionar en el lado de la calzada hacia el que apunta la flecha inferior de la señal.',
  },
  'R-307c': {
    nombre: 'Parada y estacionamiento prohibido hacia el lado indicado',
    descripcion:
      'Prohíbe tanto parar como estacionar en el tramo comprendido desde la señal hacia el lado que marca la flecha inferior.',
  },
  'R-308': {
    nombre: 'Estacionamiento prohibido',
    descripcion:
      'Prohíbe estacionar en el lado de la calzada donde está situada la señal, hasta la próxima intersección. Clave de examen: SÍ permite realizar una parada breve (< 2 min sin abandonar el vehículo).',
  },
  'R-308a': {
    nombre: 'Estacionamiento prohibido los días impares',
    descripcion:
      'Prohíbe estacionar en el lado de la señal los días impares del mes, hasta la próxima intersección. Sí permite paradas breves (< 2 min sin que el conductor abandone el vehículo).',
  },
  'R-308b': {
    nombre: 'Estacionamiento prohibido los días pares',
    descripcion:
      'Prohíbe estacionar en el lado de la señal los días pares del mes, hasta la próxima intersección. Sí permite paradas breves (< 2 min sin que el conductor abandone el vehículo).',
  },
  'R-308c': {
    nombre: 'Estacionamiento prohibido la primera quincena',
    descripcion:
      'Prohíbe estacionar en el lado de la señal durante la primera quincena: desde las 09:00 h del día 1 hasta las 09:00 h del día 16. Sí permite paradas breves (< 2 min sin abandonar el vehículo).',
  },
  'R-308d': {
    nombre: 'Estacionamiento prohibido la segunda quincena',
    descripcion:
      'Prohíbe estacionar en el lado de la señal durante la segunda quincena: desde las 09:00 h del día 16 hasta las 09:00 h del día 1 del mes siguiente. Sí permite paradas breves (< 2 min sin abandonar el vehículo).',
  },
  'R-308e': {
    nombre: 'Estacionamiento prohibido en vado',
    descripcion:
      'Prohíbe estacionar delante de un vado (acceso autorizado de entrada y salida de vehículos a un garaje o inmueble). Clave de examen DGT: sí está permitida una parada breve (inferior a 2 minutos y sin que el conductor abandone el vehículo), siempre que no impida el uso del acceso.',
  },
  'R-308f': {
    nombre: 'Estacionamiento prohibido hacia ambos lados',
    descripcion:
      'Prohíbe estacionar tanto antes como después de la señal en ese lado de la calzada. Sí permite paradas breves (< 2 min sin abandonar el vehículo).',
  },
  'R-308g': {
    nombre: 'Estacionamiento prohibido hacia el lado indicado',
    descripcion:
      'Prohíbe estacionar desde la señal hacia el lado que indica la flecha inferior. Sí permite paradas breves (< 2 min sin abandonar el vehículo).',
  },
  'R-308h': {
    nombre: 'Estacionamiento prohibido hacia el lado indicado',
    descripcion:
      'Prohíbe estacionar en el tramo comprendido desde la señal hacia el lado señalado por la flecha inferior. Sí permite paradas breves (< 2 min sin abandonar el vehículo).',
  },
  'R-309': {
    nombre: 'Zona de estacionamiento limitado',
    descripcion:
      'Señaliza una zona de estacionamiento de duración limitada (como zona azul o parquímetro). Obliga a indicar de forma reglamentaria la hora de comienzo o abonar el ticket dentro del horario fijado.',
  },
  'R-310': {
    nombre: 'Advertencias acústicas prohibidas',
    descripcion:
      'Prohíbe utilizar el claxon o señales acústicas en el tramo señalizado, salvo para evitar un accidente o en caso de servicio de urgencia.',
  },

  // --- Obligación (R-400..R-422) ---
  'R-400a': {
    nombre: 'Sentido obligatorio (de frente)',
    descripcion:
      'Obliga a seguir únicamente la dirección y sentido de frente indicados por la flecha. Prohíbe girar o dar media vuelta.',
  },
  'R-400b': {
    nombre: 'Sentido obligatorio (derecha)',
    descripcion:
      'Obliga a girar y continuar únicamente hacia la derecha, tal como indica la flecha. Prohíbe seguir de frente o girar a la izquierda.',
  },
  'R-400c': {
    nombre: 'Sentido obligatorio (izquierda)',
    descripcion:
      'Obliga a girar y continuar únicamente hacia la izquierda, tal como indica la flecha. Prohíbe seguir de frente o girar a la derecha.',
  },
  'R-400d': {
    nombre: 'Sentido obligatorio (derecha en curva)',
    descripcion:
      'Obliga a seguir exclusivamente la dirección y sentido hacia la derecha que señala la flecha (habitual antes de una curva o desvío obligatorio).',
  },
  'R-400e': {
    nombre: 'Sentido obligatorio (izquierda en curva)',
    descripcion:
      'Obliga a seguir exclusivamente la dirección y sentido hacia la izquierda que señala la flecha (habitual antes de una curva o desvío obligatorio).',
  },
  'R-401a': {
    nombre: 'Paso obligatorio por la derecha',
    descripcion:
      'Indica que el único lado permitido para rodear una isleta, refugio u obstáculo es el derecho, tal como señala la flecha inclinada.',
  },
  'R-401b': {
    nombre: 'Paso obligatorio por la izquierda',
    descripcion:
      'Indica que el único lado permitido para rodear una isleta, refugio u obstáculo es el izquierdo, tal como señala la flecha inclinada.',
  },
  'R-401c': {
    nombre: 'Paso obligatorio por ambos lados',
    descripcion:
      'Indica que se puede rodear una isleta, refugio u obstáculo tanto por el lado derecho como por el lado izquierdo.',
  },
  'R-402': {
    nombre: 'Intersección de sentido giratorio obligatorio',
    descripcion:
      'Las flechas indican la dirección y sentido giratorio obligatorio que deben seguir los vehículos al entrar en la plaza o glorieta (en España, sentido antihorario).',
  },
  'R-403a': {
    nombre: 'Únicas direcciones permitidas (de frente o derecha)',
    descripcion:
      'Las flechas blancas señalan las únicas direcciones y sentidos autorizados en la próxima intersección: seguir de frente o girar a la derecha.',
  },
  'R-403b': {
    nombre: 'Únicas direcciones permitidas (de frente o izquierda)',
    descripcion:
      'Las flechas blancas señalan las únicas direcciones y sentidos autorizados en la próxima intersección: seguir de frente o girar a la izquierda.',
  },
  'R-403c': {
    nombre: 'Únicas direcciones permitidas (derecha o izquierda)',
    descripcion:
      'Las flechas blancas señalan las únicas direcciones y sentidos autorizados en la próxima intersección: girar a la derecha o girar a la izquierda.',
  },
  'R-404': {
    nombre: 'Calzada obligatoria para automóviles',
    descripcion:
      'Obliga a los conductores de automóviles (excepto motocicletas de dos ruedas sin sidecar y vehículos de tres ruedas asimilados) a circular por esta calzada. No impide usarla a otros vehículos.',
  },
  'R-405': {
    nombre: 'Calzada obligatoria para motocicletas',
    descripcion:
      'Obliga a los conductores de motocicletas de dos ruedas y vehículos de tres ruedas asimilados a circular por la calzada señalizada.',
  },
  'R-406': {
    nombre: 'Calzada obligatoria para camiones, furgones y furgonetas',
    descripcion:
      'Obliga a los conductores de camiones, tractocamiones, furgones y furgonetas (cualquiera que sea su MMA) a circular por esta calzada.',
  },
  'R-407a': {
    nombre: 'Vía obligatoria y reservada para ciclos',
    descripcion:
      'Obliga a los conductores de ciclos (bicicletas) a circular por la vía así señalizada y prohíbe su utilización a todos los demás usuarios de la vía (incluidos peatones y VMP).',
  },
  'R-407b': {
    nombre: 'Vía obligatoria y reservada para ciclomotores',
    descripcion:
      'Obliga a los conductores de ciclomotores a circular por la vía así señalizada y prohíbe su uso a los demás usuarios de la vía (no confundir con la R-420 de VMP).',
  },
  'R-408': {
    nombre: 'Camino obligatorio para vehículos de tracción animal',
    descripcion:
      'Obliga a los conductores de vehículos de tracción animal a circular por el camino así señalizado.',
  },
  'R-409': {
    nombre: 'Camino obligatorio y reservado para animales de montura',
    descripcion:
      'Obliga a los jinetes a circular con sus animales de montura por el camino señalizado y prohíbe su uso a los demás usuarios de la vía.',
  },
  'R-410': {
    nombre: 'Camino reservado para peatones',
    descripcion:
      'Obliga a los peatones a circular por el camino así señalizado y prohíbe su utilización a toda clase de vehículos (incluidos ciclos y VMP).',
  },
  'R-411': {
    nombre: 'Velocidad mínima',
    descripcion:
      'Obliga a circular por lo menos a la velocidad en km/h que indica la cifra, salvo causa justificada (retención, condiciones adversas o seguridad). Termina ante la señal R-506 o R-500.',
  },
  'R-412': {
    nombre: 'Obligatorio usar cadenas para nieve',
    descripcion:
      'Obliga a no proseguir la marcha sin cadenas para nieve u otros dispositivos autorizados (como neumáticos de invierno marcados con M+S o 3PMSF), al menos en las ruedas motrices.',
  },
  'R-412b': {
    nombre: 'Obligatorio usar neumáticos especiales de invierno',
    descripcion:
      'Obliga a equipar neumáticos especiales de invierno homologados (marcado alpino 3PMSF) para circular por el tramo afectado por nieve o hielo (RD 465/2025).',
  },
  'R-413': {
    nombre: 'Alumbrado de corto alcance obligatorio',
    descripcion:
      'Obliga a los conductores a encender al menos la luz de cruce (corto alcance), incluso de día y aunque haya buena visibilidad (por ejemplo, en entrada de túneles o tramos oscuros).',
  },
  'R-414': {
    nombre: 'Calzada obligatoria para mercancías peligrosas',
    descripcion:
      'Obliga a los vehículos que transporten mercancías peligrosas (ADR) y lleven paneles naranjas a circular por la calzada señalizada.',
  },
  'R-415': {
    nombre: 'Calzada obligatoria para productos contaminantes del agua',
    descripcion:
      'Obliga a los vehículos que transporten más de 1.000 litros de productos contaminantes del agua (ADR) a circular por esta calzada.',
  },
  'R-416': {
    nombre: 'Calzada obligatoria para materias explosivas o inflamables',
    descripcion:
      'Obliga a los vehículos que transporten mercancías explosivas o fácilmente inflamables (ADR) a circular por la calzada señalizada.',
  },
  'R-417': {
    nombre: 'Uso obligatorio del cinturón de seguridad',
    descripcion:
      'Obliga a todos los ocupantes del vehículo que circulen por ese tramo a llevar debidamente abrochado el cinturón de seguridad o sistema de retención homologado.',
  },
  'R-418': {
    nombre: 'Telepeaje obligatorio (vía exclusiva)',
    descripcion:
      'Indica que por ese carril de peaje solo pueden circular los vehículos equipados con el dispositivo de telepeaje dinámico (Vía-T) operativo.',
  },
  'R-419': {
    nombre: 'Camino obligatorio para tractores',
    descripcion:
      'Obliga a los conductores de tractores y vehículos agrícolas de motor a utilizar el camino así señalizado.',
  },
  'R-420': {
    nombre: 'Vía reservada y obligatoria para VMP',
    descripcion:
      'Obliga a los conductores de vehículos de movilidad personal (VMP, como patinetes eléctricos) a circular por esta vía reservada y prohíbe su uso a los demás usuarios (RD 465/2025).',
  },
  'R-421': {
    nombre: 'Vía reservada y obligatoria para ciclos y VMP',
    descripcion:
      'Obliga tanto a los conductores de ciclos (bicicletas) como a los de vehículos de movilidad personal (VMP) a circular por esta vía compartida y prohíbe su uso a peatones y vehículos de motor (RD 465/2025).',
  },
  'R-422': {
    nombre: 'Obligatorio desmontar y continuar a pie',
    descripcion:
      'Obliga a los usuarios de ciclos y vehículos de movilidad personal (VMP) a bajarse del vehículo y continuar empujándolo a pie como peatones (RD 465/2025).',
  },

  // --- Fin de prohibición / restricción / obligación (R-500..R-516) ---
  'R-500': {
    nombre: 'Fin de prohibiciones',
    descripcion:
      'Finaliza todas las prohibiciones de carácter local indicadas anteriormente para los vehículos en movimiento (velocidad, adelantamiento, etc.). Clave de examen: NO anula las prohibiciones de parada o estacionamiento.',
  },
  'R-501': {
    nombre: 'Fin de la limitación de velocidad',
    descripcion:
      'Indica el lugar desde el que deja de regir la limitación anterior de velocidad máxima (R-301), recuperándose el límite genérico de la vía.',
  },
  'R-502': {
    nombre: 'Fin de la prohibición de adelantamiento',
    descripcion:
      'Indica el lugar a partir del cual deja de aplicarse la prohibición general de adelantamiento (R-305), siempre que las marcas viales y la visibilidad lo permitan.',
  },
  'R-503': {
    nombre: 'Fin de la prohibición de adelantamiento para camiones',
    descripcion:
      'Indica el lugar desde el cual deja de aplicarse la prohibición de adelantamiento impuesta anteriormente a los camiones de MMA > 3.500 kg (R-306).',
  },
  'R-504': {
    nombre: 'Fin de zona de estacionamiento limitado',
    descripcion:
      'Indica el final de una zona de estacionamiento de duración limitada (R-309), dejando de ser obligatorio el disco horario o ticket en adelante.',
  },
  'R-505': {
    nombre: 'Fin de vía reservada y obligatoria para ciclos',
    descripcion:
      'Indica el final de una vía ciclista reservada y obligatoria (R-407a); a partir de aquí los ciclistas pasan a circular conforme a las normas generales de la vía.',
  },
  'R-506': {
    nombre: 'Fin de velocidad mínima',
    descripcion:
      'Indica el lugar desde el que deja de ser obligatorio circular a la velocidad mínima fijada anteriormente por una señal R-411 o S-50.',
  },
  'R-507': {
    nombre: 'Fin de vía obligatoria para automóviles',
    descripcion:
      'Indica el final de la calzada obligatoria reservada a automóviles (R-404).',
  },
  'R-508': {
    nombre: 'Fin de vía obligatoria para motocicletas',
    descripcion:
      'Indica el final de la calzada obligatoria para motocicletas de dos ruedas (R-405).',
  },
  'R-509': {
    nombre: 'Fin de vía obligatoria para camiones y furgones',
    descripcion:
      'Indica el final de la calzada obligatoria para camiones, tractocamiones, furgones y furgonetas (R-406).',
  },
  'R-510': {
    nombre: 'Fin de vía reservada para ciclomotores',
    descripcion:
      'Indica el final de la vía reservada y obligatoria para ciclomotores (R-407b).',
  },
  'R-511': {
    nombre: 'Fin de camino obligatorio para tracción animal',
    descripcion:
      'Indica el final del camino obligatorio para vehículos de tracción animal (R-408).',
  },
  'R-512': {
    nombre: 'Fin de camino reservado para animales de montura',
    descripcion:
      'Indica el final del camino reservado y obligatorio para jinetes y animales de montura (R-409).',
  },
  'R-513': {
    nombre: 'Fin de camino reservado para peatones',
    descripcion:
      'Indica el final del camino reservado y obligatorio para peatones (R-410).',
  },
  'R-514': {
    nombre: 'Fin de camino obligatorio para tractores',
    descripcion:
      'Indica el final del camino obligatorio para tractores y vehículos agrícolas de motor (R-419).',
  },
  'R-515': {
    nombre: 'Fin de vía reservada para VMP',
    descripcion:
      'Indica el final de la vía reservada y obligatoria para vehículos de movilidad personal (R-420) según el catálogo RD 465/2025.',
  },
  'R-516': {
    nombre: 'Fin de vía reservada para ciclos y VMP',
    descripcion:
      'Indica el final de la vía reservada y obligatoria compartida por ciclos y vehículos de movilidad personal (R-421) según el catálogo RD 465/2025.',
  },

  // --- Enriquecimiento de señales S-* con texto breve ---
  'S-2': {
    descripcion:
      'Indica el final de una autopista. A partir de este punto dejan de aplicarse sus normas específicas y pasan a regir las de la nueva vía a la que se accede.',
  },
  'S-2a': {
    descripcion:
      'Indica el final de una autovía. Desde esta señal debes adaptar la velocidad y la circulación a las normas de la carretera a la que te incorporas.',
  },
  'S-2b': {
    descripcion:
      'Indica el final de una carretera multicarril (S-1b); a partir de este punto se aplican los límites y normas de la vía siguiente (RD 465/2025).',
  },
  'S-2c': {
    descripcion:
      'Indica el final de una carretera 2+1 (S-1c); se recuperan las reglas generales de circulación de la carretera convencional siguiente (RD 465/2025).',
  },
  'S-13': {
    descripcion:
      'Indica la situación exacta de un paso para peatones. Los conductores deben moderar la velocidad y ceder el paso a los peatones que crucen o se dispongan a hacerlo.',
  },
  'S-19': {
    descripcion:
      'Indica el lugar reservado para parada de autobuses. En la zona señalizada está prohibido parar y estacionar a los demás vehículos.',
  },
  'S-20': {
    descripcion:
      'Indica el lugar reservado para parada de tranvías. Los conductores deben extremar la precaución ante la subida y bajada de viajeros.',
  },
  'S-30a': {
    descripcion:
      'Indica la entrada a una zona peatonal donde la circulación de vehículos está prohibida con carácter general, salvo los expresamente autorizados.',
  },
  'S-45': {
    descripcion:
      'Indica la situación de un paso para ciclistas (S-45), donde los vehículos deben ceder el paso a los ciclos que crucen la calzada (RD 465/2025).',
  },
  'S-104': {
    descripcion:
      'Indica la situación de un teléfono público o punto de llamada accesible desde la carretera o área de servicio.',
  },
  'S-108': {
    descripcion:
      'Indica la situación de una fuente o punto de suministro de agua potable en las inmediaciones de la vía.',
  },
  'S-110': {
    descripcion:
      'Indica la situación de un hotel, motel u otro establecimiento de alojamiento turístico en las proximidades.',
  },
  'S-111': {
    descripcion:
      'Indica la situación de un restaurante o servicio de restauración accesible desde la vía o área de descanso.',
  },
  'S-112': {
    descripcion:
      'Indica la situación de una cafetería o bar próximo a la carretera donde hacer una parada de descanso.',
  },
  'S-123': {
    descripcion:
      'Indica la situación de un área de descanso acondicionada para detenerse con seguridad fuera de la calzada y descansar durante el viaje.',
  },
  'S-400': {
    descripcion:
      'Identifica un itinerario de la red europea internacional («E»), de fondo verde y caracteres blancos, que atraviesa varios países.',
  },
  'S-410a': {
    descripcion:
      'Identifica una autopista de peaje (prefijo «AP-» en azul), sujeta al pago de canon salvo los tramos liberados.',
  },
  'S-540': {
    descripcion:
      'Señal de localización que indica la entrada a la provincia cuyo nombre figura en el cartel.',
  },
  'S-900': {
    descripcion:
      'Advierte del peligro de incendio forestal o en zona sensible; prohíbe arrojar colillas, cerillas u objetos que puedan provocar fuego.',
  },
  'S-910': {
    descripcion:
      'Indica la situación de un extintor de incendios accesible (habitual en galerías y túneles de carretera para emergencias).',
  },
  'S-960': {
    descripcion:
      'Indica la situación de un teléfono de emergencia (poste SOS) conectado directamente con el centro de gestión de tráfico o emergencias.',
  },
  'S-980': {
    descripcion:
      'Indica la situación de una salida de emergencia en túneles o pasos inferiores para evacuación rápida en caso de incendio o accidente.',
  },

  // --- Obras: Peligro (TP-*) ---
  'TP-1': {
    descripcion:
      'Señal provisional de obras (fondo amarillo, prevalece sobre la fija): advierte de una intersección con una vía cuyos usuarios deben ceder el paso.',
  },
  'TP-1a': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una intersección con prioridad sobre una vía que se incorpora por la derecha.',
  },
  'TP-1b': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una intersección con prioridad sobre una vía que se incorpora por la izquierda.',
  },
  'TP-1c': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de prioridad sobre una incorporación provisional por el lado derecho.',
  },
  'TP-1d': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de prioridad sobre una incorporación provisional por el lado izquierdo.',
  },
  'TP-2': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una intersección sin prioridad señalizada donde se aplica la regla general de ceder el paso a la derecha.',
  },
  'TP-3': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de la proximidad de un tramo regulado por semáforos provisionales de obra.',
  },
  'TP-4': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de la proximidad de una intersección con circulación giratoria (glorieta provisional).',
  },
  'TP-13a': {
    descripcion:
      'Señal provisional de obras (fondo amarillo, prevalece sobre la fija): advierte de una curva peligrosa hacia la derecha causada por el trazado de obra.',
  },
  'TP-13b': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una curva peligrosa hacia la izquierda en el trazado provisional.',
  },
  'TP-14a': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una sucesión de curvas peligrosas siendo la primera hacia la derecha.',
  },
  'TP-14b': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de una sucesión de curvas peligrosas siendo la primera hacia la izquierda.',
  },
  'TP-15': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un perfil irregular en el pavimento (baches o fresado del firme por obras).',
  },
  'TP-15a': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de la proximidad de un resalto o elevación transversal en la zona de obras.',
  },
  'TP-15b': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de la proximidad de un badén o depresión en la calzada en obras.',
  },
  'TP-17': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un estrechamiento de la calzada por ambos lados debido a los trabajos.',
  },
  'TP-17a': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un estrechamiento de la calzada por el lado derecho debido a obras.',
  },
  'TP-17b': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un estrechamiento de la calzada por el lado izquierdo debido a obras.',
  },
  'TP-18': {
    descripcion:
      'Señal provisional de obras (fondo amarillo, prevalece sobre la fija): advierte de un tramo en el que se realizan obras en la vía; exige moderar la velocidad y extremar la precaución.',
  },
  'TP-19': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de pavimento deslizante por barro, grava suelta o fresado durante los trabajos en la vía.',
  },
  'TP-25': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de que en un tramo habitualmente de sentido único se circula temporalmente en los dos sentidos.',
  },
  'TP-26': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte del riesgo de desprendimiento de rocas o materiales en el talud afectado por obras.',
  },
  'TP-28': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de gravilla suelta que puede proyectarse al pasar los vehículos; conviene aumentar la distancia de seguridad y reducir velocidad.',
  },
  'TP-30': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un escalón o desnivel lateral en el pavimento (frecuente durante asfaltados por fases).',
  },
  'TP-31': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de la posibilidad de retenciones o congestión de tráfico en el tramo afectado por obras.',
  },
  'TP-50': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): advierte de un peligro distinto de los representados específicamente por otras señales; suele acompañarse de panel explicativo.',
  },

  // --- Obras: Reglamentación (TR-*) ---
  'TR-1': {
    descripcion:
      'Señal provisional de obras (fondo amarillo, prevalece sobre la fija): obliga a ceder el paso en la intersección o incorporación provisional.',
  },
  'TR-5': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): en un estrechamiento de obra, indica que tienen prioridad los vehículos que circulan en sentido contrario.',
  },
  'TR-6': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): en un estrechamiento de obra, indica prioridad de paso respecto al sentido contrario.',
  },
  'TR-100': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe la circulación en ambos sentidos a toda clase de vehículos en el tramo cortado por obras.',
  },
  'TR-106': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe temporalmente el acceso a camiones y furgones destinados al transporte de mercancías.',
  },
  'TR-201': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe el paso a vehículos cuya masa real en carga supere la cifra indicada en toneladas.',
  },
  'TR-204': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe el paso a vehículos cuya anchura máxima, incluida la carga, supere la cifra indicada en metros.',
  },
  'TR-205': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe el paso a vehículos cuya altura total, incluida la carga, supere la cifra indicada en metros.',
  },
  'TR-301': {
    nombre: 'Velocidad máxima (obras)',
    descripcion:
      'Señal provisional de obras (fondo amarillo, prevalece sobre la fija): prohíbe superar la velocidad indicada en km/h durante el tramo afectado por los trabajos.',
  },
  'TR-302': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe girar a la derecha temporalmente por trabajos en la calzada.',
  },
  'TR-303': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe girar a la izquierda y también realizar el cambio de sentido en la zona de obras.',
  },
  'TR-305': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe adelantar a vehículos de motor en el tramo en obras (salvo motocicletas de dos ruedas sin invadir sentido contrario).',
  },
  'TR-306': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe adelantar temporalmente a los camiones de MMA superior a 3.500 kg.',
  },
  'TR-308': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): prohíbe estacionar temporalmente en el lado de la calzada afectado por obras (permite paradas breves si no estorba).',
  },
  'TR-400a': {
    descripcion:
      'Señal provisional de obras (fondo azul): obliga a seguir únicamente la dirección de frente señalada por la flecha en la zona de obras.',
  },
  'TR-400b': {
    descripcion:
      'Señal provisional de obras (fondo azul): obliga a girar únicamente a la derecha según la flecha durante el desvío de obra.',
  },
  'TR-401a': {
    descripcion:
      'Señal provisional de obras (fondo azul): obliga a rodear el obstáculo o zona de trabajo exclusivamente por el lado derecho.',
  },
  'TR-401b': {
    descripcion:
      'Señal provisional de obras (fondo azul): obliga a rodear el obstáculo o zona de trabajo exclusivamente por el lado izquierdo.',
  },
  'TR-500': {
    nombre: 'Fin de prohibiciones (obras)',
    descripcion:
      'Señal provisional de obras (fondo amarillo): da por finalizadas las prohibiciones temporales impuestas anteriormente para vehículos en movimiento en la zona de obras.',
  },

  // --- Obras: Carriles y orientación (TS-*) ---
  'TS-52': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica la supresión del carril derecho y su convergencia hacia la izquierda (reducción de 3 a 2 carriles).',
  },
  'TS-53': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica la supresión del carril izquierdo y su convergencia hacia la derecha (reducción de 3 a 2 carriles).',
  },
  'TS-54': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica la supresión del carril derecho y su convergencia hacia la izquierda (reducción de 2 a 1 carril).',
  },
  'TS-55': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica la supresión del carril izquierdo y su convergencia hacia la derecha (reducción de 2 a 1 carril).',
  },
  'TS-60': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica el desvío temporal de un carril hacia la calzada del sentido opuesto (transferencia por obras).',
  },
  'TS-61': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica el desvío de un carril por la calzada opuesta mientras se mantiene abierto otro carril en la calzada de obras.',
  },
  'TS-62': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): indica el desvío temporal de dos carriles hacia la calzada del sentido opuesto.',
  },
  'TS-210': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): muestra un croquis del itinerario de desvío provisional habilitado para rodear el tramo en obras.',
  },
  'TS-220': {
    descripcion:
      'Señal provisional de obras (fondo amarillo): preseñaliza las direcciones y salidas provisionales afectadas por los trabajos en la vía.',
  },
  'TS-800': {
    descripcion:
      'Panel complementario provisional de obras (fondo amarillo): indica la distancia que resta desde la señal hasta el comienzo del peligro o de la prescripción.',
  },
  'TS-810': {
    descripcion:
      'Panel complementario provisional de obras (fondo amarillo): indica la longitud del tramo afectado por el peligro o la limitación de obra.',
  },

  // --- Obras: Señalización manual (TM-*) ---
  'TM-1': {
    descripcion:
      'Bandera roja de regulación manual en obras: indica que la calzada queda temporalmente cerrada al tráfico por obras o peligro y prohíbe el paso.',
  },
  'TM-2': {
    descripcion:
      'Disco o paleta azul de regulación manual en obras: autoriza el paso de los vehículos por el sentido indicado por el operario.',
  },
  'TM-3': {
    descripcion:
      'Disco o paleta roja de STOP en obras: obliga a detenerse inmediatamente antes del punto indicado por el operario de regulación manual.',
  },

  // --- Obras: Balizamiento (TB-*) ---
  'TB-1': {
    descripcion:
      'Panel direccional ancho de balizamiento en obras (franjas rojas y blancas): prohíbe el paso frontal e indica el sentido obligatorio de desvío en una curva o corte.',
  },
  'TB-2': {
    descripcion:
      'Panel direccional estrecho de balizamiento en obras: guía lateralmente al conductor y señala el borde de la calzada provisional o la dirección de giro.',
  },
  'TB-3': {
    descripcion:
      'Panel doble direccional ancho de balizamiento en obras: advierte de obstáculo o bifurcación y permite el paso tanto por la derecha como por la izquierda.',
  },
  'TB-4': {
    descripcion:
      'Panel doble direccional estrecho de balizamiento en obras: señala una separación de carriles u obstáculo intermedio con paso autorizado a ambos lados.',
  },
  'TB-5': {
    descripcion:
      'Panel de zona excluida al tráfico en obras (barrera de obra con franjas rojas y blancas): prohíbe el paso e impide acceder a la zona vallada donde se trabaja.',
  },
  'TB-6': {
    descripcion:
      'Cono de tráfico de balizamiento provisional: delimita carriles temporales, estrechamientos o zonas prohibidas al paso durante obras o incidentes.',
  },
  'TB-7': {
    descripcion:
      'Piquete o baliza plana de balizamiento en obras: marca de forma lineal el borde provisional de la calzada o una zona excluida al tráfico.',
  },
  'TB-8': {
    descripcion:
      'Baliza de borde derecho de obras (reflector amarillo/naranja): delimita el margen derecho de la calzada en condiciones de baja visibilidad.',
  },
  'TB-9': {
    descripcion:
      'Baliza de borde izquierdo de obras (reflector blanco/naranja): delimita el margen izquierdo de la calzada provisional o el límite con el sentido contrario.',
  },
  'TB-10': {
    descripcion:
      'Captafaro provisional de suelo: elemento reflectante adherido al pavimento para reforzar la visibilidad de los carriles temporales de noche o con lluvia.',
  },
  'TB-11': {
    descripcion:
      'Baliza luminosa y reflectante de obras: luz amarilla fija o intermitente colocada sobre vallas o conos para advertir de la zona de obras con poca luz.',
  },
  'TB-12': {
    descripcion:
      'Marca vial provisional de color amarillo: sustituye y prevalece sobre las marcas blancas fijas durante el desarrollo de obras en la calzada.',
  },
  'TB-13': {
    descripcion:
      'Guirnalda o cinta de balizamiento con banderolas: delimita visualmente perímetros de obra y zonas prohibidas al paso de vehículos y peatones.',
  },
  'TB-14': {
    descripcion:
      'Bastidor móvil o carrito de preseñalización con flecha luminosa: advierte con antelación de un carril cerrado por obras móviles o mantenimiento.',
  },
};
