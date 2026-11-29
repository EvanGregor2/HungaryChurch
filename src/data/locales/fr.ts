import type { SiteContent } from "../siteContent";

export const frContent: SiteContent = {
  meta: {
    brandMain: "Maison Saint-Arnold",
    brandSub: "Budapest-Budatétény • Maison Missionnaire Nazareth",
    locationLine: "Bajcsy-Zsilinszky utca 3–5, 1223 Budapest, Hongrie",
    orderName: "Missionnaires du Verbe Divin (Verbites)",
    orderLatin: "Societas Verbi Divini (SVD)",
    noticeText:
      "IMPORTANT ! Dans tous les cas — y compris pour les hôtes individuels et les familles — une inscription au moins une semaine à l’avance est nécessaire via nos coordonnées.",
  },
  nav: {
    house: "La Maison",
    programs: "Retraites",
    community: "Amis de la Mission",
    rates: "Tarifs",
    about: "À propos",
    contact: "Contact",
    reserve: "Inscription",
  },
  hero: {
    locationLabel: "XXIIe arrondissement de Budapest — Quartier pavillonnaire calme",
    headline: "Une maison de silence et de prière au cœur de la capitale hongroise.",
    lead: "Soyez les bienvenus à la Maison de Retraite Saint-Arnold, animée par les Missionnaires du Verbe Divin (SVD). Depuis 2006, nous accueillons personnes seules, familles, pèlerins et groupes en quête de silence, de ressourcement spirituel et d’hospitalité paisible au bord du Danube.",
    primaryCta: "Inscription & Rendez-vous",
    secondaryCta: "Découvrir la Maison",
  },
  welcome: {
    heading: "Bienvenue à la Maison de Retraite Saint-Arnold !",
    p1: "Nous, membres de la Société du Verbe Divin vivant en Hongrie, avons ouvert en 2006 les portes de notre foyer de retraite à Budatétény pour tous ceux qui recherchent un renouveau spirituel et un accompagnement. La même année, la maison a été bénie par le Cardinal Péter Erdő.",
    p2: "Chacun est le bienvenu dans notre maison à Budapest : groupes ou personnes seules, jeunes et aînés, catholiques et non-catholiques. Notre spiritualité missionnaire ouvre ses portes à toute personne ayant besoin de soutien spirituel ou de repos silencieux.",
    p3: "Nous espérons que parmi nos retraites, notre accueil des pèlerins et notre accompagnement pastoral vous trouverez de quoi nourrir votre vie spirituelle. Soyez les bienvenus à Budapest !",
    signoff: "Avec toute notre fraternelle bienvenue à Budapest :",
    directorName: "P. Ferenc (František) Juhos, SVD",
    directorRole: "Directeur de la Maison Saint-Arnold",
    facts: [
      {
        title: "Plus de 50 places (un autocar)",
        desc: "Chambres simples et doubles avec douche et WC privés aux 1er et 2e étages, desservis par ascenseur.",
      },
      {
        title: "Chapelle & 5 salles de réunion",
        desc: "Chapelle en rez-de-jardin, grande salle de 70–100 places avec vidéoprojecteur et 4 salles de carrefour (8–12 places).",
      },
      {
        title: "À 12 km du centre-ville",
        desc: "Quartier résidentiel paisible (~20 min en voiture), cour fermée avec portail large pour autocars.",
      },
    ],
  },
  silenceInterlude: {
    quote: "« Venez à l’écart dans un endroit désert, et reposez-vous un peu ».",
    reference: "Évangile selon Saint Marc 6,31",
    context:
      "C’est ainsi que Jésus s’adressa à ses apôtres fatigués. Nous avons tous besoin d’instants de solitude loin du tumulte du monde pour rencontrer Dieu dans le silence.",
  },
  spaces: {
    heading: "Chapelle, Chambres & Jardins",
    intro:
      "Bien que située dans la capitale, notre maison se dresse dans un quartier résidentiel calme entouré de jardins et facile d’accès en voiture comme en transports en commun.",
    items: [
      {
        id: "chapel",
        name: "Chapelle",
        summary: "Prière silencieuse, Messe et confessions en plusieurs langues",
        description:
          "Au niveau inférieur se trouve une chapelle paisible mise à la disposition des groupes et des hôtes individuels pour la prière et la liturgie. Sur demande préalable, nos prêtres internationaux SVD célèbrent la Messe ou entendent les confessions en plusieurs langues.",
        notes: [
          "Ouverte aux groupes de retraite et aux pèlerins pour la Messe et la prière",
          "Accompagnement pastoral par nos prêtres internationaux SVD sur rendez-vous",
          "Sanctuaire chaleureux en brique propice au recueillement",
        ],
        images: ["/images/chapel.jpg", "/images/group-retreat.jpg"],
      },
      {
        id: "rooms",
        name: "Chambres d’Hôtes",
        summary: "Chambres simples et doubles avec salle d’eau privée & ascenseur",
        description:
          "Nous pouvons héberger 50 à 60 personnes simultanément (un autocar complet). Chaque chambre dispose d’un ou deux lits simples et d’une salle d’eau privée (douche et WC). Situées aux 1er et 2e étages, elles sont accessibles par ascenseur.",
        notes: [
          "Chambres 1 ou 2 lits, chacune avec douche et WC privés",
          "Ascenseur desservant les étages d’hébergement",
          "Chambres sobres, propres, calmes et lumineuses",
        ],
        images: ["/images/room-1.jpg", "/images/room-2.jpg", "/images/room-bath.jpg"],
      },
      {
        id: "halls",
        name: "Salles de Conférence & de Travail",
        summary: "Grande salle (70–100 pers.) + 4 salles d’atelier (8–12 pers.)",
        description:
          "Notre niveau inférieur dispose d’une grande salle équipée d’un projecteur pour conférences et sessions, ainsi que de quatre petites salles adaptées aux partages en petits groupes ou aux formations.",
        notes: [
          "Salle principale de 70–100 places avec vidéoprojecteur",
          "Quatre salles de 8–12 places pour les travaux en groupe",
          "Mise à disposition gratuite des salles pour les groupes en pension",
        ],
        images: ["/images/hall-large.jpg", "/images/hall-small.jpg"],
      },
      {
        id: "dining",
        name: "Réfectoire, Salon & Salle de Confession",
        summary: "Salle à manger de 50 places, salon de lecture et parloir",
        description:
          "Notre réfectoire accueille environ 50 convives pour le petit-déjeuner, le déjeuner et le dîner selon le rythme de votre groupe. Un salon convivial et une salle dédiée à l’accompagnement spirituel et à la confession sont également à disposition.",
        notes: [
          "Cuisine hongroise traditionnelle préparée sur place",
          "Salon chaleureux avec bibliothèque",
          "Pièce dédiée aux entretiens spirituels et à la Réconciliation",
        ],
        images: ["/images/dining.jpg", "/images/orig-2609030.jpg", "/images/orig-5963830.jpg"],
      },
      {
        id: "garden",
        name: "Jardin & Parking Autocars",
        summary: "Allées ombragées et stationnement sécurisé pour bus",
        description:
          "Le parc entourant la maison offre un espace calme pour la promenade, la lecture en plein air ou le chapelet. Notre cour fermée accueille voitures et grands autocars grâce à un portail très large.",
        notes: [
          "Bancs paisibles dans le jardin pour la lecture et la prière",
          "Parking clos pour voitures et autocars de pèlerinage",
          "Portail extra-large facilitant l’accès des bus",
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
    heading: "Retraites, Pèlerinages & Pastorale",
    intro:
      "Des retraites bibliques en silence et mouvements paroissiaux au tourisme spirituel et à l’accueil d’étape des pèlerins sillonnant l’Europe.",
    tabs: {
      all: "Toutes les propositions",
      group: "Pour les Groupes",
      individual: "Retraites Individuelles",
      locals: "Habitants de Budapest",
      pilgrims: "Pèlerins & Visiteurs",
    },
    categoryIntros: {
      group:
        "Notre Maison Missionnaire accompagne paroisses, diocèses, mouvements de jeunesse et groupes laïcs pour des sessions de ressourcement, réunions ou séminaires.",
      individual:
        "Nous offrons un cadre paisible à ceux qui souhaitent prendre du recul pour vivre quelques jours de silence ou une retraite guidée personnellement.",
      locals:
        "Pour les habitants de Budapest et les expatriés, nous proposons le Sacrement de Réconciliation en plusieurs langues, la direction spirituelle et nos soirées missionnaires mensuelles.",
      pilgrims:
        "Nous accueillons régulièrement des autocars de pèlerins en route vers Rome ou Međugorje, ainsi que des familles et voyageurs visitant Budapest pour 2 à 5 jours.",
    },
    items: [
      {
        id: "silence",
        category: "individual",
        title: "Retraite « Entrer dans le Silence »",
        subtitle: "Journées personnelles de silence et de paix",
        description:
          "De temps à autre, chacun a besoin de silence. Nous accueillons toute personne — catholique ou non — désirant passer quelques jours paisibles dans la prière et le repos. Un prêtre ou un frère reste disponible pour un échange spirituel si souhaité.",
        details: [
          "Ouvert à toute personne en recherche sans distinction",
          "Entretien facultatif avec un prêtre ou frère SVD",
        ],
        actionType: "stay",
        actionLabel: "Demander via le formulaire",
        image: "/images/orig-2032226.jpg",
      },
      {
        id: "guided",
        category: "individual",
        title: "Retraite Accompagnée",
        subtitle: "Méditation biblique avec accompagnement quotidien individuel",
        description:
          "Fondée sur l’Écriture Sainte, l’enseignement de l’Église et les textes chrétiens, chaque retraite s’adapte à votre situation personnelle. Les retraitants méditent en silence et rencontrent chaque jour leur accompagnateur.",
        details: [
          "Textes bibliques choisis personnellement pour la méditation",
          "Rencontre personnelle quotidienne avec le père accompagnateur",
        ],
        actionType: "stay",
        actionLabel: "Demander une Retraite Guidée",
        image: "/images/orig-2609030.jpg",
      },
      {
        id: "pilgrim-stopover",
        category: "pilgrims",
        title: "Hébergement pour Pèlerins & Voyageurs",
        subtitle: "Étape vers Rome ou Međugorje & séjours de 2–5 jours en Hongrie",
        description:
          "Nous recevons fréquemment des groupes et voyageurs en pèlerinage vers Rome ou Međugorje pour une halte en pension complète, ainsi que des visiteurs passant 2–3 jours à Budapest ou 5–6 jours entre Buda, Pest, Eger et les bains Széchenyi.",
        details: [
          "Plus de 50 lits en chambres simples et doubles avec salle de bain",
          "Repas adaptés aux horaires de votre voyage",
          "Possibilité de Messe et de confession dans notre chapelle",
        ],
        actionType: "stay",
        actionLabel: "Réserver une Halte Pèlerine",
        image: "/images/exterior-2.jpg",
      },
      {
        id: "spiritual-tourism",
        category: "pilgrims",
        title: "Tourisme Spirituel à Budapest",
        subtitle: "Allier découverte culturelle, repos et renouveau de foi",
        description:
          "Ressourcez votre corps et votre esprit au bord du Danube. Outre un confort abordable et une cuisine locale, notre équipe aide les groupes à combiner visites (Château de Buda, Église rupestre, Basilique Saint-Étienne, Eger) et temps de prière.",
        details: [
          "Séjour court de 2–3 jours ou circuit de 5 jours en Hongrie",
          "Idéal pour pèlerinages paroissiaux, familles et groupes de jeunes",
        ],
        actionType: "stay",
        actionLabel: "Demander un Devis Groupe",
        image: "/images/orig-5833911.jpg",
      },
      {
        id: "mecs-cursillo",
        category: "group",
        title: "MÉCS, Cursillo & Retraites Paroissiales",
        subtitle: "Week-ends pour mouvements, jeunes et établissements scolaires",
        description:
          "Tout au long de l’année, la maison accueille les rencontres MÉCS, des week-ends Cursillo de 3,5 jours et des récollections pour lycéens ou confirmands.",
        details: [
          "Pension complète et lieux liturgiques pour paroisses et écoles",
          "Prêtres SVD disponibles pour accompagner les récollections",
        ],
        externalLinks: [
          { label: "www.mecsnapok.hu", url: "https://www.mecsnapok.hu" },
          { label: "www.tetenyicursillo.hu", url: "http://www.tetenyicursillo.hu/" },
        ],
        actionType: "stay",
        actionLabel: "Demander une Retraite de Groupe",
        image: "/images/group-retreat.jpg",
      },
      {
        id: "conferences",
        category: "group",
        title: "Colloques, Sessions & Séminaires",
        subtitle: "Cadre serein pour formations religieuses ou civiles",
        description:
          "Avec sa grande salle de 70–100 places et ses quatre salles d’atelier, la maison accueille assemblées diocésaines, formations pédagogiques et séminaires au calme.",
        details: [
          "Gratuité des salles pour les groupes résidant sur place",
          "Projecteur, salles de carrefour et restauration sur place",
        ],
        actionType: "stay",
        actionLabel: "Vérifier la Disponibilité",
        image: "/images/hall-small.jpg",
      },
      {
        id: "reconciliation",
        category: "locals",
        title: "Sacrement de Réconciliation",
        subtitle: "Confessions en hongrois, anglais et langues missionnaires",
        description:
          "Nos prêtres SVD sont à votre disposition pour vivre la miséricorde de Dieu dans le sacrement du pardon. Outre le hongrois et l’anglais, sur rendez-vous il est possible de se confesser en polonais, indonésien, hindi, roumain et portugais.",
        details: [
          "Sur rendez-vous via formulaire ou téléphone (+36 30 749 1379 / +36 1 424 0347)",
          "Confesseurs sur place : P. Ferenc, P. Lourdu et P. Benvin Sebastian",
        ],
        actionType: "confession",
        actionLabel: "Prendre Rendez-vous",
        image: "/images/orig-5963830.jpg",
      },
      {
        id: "direction",
        category: "locals",
        title: "Accompagnement Spirituel",
        subtitle: "Entretien confidentiel avec un prêtre ou un frère à l’écoute",
        description:
          "Il n’est pas toujours aisé de partager ce qui touche au plus profond de notre vie ; beaucoup cherchent pourtant une écoute bienveillante et spirituelle. Nous vous accueillons volontiers sur rendez-vous.",
        details: [
          "Salon calme réservé à l’entretien spirituel",
          "Proposez en ligne trois dates et heures souhaitées",
        ],
        actionType: "spiritual",
        actionLabel: "Demander un Entretien",
        image: "/images/orig-6398544.jpg",
      },
    ],
  },
  community: {
    heading: "Rencontres des Amis de la Mission",
    timing: "Chaque dernier dimanche du mois",
    lead: "Notre rassemblement mensuel ouvert réunissant habitants, jeunes et missionnaires internationaux — sans limite d’âge.",
    steps: [
      {
        time: "Après-midi",
        title: "Jeunes pour la Mission",
        desc: "En début d’après-midi, le groupe des jeunes missionnaires se retrouve à la maison.",
      },
      {
        time: "17h15",
        title: "Adoration Eucharistique",
        desc: "Prière silencieuse et adoration commune à la chapelle.",
      },
      {
        time: "18h00",
        title: "Messe & Témoignage Missionnaire",
        desc: "Messe animée par nos missionnaires et la chorale des jeunes, suivie d’une conférence sur la mission.",
      },
      {
        time: "Partage",
        title: "« Missziós pogácsa » & Thé",
        desc: "Temps fraternel au réfectoire autour de petits feuilletés hongrois traditionnels et d’un thé.",
      },
    ],
    galleryLabel: "Instants de vie des Amis de la Mission (20 photos)",
    galleryExpand: "Voir les 20 photos",
    galleryCollapse: "Réduire la galerie",
  },
  scheduleAndReflection: {
    scheduleHeading: "Calendrier & Rythme",
    scheduleNote:
      "Contactez notre secrétariat pour connaître les dates disponibles ou rejoignez notre soirée missionnaire mensuelle.",
    recurringBox: {
      label: "Soirée Mensuelle Ouverte",
      title: "Amis de la Mission — Chaque dernier dimanche du mois dès 17h15",
      desc: "17h15 Adoration, 18h00 Messe avec chorale des jeunes, témoignage missionnaire et collation au réfectoire.",
    },
    pastArchiveLabel: "Archives récentes de notre bulletin hongrois :",
    events: [
      {
        date: "12 Mars",
        title: "Écriture Sainte et Vie Quotidienne (HU)",
        link: "/images/poster-szit.jpg",
      },
      {
        date: "13–16 Mars",
        title: "Cursillo Hommes d’Esztergom (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "20–23 Mars",
        title: "Cursillo Femmes (HU)",
        link: "https://www.bpcursillo.hu/jelentkezes",
      },
      {
        date: "28–30 Mars",
        title: "Retraite de Carême (HU)",
        link: "https://verbita.hu/hu/news/item:Nagybojti-lelkigyakorlat-2025",
      },
      {
        date: "2–4 Mai",
        title: "Journées de Retraite MÉCS (HU)",
        link: "https://mecshonlap.hu/mnhreszletek26530098/",
      },
    ],
    reflectionLabel: "Méditation Spirituelle • Viatique",
    reflectionTitle: "Marcher dans la Lumière de l’Amour",
    scripture: "« En lui était la vie, et la vie était la lumière des hommes ».",
    scriptureRef: "Jean 1,4",
    paragraphs: [
      "Jésus est venu parmi nous, apportant l’amour du Père comme Emmanuel — Dieu avec nous. Pourtant, en regardant le monde, nous voyons souvent l’obscurité dans les cœurs et les esprits. Il est né précisément pour vaincre cette nuit par la force de l’amour.",
      "Jésus peut-il vaincre ces ténèbres ? Oui — non sans nous, mais avec notre coopération. Il s’est fait l’un de nous afin de lutter à nos côtés sur le chemin difficile vers le salut éternel.",
    ],
    closingThought:
      "Ensemble, par la force de l’amour, les ténèbres sont vaincues chaque fois que nous vivons par Lui, avec Lui et en Lui.",
  },
  pricing: {
    heading: "Tarifs",
    effectiveDate: "En vigueur au 1er février 2026",
    intro:
      "Malgré notre situation dans la capitale, nos tarifs d’hébergement et de repas restent modestes afin d’accueillir pèlerins, familles et retraitants. Les recettes soutiennent l’œuvre missionnaire SVD en Hongrie.",
    currencyDefault: "EUR",
    currencyToggleNote: "Basculer entre Tarifs Internationaux (€) et Tarifs Hongrois (HUF)",
    huf: {
      accommodationTitle: "Hébergement (HUF)",
      accommodation: [
        {
          label: "Adultes — chambre double (2 lits)",
          note: "+ 650 Ft taxe de séjour (IFA, 18 ans et +)",
          price: "10 000 Ft / pers. / nuit",
        },
        {
          label: "Adultes — chambre simple (1 lit)",
          note: "+ 650 Ft taxe de séjour (IFA, 18 ans et +)",
          price: "12 000 Ft / pers. / nuit",
        },
        {
          label: "Étudiants / Jeunes",
          note: "Groupes de jeunes et scolaires",
          price: "8 000 Ft / pers. / nuit",
        },
        {
          label: "Jeunes 13–18 ans avec parents",
          note: "Tarif famille",
          price: "7 000 Ft / pers. / jour",
        },
        {
          label: "Enfants 6–12 ans avec parents",
          note: "Tarif famille",
          price: "6 000 Ft / pers. / jour",
        },
        {
          label: "Moins de 6 ans avec parents",
          note: "Sans lit supplémentaire",
          price: "Gratuit",
        },
      ],
      mealsTitle: "Repas (HUF)",
      meals: [
        {
          label: "Petit-déjeuner ou souper froid",
          note: "Servi au réfectoire",
          price: "2 200 Ft / personne",
        },
        {
          label: "Déjeuner ou dîner chaud",
          note: "Plat principal chaud",
          price: "3 200 Ft / personne",
        },
      ],
      hallsTitle: "Salles de Conférence (HUF)*",
      halls: [
        {
          label: "Grande salle (min. 4 heures)",
          note: "Moins de 4 heures : 6 000 Ft / heure",
          price: "5 500 Ft / heure",
        },
        {
          label: "Petite salle (min. 4 heures)",
          note: "Moins de 4 heures : 4 500 Ft / heure",
          price: "3 500 Ft / heure",
        },
        {
          label: "Plusieurs salles ensemble",
          note: "Quel que soit le nombre de salles",
          price: "5 500 Ft / heure",
        },
      ],
      hallsWaiver:
        "* Les groupes séjournant la nuit ne paient pas la location des salles.",
      discountsNote:
        "Les organisateurs de grands groupes (45–50 personnes) peuvent demander un tarif préférentiel sur l’hébergement.",
    },
    eur: {
      accommodationTitle: "Hébergement (EUR — dès le 01/02/2026)",
      accommodation: [
        {
          label: "Adultes — Chambre simple (1 lit)",
          note: "+ 2 € taxe de séjour / nuit (18 ans et +)",
          price: "35 € / pers. / nuit",
        },
        {
          label: "Adultes — Chambre double (2 lits)",
          note: "+ 2 € taxe de séjour / nuit (18 ans et +)",
          price: "30 € / pers. / nuit",
        },
        {
          label: "Étudiants / Jeunes",
          note: "En chambres de 2 lits",
          price: "20 € / pers. / nuit",
        },
        {
          label: "Jeunes 13–18 ans (avec parents)",
          note: "Tarif famille",
          price: "18 € / pers. / nuit",
        },
        {
          label: "Enfants 6–12 ans (avec parents)",
          note: "Tarif famille",
          price: "16 € / pers. / nuit",
        },
        {
          label: "Moins de 6 ans (avec parents)",
          note: "Sans lit supplémentaire",
          price: "Gratuit",
        },
      ],
      mealsTitle: "Repas (EUR)",
      meals: [
        {
          label: "Petit-déjeuner ou souper froid",
          note: "Au réfectoire de la maison",
          price: "10 € / personne",
        },
        {
          label: "Déjeuner deux plats ou dîner chaud",
          note: "Adapté à votre horaire",
          price: "12 € / personne",
        },
      ],
      missionSupportNote:
        "Tarif officiel en Euros pour nos hôtes internationaux et pèlerins. Salles gratuites pour les groupes hébergés.",
    },
    calculator: {
      heading: "Estimateur de Séjour",
      subtitle: "Combinez adultes, étudiants et enfants pour une estimation immédiate.",
      currencyLabel: "Devise",
      adultsDouble: "Adultes (Chambre double)",
      adultsSingle: "Adultes (Chambre simple)",
      students: "Étudiants",
      children13_18: "Jeunes (13–18 ans)",
      children6_12: "Enfants (6–12 ans)",
      nightsLabel: "Nuits (0 = location de salle seule)",
      mealsHeading: "Repas quotidiens",
      breakfast: "Petit-déjeuner",
      lunch: "Déjeuner",
      dinner: "Dîner chaud",
      hallHeading: "Location de salle (tarif jour HUF)",
      hallNone: "Aucune salle",
      hallLarge: "Grande salle / plusieurs salles",
      hallSmall: "Petite salle d’atelier",
      hallHours: "Heures",
      freeHallMessage: "Séjour avec nuitée : utilisation des salles offerte.",
      estimatedTotal: "Total estimé",
      taxNote: "Inclut la taxe de séjour adulte (650 Ft ou 2 € / adulte / nuit).",
      transferBtn: "Joindre l’estimation au formulaire",
    },
  },
  heritage: {
    heading: "Notre Fondateur & Communauté Missionnaire",
    arnold: {
      title: "Saint Arnold Janssen",
      years: "1837 – 1909",
      p1: "Arnold Janssen est né en 1837 à Goch en Allemagne. Ordonné prêtre, il enseigna longtemps les mathématiques tout en promouvant l’Apostolat de la Prière, discernant le besoin d’un séminaire missionnaire.",
      p2: "En raison du Kulturkampf, il passa en 1875 dans le village néerlandais de Steyl, acquit une ancienne auberge et y fonda la Société du Verbe Divin.",
      p3: "Le Père Arnold fonda également deux congrégations féminines : les Sœurs Missionnaires Servantes du Saint-Esprit et les Sœurs de l’Adoration. Aujourd’hui les trois congrégations servent dans plus de 70 pays.",
    },
    verbita: {
      title: "Les Missionnaires du Verbe Divin (Verbiták)",
      p1: "Nous sommes frères et prêtres de la Société du Verbe Divin (Societas Verbi Divini — SVD), venus de diverses nations et cultures pour annoncer la Bonne Nouvelle en Hongrie.",
      p2: "Notre site de Budapest abrite la communauté missionnaire Nazareth et la Maison de Retraite Saint-Arnold, accueillant chaque hôte au cœur d’une communauté priante.",
      links: [
        { label: "www.divineword.org (SVD Monde)", url: "https://www.divineword.org" },
        { label: "www.verbita.hu (SVD Hongrie)", url: "https://www.verbita.hu" },
        { label: "www.steyler.eu/svd (Europe)", url: "https://www.steyler.eu/svd" },
      ],
    },
  },
  forms: {
    heading: "Formulaires d’Inscription & Contact",
    notice:
      "Merci de noter qu’un délai minimum d’une semaine est demandé dans tous les cas. Téléphone : +36 30 749 1379, +36 30 726 5312 ou +36 1 424 0347.",
    demoDisclaimer:
      "Aperçu démo : en production, la demande est transmise directement au secrétariat de la maison.",
    tabs: {
      stay: "Séjour / Retraite",
      confession: "Confession",
      spiritual: "Direction Spirituelle",
      question: "Question Générale",
    },
    fields: {
      name: "Nom Complet (ou Groupe) *",
      email: "Adresse E-mail *",
      phone: "Numéro de Téléphone *",
      programType: "Type de Séjour",
      programOptions: [
        "Retraite « Entrer dans le Silence »",
        "Retraite Accompagnée",
        "Hébergement Pèlerins / Voyageurs",
        "Séjour 2–5 jours à Budapest / Hongrie",
        "Retraite de Groupe / Colloque",
      ],
      arrival: "Date d’Arrivée *",
      departure: "Date de Départ *",
      guests: "Nombre d’Hôtes *",
      rooms: "Préférence de Chambre (Simple / Double)",
      meals: "Repas souhaités (Petit-déjeuner / Déjeuner / Dîner)",
      confessor: "Prêtre Souhaité",
      confessors: [
        "P. Ferenc Juhos, SVD",
        "P. Lourdu, SVD",
        "P. Benvin Sebastian, SVD",
        "Tout prêtre SVD disponible",
      ],
      language: "Langue Souhaitée",
      languages: [
        "Français / Anglais",
        "Hongrois",
        "Polonais",
        "Indonésien / Hindi / Roumain / Portugais (préciser ci-dessous)",
      ],
      slot1: "1er Créneau Proposé *",
      slot2: "2e Créneau Proposé",
      slot3: "3e Créneau Proposé",
      message: "Message / Demandes particulières",
      gdprConsent: "J’ai lu et j’accepte la",
      gdprLinkText: "Notice de Confidentialité (RGPD PDF)",
      submitStay: "Envoyer l’Inscription",
      submitConfession: "Demander une Confession",
      submitSpiritual: "Demander un Entretien",
      submitQuestion: "Envoyer la Question",
      successTitle: "Merci pour votre message !",
      successBody:
        "Confirmation démo : en production, votre demande est envoyée à irodaszentarnold@gmail.com et szentarnold@verbita.hu.",
      resetBtn: "Envoyer un autre formulaire",
    },
  },
  contact: {
    heading: "Adresses, Téléphones & Accès",
    gpsWarning:
      "Conseil GPS important : en saisissant notre rue, vérifiez toujours le code postal 1223 Budapest (XXIIe arrondissement) !",
    addressTitle: "Adresse",
    addressLines: [
      "Maison Saint-Arnold (Szent Arnold Lelkigyakorlatos Ház)",
      "1223 Budapest (XXIIe arr.), Bajcsy-Zsilinszky utca 3–5., Hongrie",
    ],
    directorLabel: "Directeur (P. Ferenc)",
    officeLabel: "Bureau des Réservations",
    landlineLabel: "Ligne fixe",
    openMaps: "Ouvrir dans Google Maps",
    loadMapTitle: "Carte Interactive Google",
    loadMapDesc:
      "Pour protéger vos données (RGPD), Google Maps ne se charge qu’après votre clic.",
    loadMapBtn: "Afficher la Carte",
    transitHeading: "Transports en Commun à Budapest",
    bkkTimetableLabel: "Horaires Officiels BKK",
    bus150Warning:
      "Info Bus 150 : à l’arrêt « Őszibarack utca », il n’y a souvent personne qui attend — appuyez bien sur le bouton d’arrêt demandé à l’avance !",
    routes: [
      {
        station: "Depuis la Gare de Kelenföld",
        paths: [["Kelenföld vasútállomás → Őszibarack utca : Bus n° 150"]],
      },
      {
        station: "Depuis la Gare Keleti (Est)",
        paths: [
          [
            "Keleti pályaudvar → Kelenföld vasútállomás : Métro ligne M4 (jusqu’au terminus)",
            "Kelenföld vasútállomás → Őszibarack utca : Bus n° 150",
          ],
        ],
      },
      {
        station: "Depuis la Gare Nyugati (Ouest)",
        paths: [
          [
            "Option 1 : Nyugati pu. → Kálvin tér (Métro M3, 4 arrêts) → Kelenföld (Métro M4) → Őszibarack utca (Bus n° 150)",
          ],
          [
            "Option 2 : Nyugati pu. → Móricz Zsigmond körtér (Tramway n° 6) → Jókai Mór utca (Bus n° 33) → Őszibarack utca (Bus n° 150, 3 arrêts)",
          ],
        ],
      },
      {
        station: "Depuis la Gare Déli (Sud)",
        paths: [
          [
            "Option 1 : Déli pu. → Móricz Zsigmond körtér (Tramway n° 61) → Kelenföld (Métro M4) → Őszibarack utca (Bus n° 150)",
          ],
          [
            "Option 2 : Déli pu. → Móricz Zsigmond körtér (Tramway n° 61) → Jókai Mór utca (Bus n° 33) → Őszibarack utca (Bus n° 150, 3 arrêts)",
          ],
        ],
      },
    ],
    partnersHeading: "Œuvres Partenaires & Protection des Données",
    gdprLabel: "Politique de Confidentialité (PDF)",
  },
};
