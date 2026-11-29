import type { SiteContent } from "../siteContent";

export const esContent: SiteContent = {
  meta: {
    brandMain: "Casa de Ejercicios San Arnoldo",
    brandSub: "Budapest-Budatétény • Casa Misionera Nazaret",
    locationLine: "Bajcsy-Zsilinszky utca 3–5, 1223 Budapest, Hungría",
    orderName: "Misioneros del Verbo Divino (Verbitas)",
    orderLatin: "Societas Verbi Divini (SVD)",
    noticeText:
      "¡IMPORTANTE! En todos los casos — incluidos huéspedes individuales y familias — es obligatorio avisar con al menos una semana de antelación a través de nuestros contactos.",
  },
  nav: {
    house: "La Casa",
    programs: "Ejercicios",
    community: "Amigos de la Misión",
    rates: "Tarifas",
    about: "Nosotros",
    contact: "Contacto",
    reserve: "Inscripción",
  },
  hero: {
    locationLabel: "Distrito XXII de Budapest — Barrio residencial tranquilo",
    headline: "Una casa de silencio y oración en la capital de Hungría.",
    lead: "Cordial bienvenida a la Casa de Ejercicios Espirituales San Arnoldo, dirigida por los Misioneros del Verbo Divino (SVD). Desde 2006 recibimos a personas individuales, familias, peregrinos y comunidades que buscan silencio, renovación interior y hospitalidad serena junto al Danubio.",
    primaryCta: "Inscripción y Citas",
    secondaryCta: "Explorar la Casa",
  },
  welcome: {
    heading: "¡Bienvenidos a la Casa de Ejercicios San Arnoldo!",
    p1: "Nosotros, los miembros de la Sociedad del Verbo Divino (Verbitas) residentes en Hungría, abrimos en 2006 las puertas de nuestra casa de retiro en Budatétény para todo aquel que busca renovación espiritual y consejo. Ese mismo año la casa fue bendecida por el Cardenal Péter Erdő.",
    p2: "Todos son bienvenidos en nuestra casa de Budapest: grupos e individuos, jóvenes y mayores, católicos y no católicos por igual. Nuestra espiritualidad misionera no cierra las puertas a nadie que necesite apoyo espiritual o descanso en silencio.",
    p3: "Esperamos que entre nuestros ejercicios espirituales, acogida a peregrinos y propuestas pastorales encuentre algo que fortalezca su vida espiritual. ¡Le esperamos con alegría en Budapest!",
    signoff: "Le saludamos cordialmente desde Budapest:",
    directorName: "P. Ferenc (František) Juhos, SVD",
    directorRole: "Director de la Casa San Arnoldo",
    facts: [
      {
        title: "Más de 50 plazas (un autobús)",
        desc: "Habitaciones individuales y dobles con ducha y WC privados en la 1.ª y 2.ª planta, con ascensor.",
      },
      {
        title: "Capilla y 5 salas de reunión",
        desc: "Capilla inferior, salón principal (70–100 plazas) con proyector y cuatro salitas de 8–12 plazas.",
      },
      {
        title: "A 12 km del centro",
        desc: "Zona residencial tranquila (~20 min en coche), aparcamiento cerrado con portón ancho para autocares.",
      },
    ],
  },
  silenceInterlude: {
    quote: "«Venid vosotros solos a un lugar desierto, y descansad un poco».",
    reference: "Evangelio según San Marcos 6,31",
    context:
      "Estas palabras las dijo Jesús a sus apóstoles cansados. Todos necesitamos momentos de soledad lejos del ruido del mundo para encontrarnos con Dios en el silencio.",
  },
  spaces: {
    heading: "Capilla, Habitaciones y Jardín",
    intro:
      "Aunque ubicada dentro de la capital, nuestra casa se alza en un barrio residencial apacible rodeado de viviendas familiares y jardines, fácilmente accesible en coche o transporte público.",
    items: [
      {
        id: "chapel",
        name: "Capilla",
        summary: "Oración en silencio, Santa Misa y confesiones multilingües",
        description:
          "En la planta inferior contamos con una capilla tranquila disponible para grupos e individuales para oración y liturgia. Con acuerdo previo, nuestros sacerdotes internacionales SVD celebran la Misa o confiesan en varios idiomas.",
        notes: [
          "Abierta a grupos de retiro y peregrinos para Misa y oración",
          "Asistencia pastoral por sacerdotes SVD internacionales bajo reserva",
          "Espacio cálido de ladrillo que favorece el recogimiento",
        ],
        images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
      },
      {
        id: "rooms",
        name: "Habitaciones",
        summary: "Individuales y dobles con baño privado y ascensor",
        description:
          "Podemos alojar alrededor de 50–60 personas a la vez (un autocar completo). Cada habitación dispone de una o dos camas individuales y baño completo privado. Se ubican en la 1.ª y 2.ª planta con acceso en ascensor.",
        notes: [
          "Habitaciones de 1 y 2 camas con ducha y WC propios",
          "Ascensor hacia las plantas residenciales",
          "Estancias sencillas, limpias, luminosas y silenciosas",
        ],
        images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
      },
      {
        id: "halls",
        name: "Salas de Conferencias y Grupos",
        summary: "Sala principal (70–100 pers.) + 4 salas menores (8–12 pers.)",
        description:
          "Nuestra planta inferior ofrece una gran aula equipada con proyección para conferencias y talleres, junto a cuatro salitas para reuniones en grupos pequeños, parroquias o cursos.",
        notes: [
          "Sala de conferencias de 70–100 plazas con proyector",
          "Cuatro salitas de 8–12 plazas para trabajo en grupo",
          "Uso gratuito de las salas para grupos que pernoctan",
        ],
        images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
      },
      {
        id: "dining",
        name: "Comedor, Salón y Sala de Confesión",
        summary: "Comedor para 50 personas, sala de estar y despacho espiritual",
        description:
          "Nuestro comedor tiene capacidad para unas 50 personas para desayuno, comida y cena adaptados al horario de su grupo. Además ofrecemos un cómodo salón de encuentro y una sala reservada para dirección espiritual y confesiones.",
        notes: [
          "Comida tradicional húngara preparada en la casa",
          "Salón acogedor con biblioteca espiritual",
          "Sala reservada para dirección espiritual y Reconciliación",
        ],
        images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
      },
      {
        id: "garden",
        name: "Jardín y Aparcamiento de Autocares",
        summary: "Amplios paseos ajardinados y aparcamiento cerrado para buses",
        description:
          "Los alrededores de la casa permiten caminar en paz, leer al aire libre o rezar el Rosario. Nuestro patio cerrado admite tanto coches como autocares de turismo gracias a una entrada extra ancha.",
        notes: [
          "Bancos tranquilos en el jardín para oración y lectura",
          "Estacionamiento seguro en patio cerrado para coches y autobuses",
          "Portón amplio que facilita la entrada de autocares",
        ],
        images: [
          "/images/orig-5833911.jpg",
          "/images/orig-5972839.jpg",
          "/images/exterior-2.jpg",
          "/images/orig-6398544.jpg",
        ],
      },
    ],
  },
  programs: {
    heading: "Ejercicios, Peregrinaciones y Pastoral",
    intro:
      "Desde retiros bíblicos en silencio y movimientos parroquiales hasta turismo espiritual y alojamiento de etapa para peregrinos en Europa.",
    tabs: {
      all: "Todas las opciones",
      group: "Para Grupos",
      individual: "Retiros Individuales",
      locals: "Residentes en Budapest",
      pilgrims: "Peregrinos y Viajeros",
    },
    categoryIntros: {
      group:
        "Nuestra Casa Misionera apoya a parroquias, diócesis, grupos juveniles, movimientos y entidades civiles que buscan retiro espiritual, formación o descanso.",
      individual:
        "Ofrecemos un ambiente recogido para quienes desean apartarse del ruido diario en días de silencio o ejercicios espirituales acompañados.",
      locals:
        "Para vecinos de Budapest y residentes internacionales ofrecemos el Sacramento de la Reconciliación en varios idiomas, acompañamiento espiritual y tardes misioneras mensuales.",
      pilgrims:
        "Recibimos con frecuencia autocares de peregrinos rumbo a Roma o Međugorje, además de familias y viajeros que visitan Budapest de 2 a 5 días.",
    },
    items: [
      {
        id: "silence",
        category: "individual",
        title: "Retiro «Hacia el Silencio»",
        subtitle: "Días personales de silencio y descanso espiritual",
        description:
          "De vez en cuando todos necesitamos silencio. Acogemos a toda persona — católica o no católica — que sienta el deseo de pasar unos días tranquilos de oración y descanso, con acompañamiento opcional de un sacerdote o hermano.",
        details: [
          "Abierto a toda persona sin distinción de confesión",
          "Acompañamiento opcional con un sacerdote o religioso SVD",
        ],
        actionType: "stay",
        actionLabel: "Solicitar por formulario",
        image: "/images/orig-2032226.jpg",
      },
      {
        id: "guided",
        category: "individual",
        title: "Ejercicios Espirituales Guiados",
        subtitle: "Meditación bíblica con entrevista personal diaria",
        description:
          "Basado en la Sagrada Escritura, la doctrina de la Iglesia y textos cristianos, cada retiro se adapta personalmente tras diálogo previo. El participante medita en silencio y se reúne diariamente con su acompañante.",
        details: [
          "Textos bíblicos adaptados personalmente para la meditación",
          "Encuentro personal diario con el director del retiro",
        ],
        actionType: "stay",
        actionLabel: "Solicitar Ejercicios Guiados",
        image: "/images/orig-2609030.jpg",
      },
      {
        id: "pilgrim-stopover",
        category: "pilgrims",
        title: "Alojamiento para Peregrinos y Viajeros",
        subtitle: "Escalas hacia Roma o Međugorje y visitas de 2–5 días",
        description:
          "Alojamos habitualmente a grupos e individuales en peregrinación hacia Roma o Međugorje, así como a visitantes que pasan 2–3 días en Budapest o 5–6 días descubriendo Buda, Pest, Eger y los Baños Széchenyi.",
        details: [
          "Más de 50 camas en habitaciones individuales y dobles con baño",
          "Desayuno, comida y cena ajustados a su itinerario",
          "Posibilidad de Santa Misa y confesión en nuestra capilla",
        ],
        actionType: "stay",
        actionLabel: "Reservar Estancia Peregrina",
        image: "/images/exterior-2.jpg",
      },
      {
        id: "spiritual-tourism",
        category: "pilgrims",
        title: "Turismo Espiritual en Budapest",
        subtitle: "Combinar visitas culturales, descanso y renovación de la fe",
        description:
          "Renuévese en cuerpo y espíritu junto al Danubio. Además de comodidad accesible y cocina local, ayudamos a los grupos a combinar visitas (Castillo de Buda, Iglesia en la Roca, Basílica de San Esteban, Eger) con oración y Misa.",
        details: [
          "Propuestas de estancia de 2–3 días o ruta de 5 días por Hungría",
          "Ideal para peregrinaciones parroquiales, familias y jóvenes",
        ],
        actionType: "stay",
        actionLabel: "Consultar para su Grupo",
        image: "/images/orig-5833911.jpg",
      },
      {
        id: "mecs-cursillo",
        category: "group",
        title: "MÉCS, Cursillo y Retiros Parroquiales",
        subtitle: "Fines de semana para movimientos, jóvenes y colegios",
        description:
          "Durante todo el año nuestra casa acoge encuentros MÉCS (jóvenes y matrimonios), Cursillos de Cristiandad de 3,5 días y jornadas espirituales escolares.",
        details: [
          "Pensión completa y espacios litúrgicos para parroquias y colegios",
          "Sacerdotes SVD disponibles para animar retiros juveniles",
        ],
        externalLinks: [
          { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
          { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
        ],
        actionType: "stay",
        actionLabel: "Solicitar Retiro de Grupo",
        image: "/images/group-retreat.jpg",
      },
      {
        id: "conferences",
        category: "group",
        title: "Jornadas, Talleres y Conferencias",
        subtitle: "Entorno sereno para formación religiosa y secular",
        description:
          "Con un aula magna para 70–100 asistentes y cuatro salas menores, ofrecemos el espacio adecuado para encuentros diocesanos, cursos formativos y seminarios.",
        details: [
          "Sin coste adicional de salas para grupos con pernoctación",
          "Proyector, salas de trabajo y servicio completo de comedor",
        ],
        actionType: "stay",
        actionLabel: "Consultar Disponibilidad de Salas",
        image: "/images/hall-small.jpg",
      },
      {
        id: "reconciliation",
        category: "locals",
        title: "Sacramento de la Reconciliación",
        subtitle: "Confesión en húngaro, inglés y lenguas misioneras",
        description:
          "Nuestros sacerdotes SVD están disponibles para quienes buscan experimentar la misericordia de Dios en la confesión. Además de húngaro e inglés, con cita previa es posible en polaco, indonesio, hindi, rumano y portugués.",
        details: [
          "Cita previa mediante formulario o teléfono (+36 30 749 1379 / +36 1 424 0347)",
          "Confesores: P. Ferenc, P. Lourdu y P. Benvin Sebastian",
        ],
        actionType: "confession",
        actionLabel: "Solicitar Confesión",
        image: "/images/orig-5963830.jpg",
      },
      {
        id: "direction",
        category: "locals",
        title: "Dirección Espiritual",
        subtitle: "Diálogo confidencial con un sacerdote o hermano verbita",
        description:
          "No siempre resulta sencillo expresar las preguntas más íntimas del corazón, y muchos buscan alguien que escuche de verdad. Le recibimos con agrado previa cita.",
        details: [
          "Sala tranquila reservada para entrevistas espirituales",
          "Indique en línea tres fechas y horarios preferidos",
        ],
        actionType: "spiritual",
        actionLabel: "Solicitar Entrevista",
        image: "/images/orig-6398544.jpg",
      },
    ],
  },
  community: {
    heading: "Encuentros de Amigos de la Misión",
    timing: "Cada último domingo de mes",
    lead: "Nuestro encuentro mensual abierto que reúne a fieles locales, jóvenes y misioneros internacionales — para todas las edades.",
    steps: [
      {
        time: "Tarde",
        title: "Jóvenes por la Misión",
        desc: "Al comenzar la tarde nuestro grupo juvenil misionero se reúne en la casa.",
      },
      {
        time: "17:15 h",
        title: "Adoración Eucarística",
        desc: "Oración comunitaria en silencio y adoración en la capilla.",
      },
      {
        time: "18:00 h",
        title: "Santa Misa y Charla Misionera",
        desc: "Eucaristía con homilía misionera y coro juvenil, seguida de un testimonio sobre la evangelización.",
      },
      {
        time: "Convivencia",
        title: "«Missziós pogácsa» y Té",
        desc: "Encuentro fraterno en el comedor con bollos salados húngaros tradicionales y té.",
      },
    ],
    galleryLabel: "Momentos comunitarios de Amigos de la Misión (20 fotos)",
    galleryExpand: "Ver las 20 fotos",
    galleryCollapse: "Mostrar menos fotos",
  },
  scheduleAndReflection: {
    scheduleHeading: "Calendario y Ritmo",
    scheduleNote:
      "Consulte en nuestra oficina las fechas disponibles para retiros o acompáñenos en nuestra tarde misionera mensual.",
    recurringBox: {
      label: "Tarde Mensual Abierta",
      title: "Amigos de la Misión — Último domingo de cada mes desde las 17:15 h",
      desc: "17:15 Adoración, 18:00 Santa Misa con coro juvenil, charla misionera y té con pogácsa en el comedor.",
    },
    pastArchiveLabel: "Archivo reciente de nuestro boletín en húngaro:",
    events: [
      {
        date: "12 de Marzo",
        title: "Sagrada Escritura y Vida Cotidiana (HU)",
        link: "/images/poster-szit.jpg",
      },
      {
        date: "13–16 Marzo",
        title: "Cursillo de Hombres en Esztergom (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "20–23 Marzo",
        title: "Cursillo de Mujeres (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "28–30 Marzo",
        title: "Retiro de Cuaresma (HU)",
        link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
      },
      {
        date: "2–4 de Mayo",
        title: "Jornadas de Retiro MÉCS (HU)",
        link: "https://mecshonlap.hu/mnhreszletek26530098/",
      },
    ],
    reflectionLabel: "Reflexión Espiritual • Viático",
    reflectionTitle: "Caminar en la Luz del Amor",
    scripture: "«En él estaba la vida, y la vida era la luz de los hombres».",
    scriptureRef: "Juan 1,4",
    paragraphs: [
      "Jesús vino entre nosotros trayendo el amor del Padre como Emmanuel — Dios con nosotros. Sin embargo, al mirar el mundo vemos a menudo oscuridad en corazones y mentes. Nació precisamente para vencer esa tiniebla con el poder del amor.",
      "¿Puede Jesús vencer esta oscuridad? Sí — pero no sin nosotros, sino con nuestra colaboración. Se hizo uno de nosotros para luchar a nuestro lado por el camino hacia la salvación eterna.",
    ],
    closingThought:
      "Juntos, mediante la fuerza del amor, las tinieblas son vencidas cada vez que vivimos por Cristo, con Cristo y en Cristo.",
  },
  pricing: {
    heading: "Tarifas",
    effectiveDate: "Vigente desde el 1 de febrero de 2026",
    intro:
      "A pesar de estar en la capital, mantenemos tarifas modestas en alojamiento y comidas para facilitar el descanso de peregrinos, familias y ejercitantes. Los ingresos sostienen la misión SVD en Hungría.",
    currencyDefault: "EUR",
    currencyToggleNote: "Cambiar entre Tarifas Internacionales (€) y Tarifas Húngaras (HUF)",
    huf: {
      accommodationTitle: "Alojamiento (HUF)",
      accommodation: [
        {
          label: "Adultos — habitación doble (2 camas)",
          note: "+ 650 Ft tasa turística (IFA, mayores de 18)",
          price: "10 000 Ft / persona / noche",
        },
        {
          label: "Adultos — habitación individual (1 cama)",
          note: "+ 650 Ft tasa turística (IFA, mayores de 18)",
          price: "12 000 Ft / persona / noche",
        },
        {
          label: "Estudiantes / Jóvenes",
          note: "Grupos juveniles y escolares",
          price: "8 000 Ft / persona / noche",
        },
        {
          label: "Jóvenes 13–18 años con padres",
          note: "Descuento familiar",
          price: "7 000 Ft / persona / día",
        },
        {
          label: "Niños 6–12 años con padres",
          note: "Descuento familiar",
          price: "6 000 Ft / persona / día",
        },
        {
          label: "Menores de 6 años con padres",
          note: "Sin cama adicional",
          price: "Gratis",
        },
      ],
      mealsTitle: "Comidas (HUF)",
      meals: [
        {
          label: "Desayuno o cena fría",
          note: "En el comedor de la casa",
          price: "2 200 Ft / persona",
        },
        {
          label: "Almuerzo o cena caliente",
          note: "Plato principal caliente",
          price: "3 200 Ft / persona",
        },
      ],
      hallsTitle: "Salas de Conferencias (HUF)*",
      halls: [
        {
          label: "Salón principal (mín. 4 horas)",
          note: "Menos de 4 horas: 6 000 Ft / hora",
          price: "5 500 Ft / hora",
        },
        {
          label: "Sala pequeña (mín. 4 horas)",
          note: "Menos de 4 horas: 4 500 Ft / hora",
          price: "3 500 Ft / hora",
        },
        {
          label: "Uso de varias salas",
          note: "Sin importar el número de salas",
          price: "5 500 Ft / hora",
        },
      ],
      hallsWaiver:
        "* Los grupos que pernoctan en la casa no abonan alquiler de salas.",
      discountsNote:
        "Los organizadores de grupos grandes (45–50 personas) pueden solicitar tarifa reducida de alojamiento.",
    },
    eur: {
      accommodationTitle: "Alojamiento (EUR — desde 01-02-2026)",
      accommodation: [
        {
          label: "Adultos — Habitación individual (1 cama)",
          note: "+ €2 tasa turística / noche (mayores de 18)",
          price: "€35 / persona / noche",
        },
        {
          label: "Adultos — Habitación doble (2 camas)",
          note: "+ €2 tasa turística / noche (mayores de 18)",
          price: "€30 / persona / noche",
        },
        {
          label: "Estudiantes / Jóvenes",
          note: "En habitaciones de 2 camas",
          price: "€20 / persona / noche",
        },
        {
          label: "Jóvenes de 13–18 años (con padres)",
          note: "Tarifa familiar",
          price: "€18 / persona / noche",
        },
        {
          label: "Niños de 6–12 años (con padres)",
          note: "Tarifa familiar",
          price: "€16 / persona / noche",
        },
        {
          label: "Menores de 6 años (con padres)",
          note: "Sin cama adicional",
          price: "Gratis",
        },
      ],
      mealsTitle: "Comidas (EUR)",
      meals: [
        {
          label: "Desayuno o cena fría",
          note: "En nuestro comedor",
          price: "€10 / persona",
        },
        {
          label: "Almuerzo de dos platos o cena caliente",
          note: "Adaptado a su horario",
          price: "€12 / persona",
        },
      ],
      missionSupportNote:
        "Tarifa oficial en Euros para huéspedes internacionales y peregrinos. Salas gratuitas para grupos alojados.",
    },
    calculator: {
      heading: "Calculadora de Estancia",
      subtitle: "Combine adultos, estudiantes y niños para obtener un cálculo inmediato.",
      currencyLabel: "Moneda",
      adultsDouble: "Adultos (Hab. doble)",
      adultsSingle: "Adultos (Hab. individual)",
      students: "Estudiantes",
      children13_18: "Jóvenes (13–18 años)",
      children6_12: "Niños (6–12 años)",
      nightsLabel: "Noches (0 = solo alquiler de sala)",
      mealsHeading: "Comidas diarias",
      breakfast: "Desayuno",
      lunch: "Almuerzo",
      dinner: "Cena caliente",
      hallHeading: "Sala de Conferencias (tarifa diaria HUF)",
      hallNone: "Sin sala",
      hallLarge: "Salón principal / varias salas",
      hallSmall: "Sala pequeña",
      hallHours: "Horas",
      freeHallMessage: "Con alojamiento: el uso de las salas es gratuito.",
      estimatedTotal: "Total estimado",
      taxNote: "Incluye tasa turística de adultos (650 Ft o €2 / adulto / noche).",
      transferBtn: "Incluir presupuesto en el formulario",
    },
  },
  heritage: {
    heading: "Nuestro Fundador y Comunidad Misionera",
    arnold: {
      title: "San Arnoldo Janssen",
      years: "1837 – 1909",
      p1: "Arnoldo Janssen nació en 1837 en Goch, Alemania. Ordenado sacerdote, enseñó matemáticas durante años promoviendo el Apostolado de la Oración y percibiendo la urgencia de formar misioneros.",
      p2: "Debido al Kulturkampf pasó en 1875 al pueblo holandés de Steyl, donde compró una antigua posada y fundó la Sociedad del Verbo Divino.",
      p3: "El Padre Arnoldo fundó además dos congregaciones femeninas: las Misioneras Siervas del Espíritu Santo y las Hermanas de Adoración Perpetua. Hoy sirven en más de 70 países.",
    },
    verbita: {
      title: "Los Misioneros del Verbo Divino (Verbitas)",
      p1: "Somos hermanos y sacerdotes de la Sociedad del Verbo Divino (Societas Verbi Divini — SVD), venidos de distintas culturas para vivir y trabajar en Hungría anunciando el Evangelio de Cristo.",
      p2: "Nuestra sede en Budapest reúne la Casa Misionera Nazaret y la Casa de Ejercicios San Arnoldo, acogiendo a cada visitante en un hogar vivo de oración.",
      links: [
        { label: "www.divineword.org (SVD Mundial)", url: "https://www.divineword.org" },
        { label: "www.verbita.hu (SVD Hungría)", url: "https://www.verbita.hu" },
        { label: "www.steyler.eu/svd (Europa)", url: "https://www.steyler.eu/svd" },
      ],
    },
  },
  forms: {
    heading: "Formularios de Inscripción y Contacto",
    notice:
      "Recuerde que siempre se requiere aviso mínimo de una semana. También atendemos en el +36 30 749 1379, +36 30 726 5312 o fijo +36 1 424 0347.",
    demoDisclaimer:
      "Vista previa de demostración: en producción el envío llega directamente al correo de la oficina de la casa.",
    tabs: {
      stay: "Estancia / Retiro",
      confession: "Confesión",
      spiritual: "Dirección Espiritual",
      question: "Consulta General",
    },
    fields: {
      name: "Nombre Completo (o Grupo) *",
      email: "Correo Electrónico *",
      phone: "Teléfono *",
      programType: "Tipo de Visita",
      programOptions: [
        "Retiro «Hacia el Silencio»",
        "Ejercicios Espirituales Guiados",
        "Alojamiento para Peregrinos / Viajeros",
        "Visita de 2–5 días a Budapest / Hungría",
        "Retiro de Grupo / Conferencia",
      ],
      arrival: "Fecha de Llegada *",
      departure: "Fecha de Salida *",
      guests: "Número de Personas *",
      rooms: "Preferencia de Habitación (Individual / Doble)",
      meals: "Comidas Solicitadas (Desayuno / Almuerzo / Cena)",
      confessor: "Sacerdote Preferido",
      confessors: [
        "P. Ferenc Juhos, SVD",
        "P. Lourdu, SVD",
        "P. Benvin Sebastian, SVD",
        "Cualquier sacerdote SVD disponible",
      ],
      language: "Idioma Preferido",
      languages: [
        "Español / Inglés",
        "Húngaro",
        "Polaco",
        "Indonesio / Hindi / Rumano / Portugués (indicar abajo)",
      ],
      slot1: "1.ª Opción de Fecha y Hora *",
      slot2: "2.ª Opción de Fecha y Hora",
      slot3: "3.ª Opción de Fecha y Hora",
      message: "Mensaje / Peticiones Especiales",
      gdprConsent: "He leído y acepto el",
      gdprLinkText: "Aviso de Privacidad (RGPD PDF)",
      submitStay: "Enviar Inscripción",
      submitConfession: "Solicitar Confesión",
      submitSpiritual: "Solicitar Diálogo",
      submitQuestion: "Enviar Consulta",
      successTitle: "¡Gracias por su mensaje!",
      successBody:
        "Confirmación demo: en producción su solicitud se envía a irodaszentarnold@gmail.com y szentarnold@verbita.hu.",
      resetBtn: "Enviar otro formulario",
    },
  },
  contact: {
    heading: "Dirección, Teléfonos y Transporte",
    gpsWarning:
      "Aviso importante para GPS: al introducir la calle en su navegador, verifique siempre el código postal 1223 Budapest (Distrito XXII).",
    addressTitle: "Dirección",
    addressLines: [
      "Casa de Ejercicios San Arnoldo (Szent Arnold Lelkigyakorlatos Ház)",
      "1223 Budapest (Distrito XXII), Bajcsy-Zsilinszky utca 3–5., Hungría",
    ],
    directorLabel: "Director (P. Ferenc)",
    officeLabel: "Oficina de Reservas",
    landlineLabel: "Teléfono fijo",
    openMaps: "Abrir en Google Maps",
    loadMapTitle: "Mapa Interactivo de Google",
    loadMapDesc:
      "Para proteger su privacidad (RGPD), Google Maps solo se carga al hacer clic.",
    loadMapBtn: "Cargar Mapa",
    transitHeading: "Transporte Público en Budapest",
    bkkTimetableLabel: "Horarios Oficiales BKK",
    bus150Warning:
      "Nota Autobús 150: en la parada «Őszibarack utca» a menudo no hay gente esperando; pulse siempre el timbre de parada solicitada con antelación.",
    routes: [
      {
        station: "Desde la Estación Kelenföld",
        paths: [["Kelenföld vasútállomás → Őszibarack utca: Autobús n.º 150"]],
      },
      {
        station: "Desde la Estación Keleti (Este)",
        paths: [
          [
            "Keleti pályaudvar → Kelenföld vasútállomás: Metro M4 (hasta final de línea)",
            "Kelenföld vasútállomás → Őszibarack utca: Autobús n.º 150",
          ],
        ],
      },
      {
        station: "Desde la Estación Nyugati (Oeste)",
        paths: [
          [
            "Opción 1: Nyugati pu. → Kálvin tér (Metro M3, 4 paradas) → Kelenföld (Metro M4) → Őszibarack utca (Autobús n.º 150)",
          ],
          [
            "Opción 2: Nyugati pu. → Móricz Zsigmond körtér (Tranvía n.º 6) → Jókai Mór utca (Autobús n.º 33) → Őszibarack utca (Autobús n.º 150, 3 paradas)",
          ],
        ],
      },
      {
        station: "Desde la Estación Déli (Sur)",
        paths: [
          [
            "Opción 1: Déli pu. → Móricz Zsigmond körtér (Tranvía n.º 61) → Kelenföld (Metro M4) → Őszibarack utca (Autobús n.º 150)",
          ],
          [
            "Opción 2: Déli pu. → Móricz Zsigmond körtér (Tranvía n.º 61) → Jókai Mór utca (Autobús n.º 33) → Őszibarack utca (Autobús n.º 150, 3 paradas)",
          ],
        ],
      },
    ],
    partnersHeading: "Comunidades Colaboradoras y Privacidad",
    gdprLabel: "Política de Privacidad (PDF)",
  },
};
