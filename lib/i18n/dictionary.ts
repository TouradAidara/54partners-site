export type Lang = "fr" | "en"

export type Pillar = {
  num: string
  title: string
  short: string
  desc: string
  items: string[]
}

export type ClientCategory = {
  num: string
  title: string
  desc: string
}

export type Value = {
  title: string
  desc: string
}

export type ApproachPoint = {
  n: string
  label: string
}

export type Dictionary = {
  tagline: string
  nav: {
    home: string
    expertise: string
    clients: string
    contact: string
    cta: string
  }
  hero: {
    kicker: string
    t1: string
    t2: string
    lead: string
    cta1: string
    cta2: string
    note54: string
  }
  home: {
    posText: string
    pillarsEyebrow: string
    pillarsTitle: string
    pillarsLead: string
    learnMore: string
    approachEyebrow: string
    approachTitle: string
    approachText: string
    clientsEyebrow: string
    clientsTitle: string
    allClients: string
    visionEyebrow: string
    visionText: string
    ctaTitle: string
    ctaText: string
    ctaBtn: string
  }
  expertise: {
    eyebrow: string
    title: string
    lead: string
    integratedEyebrow: string
    integratedTitle: string
    integratedText: string
  }
  clientsPage: {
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
  pillars: Pillar[]
  clients: ClientCategory[]
  values: Value[]
  approachPoints: ApproachPoint[]
}

export const dictionary: Record<Lang, Dictionary> = {
  fr: {
    tagline: "Conseil Stratégique, Juridique & Financier",
    nav: {
      home: "Accueil",
      expertise: "Expertises",
      clients: "Clients",
      contact: "Contact",
      cta: "Prendre rendez-vous",
    },
    hero: {
      kicker: "Cabinet de conseil panafricain",
      t1: "Bâtir des entreprises performantes.",
      t2: "mobiliser l’impact pour l’Afrique.",
      lead: "Nous combinons conseil stratégique, expertise juridique & fiscale et mobilisation financière pour accompagner, de bout en bout, les acteurs qui transforment le continent.",
      cta1: "Prendre rendez-vous",
      cta2: "Nos expertises",
      note54: "« 54 » — comme les 54 pays du continent. Notre terrain d’action : l’Afrique tout entière.",
    },
    home: {
      posText:
        "Là où la plupart des cabinets se cantonnent à une seule dimension — stratégie, droit ou finance — 54 Partners orchestre ces deux expertises au sein d’une même équipe, au service d’une ambition commune : la performance et l’impact.",
      pillarsEyebrow: "Nos expertises",
      pillarsTitle: "Deux piliers, une équipe intégrée",
      pillarsLead: "Mobilisables séparément ou de manière intégrée, selon les besoins de chaque client.",
      learnMore: "En savoir plus",
      approachEyebrow: "Notre approche",
      approachTitle: "De la stratégie au closing, sans rupture",
      approachText:
        "Cette combinaison d’expertises nous permet d’accompagner nos clients de bout en bout — de la définition de la stratégie jusqu’à la mobilisation des capitaux et la mise en œuvre opérationnelle — tout en garantissant la sécurité juridique et fiscale de chaque opération.",
      clientsEyebrow: "Nos clients",
      clientsTitle: "Ceux qui font l’Afrique de demain",
      allClients: "Voir tous nos clients",
      visionEyebrow: "Notre vision",
      visionText:
        "Combiner le conseil stratégique et juridique et l’expertise en mobilisation financière, pour créer des entreprises performantes et mobiliser des projets à impact pour le développement de l’Afrique.",
      ctaTitle: "Un projet, une opération, une ambition pour l’Afrique ?",
      ctaText: "Échangeons sur la manière dont nos deux expertises peuvent servir vos objectifs.",
      ctaBtn: "Prendre rendez-vous",
    },
    expertise: {
      eyebrow: "Expertises",
      title: "Deux piliers d’expertise",
      lead: "Notre offre s’articule autour de deux piliers complémentaires, mobilisables séparément ou de manière intégrée selon les besoins du client.",
      integratedEyebrow: "Approche intégrée",
      integratedTitle: "Une équipe, deux expertises, une seule ambition",
      integratedText:
        "Stratégie, droit et finance au sein d’une même équipe : nous accompagnons nos clients de la définition de la stratégie jusqu’au closing et la mise en œuvre, en sécurisant chaque étape.",
    },
    clientsPage: {
      eyebrow: "Clients",
      title: "Ceux que nous accompagnons",
      lead: "54 Partners s’adresse à quatre catégories de clients, qu’il accompagne avec une même exigence d’excellence et d’impact.",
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
      formBtn: "Prendre rendez-vous",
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
    pillars: [
      {
        num: "01",
        title: "Conseil en Stratégie, Investissement & Mobilisation Financière",
        short: "De la vision stratégique à la mobilisation des capitaux, une seule équipe.",
        desc:
          "Nous accompagnons nos clients de la définition de leur stratégie de croissance jusqu’à la mobilisation des financements nécessaires à sa mise en œuvre. En intégrant analyse stratégique et ingénierie financière au sein d’une même équipe, nous éliminons les ruptures entre la vision et son financement — et accélérons la réalisation de projets performants et à impact pour l’Afrique.",
        items: [
          "Stratégie de croissance, de développement et d’implantation",
          "Études de marché, d’opportunités et de faisabilité",
          "Structuration de projets et de programmes à impact (y compris PPP, conseil aux gouvernements et partenaires de développement)",
          "Business plans, modèles économiques et études de rentabilité",
          "Mobilisation de financements (equity, dette, grants, blended finance)",
          "Structuration financière, data rooms et relations avec les DFIs, bailleurs et fonds d’impact",
          "Due diligence (stratégique et transactionnelle), négociation des term sheets et accompagnement jusqu’au closing",
        ],
      },
      {
        num: "02",
        title: "Conseil Juridique & Fiscal",
        short: "Sécurisation juridique, fiscalité, contrats et conformité (OHADA).",
        desc:
          "Nous sécurisons les opérations de nos clients et optimisons leur structuration juridique et fiscale dans le respect des cadres en vigueur.",
        items: [
          "Structuration juridique des opérations et des investissements (OHADA)",
          "Optimisation fiscale légale et conformité réglementaire",
          "Rédaction et négociation de contrats, M&A",
          "Agréments, titres et relations institutionnelles (APIX, ministères, régulateurs)",
          "Droit social, immigration et droit douanier",
          "Veille juridique et réglementaire, gestion du contentieux",
        ],
      },
    ],
    clients: [
      {
        num: "01",
        title: "Les entreprises",
        desc:
          "PME en croissance, groupes nationaux et multinationales cherchant à se développer, se structurer ou s’implanter en Afrique. Nous les accompagnons dans leur stratégie, leur conformité et leur financement.",
      },
      {
        num: "02",
        title: "Les investisseurs",
        desc:
          "Investisseurs locaux et internationaux, fonds d’impact et de private equity à la recherche d’opportunités structurées et de projets à fort potentiel sur le continent.",
      },
      {
        num: "03",
        title: "Les partenaires de développement",
        desc:
          "Institutions de financement du développement (DFIs), bailleurs de fonds, organisations internationales et ONG souhaitant déployer des programmes à impact avec un partenaire local de confiance.",
      },
      {
        num: "04",
        title: "Les gouvernements",
        desc:
          "Ministères, agences publiques et collectivités territoriales cherchant à attirer les investissements, structurer des projets stratégiques et mettre en œuvre des politiques de développement.",
      },
    ],
    values: [
      { title: "Excellence", desc: "Rigueur et qualité dans chaque mission. Nous nous engageons sur des résultats mesurables et documentés." },
      { title: "Impact", desc: "Priorité aux projets créateurs de valeur économique, sociale et environnementale, au service du développement de l’Afrique." },
      { title: "Intégration", desc: "Une approche unifiée combinant stratégie, droit et finance, pour un accompagnement cohérent et sans rupture." },
      { title: "Proximité", desc: "Ancrage local et connaissance terrain. Notre équipe comprend les réalités opérationnelles des marchés africains." },
    ],
    approachPoints: [
      { n: "01", label: "Stratégie, investissement & closing" },
      { n: "02", label: "Sécurité juridique & fiscale" },
    ],
  },
  en: {
    tagline: "Strategic, Legal & Financial Advisory",
    nav: {
      home: "Home",
      expertise: "Expertise",
      clients: "Clients",
      contact: "Contact",
      cta: "Book a meeting",
    },
    hero: {
      kicker: "Pan-African advisory firm",
      t1: "Build high-performing companies.",
      t2: "mobilise impact for Africa.",
      lead: "We combine strategy advisory, legal & tax expertise and capital mobilisation to support — end to end — the players transforming the continent.",
      cta1: "Book a meeting",
      cta2: "Our expertise",
      note54: "“54” — for the continent’s 54 countries. Our arena: the whole of Africa.",
    },
    home: {
      posText:
        "Where most firms confine themselves to a single dimension — strategy, law or finance — 54 Partners orchestrates both within one team, in service of a shared ambition: performance and impact.",
      pillarsEyebrow: "Our expertise",
      pillarsTitle: "Two pillars, one integrated team",
      pillarsLead: "Available separately or in an integrated manner, according to each client’s needs.",
      learnMore: "Learn more",
      approachEyebrow: "Our approach",
      approachTitle: "From strategy to closing, without the gaps",
      approachText:
        "This combination of expertise lets us support our clients end to end — from defining strategy through to mobilising capital and operational implementation — while ensuring the legal and tax security of every transaction.",
      clientsEyebrow: "Our clients",
      clientsTitle: "Those building tomorrow’s Africa",
      allClients: "See all our clients",
      visionEyebrow: "Our vision",
      visionText:
        "Combining strategic and legal advisory with capital-mobilisation expertise, to build high-performing companies and mobilise impact projects for Africa’s development.",
      ctaTitle: "A project, a transaction, an ambition for Africa?",
      ctaText: "Let’s talk about how our two areas of expertise can serve your goals.",
      ctaBtn: "Book a meeting",
    },
    expertise: {
      eyebrow: "Expertise",
      title: "Two pillars of expertise",
      lead: "Our offering is built around two complementary pillars, available separately or in an integrated manner according to the client’s needs.",
      integratedEyebrow: "Integrated approach",
      integratedTitle: "One team, two areas of expertise, a single ambition",
      integratedText:
        "Strategy, law and finance within one team: we support our clients from defining strategy through to closing and implementation, securing every step.",
    },
    clientsPage: {
      eyebrow: "Clients",
      title: "Who we serve",
      lead: "54 Partners serves four client categories, supporting each with the same standard of excellence and impact.",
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
      formBtn: "Book a meeting",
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
    pillars: [
      {
        num: "01",
        title: "Strategy, Investment & Capital Advisory",
        short: "From strategic vision to capital mobilisation, one team.",
        desc:
          "We support our clients from defining their growth strategy through to mobilising the financing needed to deliver it. By combining strategic analysis and financial engineering within one team, we remove the gaps between vision and funding — accelerating the delivery of high-performing, high-impact projects for Africa.",
        items: [
          "Growth, development and market-entry strategy",
          "Market, opportunity and feasibility studies",
          "Structuring of projects and impact programmes (including PPPs and advisory to governments and development partners)",
          "Business plans, economic models and profitability studies",
          "Fundraising (equity, debt, grants, blended finance)",
          "Financial structuring, data rooms and relations with DFIs, donors and impact funds",
          "Due diligence (strategic and transactional), term-sheet negotiation and support through closing",
        ],
      },
      {
        num: "02",
        title: "Legal & Tax Advisory",
        short: "Legal security, tax, contracts and compliance (OHADA).",
        desc: "We secure our clients’ operations and optimise their legal and tax structuring within applicable frameworks.",
        items: [
          "Legal structuring of operations and investments (OHADA)",
          "Lawful tax optimisation and regulatory compliance",
          "Contract drafting and negotiation, M&A",
          "Approvals, licences and institutional relations (APIX, ministries, regulators)",
          "Labour, immigration and customs law",
          "Legal & regulatory monitoring, litigation management",
        ],
      },
    ],
    clients: [
      {
        num: "01",
        title: "Businesses",
        desc: "Growing SMEs, national groups and multinationals looking to expand, structure or establish themselves in Africa. We support their strategy, compliance and financing.",
      },
      {
        num: "02",
        title: "Investors",
        desc: "Local and international investors, impact and private equity funds seeking structured opportunities and high-potential projects across the continent.",
      },
      {
        num: "03",
        title: "Development partners",
        desc: "Development finance institutions (DFIs), donors, international organisations and NGOs seeking to deploy impact programmes with a trusted local partner.",
      },
      {
        num: "04",
        title: "Governments",
        desc: "Ministries, public agencies and local authorities seeking to attract investment, structure strategic projects and implement development policies.",
      },
    ],
    values: [
      { title: "Excellence", desc: "Rigour and quality in every engagement. We commit to measurable, documented results." },
      { title: "Impact", desc: "Priority to projects that create economic, social and environmental value, in service of Africa’s development." },
      { title: "Integration", desc: "A unified approach combining strategy, law and finance, for seamless, coherent support." },
      { title: "Proximity", desc: "Local roots and field knowledge. Our team understands the operational realities of African markets." },
    ],
    approachPoints: [
      { n: "01", label: "Strategy, investment & closing" },
      { n: "02", label: "Legal & tax security" },
    ],
  },
}
