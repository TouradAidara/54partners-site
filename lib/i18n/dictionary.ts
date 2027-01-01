export type Lang = "fr" | "en"

export type ExpertiseService = {
  label: string
  desc: string
}

export type Expertise = {
  id: string
  num: string
  title: string
  subtitle: string
  promise: string
  audience: string
  services: ExpertiseService[]
}

export type Sector = {
  title: string
  desc: string
}

export type ApproachPoint = {
  title: string
  desc: string
}

export type Dictionary = {
  tagline: string
  nav: {
    home: string
    cabinet: string
    expertise: string
    sectors: string
    contact: string
    cta: string
  }
  hero: {
    t1: string
    lead: string
    cta1: string
    cta2: string
  }
  home: {
    visionEyebrow: string
    visionP1: string
    visionP2: string
    expertiseEyebrow: string
    expertiseLead: string
    learnMore: string
    sectorsEyebrow: string
    approachEyebrow: string
    approachTitle: string
    closingText: string
  }
  cabinet: {
    eyebrow: string
    title: string
    p1: string
    p2: string
  }
  expertisePage: {
    eyebrow: string
    title: string
    lead: string
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    cityLabel: string
    formTitle: string
    formName: string
    formEmail: string
    formOrg: string
    formMsg: string
    formBtn: string
    formSending: string
    formError: string
    formSubject: string
    phName: string
    phEmail: string
    phOrg: string
    phMsg: string
    sentTitle: string
    sentText: string
  }
  footer: {
    site: string
    contactTitle: string
    rights: string
    made: string
  }
  expertises: Expertise[]
  sectors: Sector[]
  approachPoints: ApproachPoint[]
}

export const dictionary: Record<Lang, Dictionary> = {
  fr: {
    tagline: "L’Afrique des affaires, en confiance.",
    nav: {
      home: "Accueil",
      cabinet: "Cabinet",
      expertise: "Expertises",
      sectors: "Secteurs",
      contact: "Contact",
      cta: "Parler à un associé",
    },
    hero: {
      t1: "Partenaire de confiance du secteur privé en Afrique.",
      lead: "Nous accompagnons les entreprises, les investisseurs et les acheteurs internationaux dans la structuration, la réalisation et la protection de leurs transactions d’affaires.",
      cta1: "Parler à un associé",
      cta2: "Découvrir nos expertises",
    },
    home: {
      visionEyebrow: "Notre vision",
      visionP1:
        "54 Partners est née de la rencontre de professionnels animés par la même ambition de connecter le secteur privé aux opportunités du marché africain. Notre conviction\u00A0: le continent dispose d’immenses leviers de création de valeur, et c’est la qualité des transactions qui permet de les concrétiser.",
      visionP2:
        "Nous agissons en Operating Partners\u00A0: engagés dans l’opération aux côtés de nos clients, de la première analyse jusqu’au résultat visé.",
      expertiseEyebrow: "Nos expertises",
      expertiseLead: "Trois expertises, une même exigence\u00A0: des transactions bien structurées, protégées et menées à terme.",
      learnMore: "En savoir plus",
      sectorsEyebrow: "Nos secteurs de spécialisation",
      approachEyebrow: "Notre approche",
      approachTitle: "L’approche Operating Partners",
      closingText: "De l’opportunité à la transaction.",
    },
    cabinet: {
      eyebrow: "Cabinet",
      title: "Notre vision",
      p1: "54 Partners est née de la rencontre de professionnels animés par la même ambition de connecter le secteur privé aux opportunités du marché africain. Notre conviction\u00A0: le continent dispose d’immenses leviers de création de valeur, et c’est la qualité des transactions qui permet de les concrétiser.",
      p2: "Nous accompagnons les entreprises, les investisseurs et les acheteurs internationaux dans la structuration, la réalisation et la protection de leurs transactions d’affaires. Nous agissons en Operating Partners\u00A0: engagés dans l’opération aux côtés de nos clients, de la première analyse jusqu’au résultat visé.",
    },
    expertisePage: {
      eyebrow: "Expertises",
      title: "Nos expertises",
      lead: "Trois expertises, une même exigence\u00A0: des transactions bien structurées, protégées et menées à terme.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Parlons de votre prochaine étape",
      lead: "Prenez rendez-vous avec nos associés. Nous revenons vers vous sous 48 heures.",
      cityLabel: "Bureau",
      formTitle: "Demande de rendez-vous",
      formName: "Nom & prénom",
      formEmail: "E-mail professionnel",
      formOrg: "Organisation",
      formMsg: "Votre projet en quelques mots",
      formBtn: "Parler à un associé",
      formSending: "Envoi en cours…",
      formError: "Une erreur est survenue. Réessayez, ou écrivez-nous directement à contact@54partners.africa.",
      formSubject: "Nouvelle demande de rendez-vous — 54partners.africa",
      phName: "Aïssatou Diallo",
      phEmail: "vous@organisation.com",
      phOrg: "Nom de l’organisation",
      phMsg: "Contexte, objectifs, échéances…",
      sentTitle: "Merci.",
      sentText: "Votre demande a bien été prise en compte. Un associé vous recontactera sous 48 heures.",
    },
    footer: {
      site: "Navigation",
      contactTitle: "Contact",
      rights: "© 2026 54 Partners. Tous droits réservés.",
      made: "Dakar · Panafricain",
    },
    expertises: [
      {
        id: "investissement",
        num: "01",
        title: "Transactions d’investissement",
        subtitle: "Investment Transactions",
        promise: "Financer vos entreprises et vos projets.",
        audience: "Entreprises, porteurs de projets et investisseurs",
        services: [
          { label: "Préparation à l’investissement", desc: "modèle financier, dossier, mise en conformité." },
          { label: "Recherche de financement", desc: "fonds propres, dette et financement de projet." },
          { label: "Acquisitions et partenariats", desc: "vérifications, négociation et closing." },
        ],
      },
      {
        id: "commerce",
        num: "02",
        title: "Transactions commerciales",
        subtitle: "Trade Transactions",
        promise: "Acheter en Afrique, en toute sécurité.",
        audience: "Acheteurs internationaux, négociants et industriels",
        services: [
          { label: "Accès aux fournisseurs", desc: "identification et vérification des vendeurs et des produits." },
          { label: "Négociation", desc: "prix, contrats et garanties." },
          { label: "Exécution", desc: "contrôle qualité, logistique, documents et sécurisation du paiement." },
        ],
      },
      {
        id: "contentieux",
        num: "03",
        title: "Transactions & contentieux administratifs",
        subtitle: "Administrative Settlements & Disputes",
        promise: "Régler vos différends avec l’administration.",
        audience: "Entreprises de toutes tailles, importateurs et exportateurs",
        services: [
          { label: "Contrôles en cours", desc: "assistance face aux services fiscaux, douaniers et du contrôle économique." },
          { label: "Transaction", desc: "négociation d’un règlement amiable." },
          { label: "Contentieux administratif", desc: "réclamations et recours." },
        ],
      },
    ],
    sectors: [
      { title: "Énergie", desc: "Pétrole et gaz, électricité, énergies renouvelables" },
      { title: "Mines", desc: "Titres, projets, équipements et commerce des minerais" },
      { title: "Industrie", desc: "Transformation locale, équipements et nouvelles unités" },
      { title: "Agriculture", desc: "Production, stockage, transformation et exportation" },
    ],
    approachPoints: [
      { title: "Une équipe dédiée.", desc: "Un associé conduit votre dossier du cadrage à la clôture, avec des spécialistes de chaque expertise." },
      { title: "Une présence dans l’exécution.", desc: "Nous montons les dossiers, négocions et suivons chaque étape avec vos équipes." },
      { title: "Des intérêts alignés.", desc: "Une part de nos honoraires dépend du résultat obtenu." },
      { title: "L’indépendance.", desc: "Nous agissons exclusivement pour nos clients\u00A0: nous ne détenons jamais la marchandise ni les fonds." },
    ],
  },
  en: {
    tagline: "Doing business in Africa, with confidence.",
    nav: {
      home: "Home",
      cabinet: "Firm",
      expertise: "Expertise",
      sectors: "Sectors",
      contact: "Contact",
      cta: "Speak to a partner",
    },
    hero: {
      t1: "The private sector’s trusted partner in Africa.",
      lead: "We support businesses, investors and international buyers in structuring, executing and protecting their business transactions.",
      cta1: "Speak to a partner",
      cta2: "Discover our expertise",
    },
    home: {
      visionEyebrow: "Our vision",
      visionP1:
        "54 Partners was born from the meeting of professionals driven by the same ambition: connecting the private sector to opportunities across the African market. Our conviction: the continent holds immense levers for value creation, and it is the quality of transactions that makes them real.",
      visionP2:
        "We act as Operating Partners: engaged in the transaction alongside our clients, from the first analysis through to the intended outcome.",
      expertiseEyebrow: "Our expertise",
      expertiseLead: "Three areas of expertise, one standard: transactions that are well structured, protected and completed.",
      learnMore: "Learn more",
      sectorsEyebrow: "Our sectors of specialisation",
      approachEyebrow: "Our approach",
      approachTitle: "The Operating Partners approach",
      closingText: "From opportunity to transaction.",
    },
    cabinet: {
      eyebrow: "Firm",
      title: "Our vision",
      p1: "54 Partners was born from the meeting of professionals driven by the same ambition: connecting the private sector to opportunities across the African market. Our conviction: the continent holds immense levers for value creation, and it is the quality of transactions that makes them real.",
      p2: "We support businesses, investors and international buyers in structuring, executing and protecting their business transactions. We act as Operating Partners: engaged in the transaction alongside our clients, from the first analysis through to the intended outcome.",
    },
    expertisePage: {
      eyebrow: "Expertise",
      title: "Our expertise",
      lead: "Three areas of expertise, one standard: transactions that are well structured, protected and completed.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about your next step",
      lead: "Book a meeting with our partners. We’ll get back to you within 48 hours.",
      cityLabel: "Office",
      formTitle: "Meeting request",
      formName: "Full name",
      formEmail: "Work email",
      formOrg: "Organisation",
      formMsg: "Tell us about your project",
      formBtn: "Speak to a partner",
      formSending: "Sending…",
      formError: "Something went wrong. Please try again, or email us directly at contact@54partners.africa.",
      formSubject: "New meeting request — 54partners.africa",
      phName: "Aïssatou Diallo",
      phEmail: "you@organisation.com",
      phOrg: "Organisation name",
      phMsg: "Context, objectives, timeline…",
      sentTitle: "Thank you.",
      sentText: "Your request has been received. A partner will reach out within 48 hours.",
    },
    footer: {
      site: "Navigation",
      contactTitle: "Contact",
      rights: "© 2026 54 Partners. All rights reserved.",
      made: "Dakar · Pan-African",
    },
    expertises: [
      {
        id: "investissement",
        num: "01",
        title: "Investment Transactions",
        subtitle: "",
        promise: "Financing your companies and projects.",
        audience: "Businesses, project sponsors and investors",
        services: [
          { label: "Investment readiness", desc: "financial model, information memorandum, compliance." },
          { label: "Fundraising", desc: "equity, debt and project financing." },
          { label: "Acquisitions & partnerships", desc: "due diligence, negotiation and closing." },
        ],
      },
      {
        id: "commerce",
        num: "02",
        title: "Trade Transactions",
        subtitle: "",
        promise: "Buying from Africa, securely.",
        audience: "International buyers, traders and manufacturers",
        services: [
          { label: "Supplier access", desc: "identification and verification of sellers and products." },
          { label: "Negotiation", desc: "price, contracts and guarantees." },
          { label: "Execution", desc: "quality control, logistics, documentation and payment security." },
        ],
      },
      {
        id: "contentieux",
        num: "03",
        title: "Administrative Settlements & Disputes",
        subtitle: "",
        promise: "Resolving your disputes with public authorities.",
        audience: "Businesses of all sizes, importers and exporters",
        services: [
          { label: "Ongoing audits", desc: "assistance before tax, customs and economic control authorities." },
          { label: "Settlement", desc: "negotiating an amicable settlement." },
          { label: "Administrative litigation", desc: "claims and appeals." },
        ],
      },
    ],
    sectors: [
      { title: "Energy", desc: "Oil & gas, power, renewable energy" },
      { title: "Mining", desc: "Licences, projects, equipment and minerals trade" },
      { title: "Industry", desc: "Local processing, equipment and new plants" },
      { title: "Agriculture", desc: "Production, storage, processing and export" },
    ],
    approachPoints: [
      { title: "A dedicated team.", desc: "A partner leads your engagement from scoping to closing, with specialists from each area of expertise." },
      { title: "Present through execution.", desc: "We build the files, negotiate and follow every step alongside your teams." },
      { title: "Aligned interests.", desc: "Part of our fees depends on the result achieved." },
      { title: "Independence.", desc: "We act exclusively for our clients: we never hold the goods or the funds." },
    ],
  },
}
