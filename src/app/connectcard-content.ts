// Tous les textes du site ConnectCard. Aucun texte en dur dans les composants.
// Aucun prix : « Sur devis ». {card} = type de carte en minuscules, {service} = nom du service.

export const fr = {
  meta: {
    title: "ConnectCard : cartes NFC de visite, professionnelles, de membre et scolaires",
    description: "Cartes NFC pour partager vos coordonnées et simplifier les échanges de votre organisation au Cameroun.",
    cardsTitle: "Cartes NFC ConnectCard",
    servicesTitle: "Services complémentaires ConnectCard",
    faqTitle: "Questions et contact | ConnectCard",
  },

  nav: { brand: "ConnectCard", home: "Accueil", cards: "Cartes", services: "Services", faq: "Questions", cta: "Discuter sur WhatsApp" },

  accessibility: {
    mainNavigation: "Navigation principale",
    footerNavigation: "Navigation de pied de page",
    scene: "Scène 3D de démonstration de la carte",
    sceneControls: "Choisir une étape de démonstration",
    colorControl: "Choisir la couleur de la carte",
  },

  hero: {
    title: "Approchez votre carte. Tout s’ouvre.",
    lead: "Votre profil et les informations utiles s’affichent en un geste. Carte de visite, professionnelle, de membre ou scolaire : choisissez l’usage qui vous correspond.",
    cta: "Discuter sur WhatsApp",
    secondaryCta: "Découvrir les cartes",
    note: "Devis sur WhatsApp.",
  },

  profile: {
    videoChoicesLabel: "Choisir un type de carte à voir dans la vidéo",
    videos: [
      { label: "Carte de visite", src: "/videos/connectcard-visite.mp4", ariaLabel: "Vidéo de démonstration de la carte de visite ConnectCard" },
      { label: "Carte professionnelle", src: "/videos/connectcard-professionnelle.mp4", ariaLabel: "Vidéo de démonstration de la carte professionnelle ConnectCard" },
      { label: "Carte de membre", src: "/videos/connectcard-membre.mp4", ariaLabel: "Vidéo de démonstration de la carte de membre ConnectCard" },
      { label: "Carte étudiante", src: "/videos/connectcard-etudiante.mp4", ariaLabel: "Vidéo de démonstration de la carte étudiante ConnectCard" },
    ],
  },


  // Valeurs d’exemple de la scène 3D
  sample: { name: "Awa Mballa", role: "Directrice commerciale", company: "Votre entreprise" },
  phone: { saveLabel: "Enregistrer le contact" },

  scenes: [
    { title: "Une carte, un profil", caption: "Toujours à jour." },
    { title: "Approchez-la du téléphone", caption: "Le profil s’ouvre tout de suite." },
    { title: "À votre image", caption: "Choisissez la couleur, voyez le résultat." },
    { title: "Quelques cas d’usage", caption: "Visite, entreprise, adhésion et école." },
  ],

  customize: {
    title: "Personnalisez votre carte",
    colorLabel: "Couleur",
    hint: "Faites glisser pour choisir.",
    options: [
      { label: "Vert profond", value: "#103c31" },
      { label: "Ocre", value: "#c89a3b" },
      { label: "Papier", value: "#f2f0e7" },
      { label: "Ivoire", value: "#fffdf8" },
    ],
  },

  cards: {
    title: "Quelques cas d’usage",
    price: "Sur devis",
    visite: {
      name: "Carte de visite",
      for: "Pour se présenter.",
      items: ["Profil ouvert par NFC", "Contacts, WhatsApp, site, réseaux", "Enregistrement du contact en un geste", "Modifiable sans réimprimer"],
      cta: "Obtenir un devis",
    },
    professionnelle: {
      name: "Carte professionnelle",
      for: "Pour les équipes d’une entreprise.",
      items: ["Une carte par collaborateur", "Sert aussi de carte de visite", "Poste toujours à jour", "Équipe gérée au même endroit"],
      cta: "Obtenir un devis",
    },
    membre: {
      name: "Carte de membre",
      for: "Pour les associations, ordres et organisations.",
      items: ["Une carte par membre", "Vérification : la personne est bien membre", "Statut mis à jour par l’organisation"],
      cta: "Obtenir un devis",
    },
    scolaire: {
      name: "Carte scolaire",
      for: "Pour les écoles, instituts, centres de formation et bien d’autres.",
      items: ["Une carte pour les élèves, les étudiants et bien d’autres", "Vérification : l’élève est bien inscrit", "Statut mis à jour par l’établissement"],
      cta: "Obtenir un devis",
    },

  },

  services: {
    title: "Des cartes, et tout un écosystème autour",
    intro: "Choisissez les cartes seules, ou ajoutez les outils qui simplifient la gestion de votre organisation. Chaque option se configure selon vos besoins et votre matériel.",
    management: { name: "Application web, site et e-mail pro", text: "Une seule offre pour gérer vos cartes en interne, présenter votre organisation sur le web et configurer les e-mails professionnels de votre équipe. Nous pouvons aussi ajouter à l’application des fonctionnalités sur mesure, définies selon vos besoins." },
    maintenance: { name: "Maintenance et mise à jour", text: "Un accompagnement pour maintenir à jour l’application, le site web et les profils de vos cartes." },
    crm: { name: "Intégration CRM", text: "Reliez les profils et les contacts recueillis à votre CRM, selon les outils utilisés par votre équipe." },
    ai: { name: "Agent IA", text: "Un assistant configuré pour répondre aux demandes courantes et orienter vos contacts selon votre activité." },
    access: { name: "Contrôle d’accès", text: "Utilisez une carte professionnelle ou une carte de visite comme support d’accès, après validation de compatibilité avec vos lecteurs et votre système." },

    delivery: {
      title: "Deux façons de vous équiper",
      individualTitle: "Vendre ou distribuer les cartes",
      individualText: "Commandez les cartes pour votre équipe, vos membres ou vos clients. Chaque carte peut être remise individuellement avec son profil associé.",
      platformTitle: "Gérer les cartes en interne",
      platformText: "Pour une organisation, ajoutez un espace de gestion afin d’administrer les profils, les affectations et les statuts au même endroit. Le périmètre est défini avec vous.",
    },
    more: "Les services complémentaires sont des options : choisissez seulement ceux dont vous avez besoin. Disponibilité et compatibilité à confirmer lors du devis.",
    cta: "Discuter de cette option",
    addonLabel: "Options complémentaires",
    addons: ["Intégration CRM", "Agent IA", "Application web", "Contrôle d’accès*"],
    accessNote: "* Le contrôle d’accès est une option à valider selon le lecteur et l’installation en place.",
  },

  cardSales: {
    addonTitle: "À ajouter à chaque type de carte",
    addonText: "Les options se choisissent à la demande : votre carte peut rester simple ou s’intégrer à vos outils et à votre organisation.",
  },

  faq: {
    title: "Questions",
    items: [
      { q: "Faut-il une application ?", a: "Non, sur la plupart des smartphones récents." },
      { q: "Peut-on modifier après l’impression ?", a: "Oui. Le profil est en ligne, la carte reste la même." },
      { q: "Comment vérifier un membre ou un élève ?", a: "La carte ouvre une page de vérification tenue par l’organisation ou l’établissement." },
      { q: "Quel prix ?", a: "Écrivez-nous sur WhatsApp : type de carte et nombre." },
    ],
  },

  contact: {
    title: "Parlez-nous de votre projet",
    text: "Type de carte, nombre de personnes : nous vous répondons.",
    cta: "Nous écrire sur WhatsApp",
  },

  whatsapp: {
    number: "",
    general: "Bonjour, je souhaite en savoir plus sur ConnectCard.",
    card: "Bonjour, je souhaite un devis pour la {card} de ConnectCard.",
    service: "Bonjour, j’aimerais discuter de cette offre ConnectCard : {service}.",
  },

  footer: { copyright: "© ConnectCard" },
} as const;

export type Fr = typeof fr;
