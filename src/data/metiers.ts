export interface MetierData {
  slug: string;
  metier: string;
  /** Libellé métier en français naturel, utilisé dans le message WhatsApp ("je suis …"). */
  whatsapp: string;
  /** Message prérempli; l’utilisateur relit et confirme lui-même tout envoi WhatsApp. */
  whatsappHook?: string;
  hero: {
    headline: string;
    headlineAccent: string;
    subheadline: string;
    /** Libellé du CTA primaire de la hero (bouton blanc), 4 mots max, orienté action concrète. */
    ctaPrimary: string;
  };
  heroMockup: {
    primaryMetric: {
      label: string;
      status: string;
      value: string;
      target: string;
      progress: string;
      detail: string;
    };
    highlight: {
      badge: string;
      label: string;
      reference: string;
      detail: string;
    };
    latest: {
      label: string;
      time: string;
      reference: string;
      detail: string;
      amount: string;
    };
  };
  problems: {
    title: string;
    items: string[];
  };
  features: {
    title: string;
    items: {
      titre: string;
      description: string;
    }[];
  };
  faq: {
    question: string;
    answer: string;
  }[];
  cta: {
    headline: string;
    subline: string;
  };
  seo: {
    title: string;
    description: string;
  };
  /** Précision affichée sous les formules d'abonnement, propre à certains métiers (ex: module prix matières métal). Absent = rien d'affiché. */
  pricingNote?: string;
  /** Personnalise le bloc "On s'occupe de tout" (offre setup) dans le langage du métier. Absent = fallback générique dans Pricing.tsx. */
  setupOffer?: {
    headline: string;
    subline: string;
  };
}

export const metiers: MetierData[] = [
  {
    slug: "electricien",
    metier: "Électricien",
    whatsapp: "électricien",
    hero: {
      headline: "Vos devis d’électricité, factures et chantiers réunis.",
      headlineAccent: "devis d’électricité",
      subheadline:
        "Rassemblez prestations, quantités et documents par chantier. Vérifiez le taux applicable et les informations avant d’émettre un document.",
      ctaPrimary: "Préparer un devis",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "31%",
        target: "Budget provisoire saisi : 27%",
        progress: "31%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Facture à vérifier",
        reference: "Exemple · rénovation électrique",
        detail: "Montant illustratif : 1 940 € · contrôle avant émission",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Tableau + prises",
        detail: "Exemple · document à vérifier avant envoi",
        amount: "3 780 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un devis d’électricité rassemble prestations, quantités, tarifs et taxes à vérifier.",
        "Les devis sans réponse et factures à échéance demandent un suivi.",
        "Les tarifs du catalogue évoluent avec les coûts d’achat.",
        "Heures et achats de chantier contribuent à une estimation des coûts.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis depuis votre catalogue",
          description:
            "Sélectionnez prestations, quantités et tarifs configurés. Le taux de TVA dépend du chantier et doit être vérifié avant émission.",
        },
        {
          titre: "Relances à vérifier avant envoi",
          description:
            "Suivez devis sans réponse et factures à échéance. Vérifiez le destinataire et le message; aucun envoi sans votre accord.",
        },
        {
          titre: "Estimation des coûts de chantier",
          description:
            "Renseignez heures et achats pour obtenir une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Atelier applique-t-il automatiquement le bon taux de TVA ?",
        answer:
          "Vous renseignez le taux dans le catalogue, puis vérifiez qu’il correspond au logement, aux travaux et aux conditions applicables. Atelier ne détermine pas automatiquement le taux légal.",
      },
      {
        question: "L’équipe peut-elle renseigner ses heures par chantier ?",
        answer:
          "Les membres de l’équipe peuvent saisir leurs heures selon les accès configurés. Vous vérifiez ces données avant de les utiliser pour le suivi des coûts.",
      },
      {
        question: "Le formulaire public garantit-il de recevoir chaque demande ?",
        answer:
          "La page partageable peut recueillir une demande à partir des informations fournies par le client. Elle ne garantit ni demande ni réponse; vérifiez les demandes reçues.",
      },
      {
        question: "Puis-je connaître la marge d’un chantier avant sa fin ?",
        answer:
          "Atelier peut estimer la marge à partir des heures, achats et dépenses saisis. Les coûts manquants et le reste à faire ne sont pas calculés; contrôlez l’estimation avant décision.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Prestations et tarifs à renseigner.",
      subline: "Le paramétrage dépend de vos données, de vos droits et des réglages retenus. Vérifiez le taux applicable avant d’émettre un devis.",
    },
    seo: {
      title: "Logiciel devis électricien | Devis et suivi de chantier - Atelier",
      description:
        "Préparez vos devis d’électricité à partir de prestations et tarifs configurés. Le taux de TVA et les relances restent à vérifier; la marge estimée utilise les coûts saisis.",
    },
    setupOffer: {
      headline: "Prestations et tarifs dans votre catalogue.",
      subline: "Renseignez les lignes et conditions selon votre activité. Vérifiez taux et documents avant usage; le paramétrage dépend des droits de la formule.",
    },
  },
  {
    slug: "plombier",
    metier: "Plombier / CVC",
    whatsapp: "plombier-chauffagiste",
    hero: {
      headline: "Suivez vos interventions et contrats d’entretien.",
      headlineAccent: "interventions et contrats",
      subheadline:
        "Préparez les devis de dépannage, suivez les contrats et rattachez les coûts saisis aux chantiers. Les factures récurrentes dépendent de vos droits et réglages et restent à valider.",
      ctaPrimary: "Suivre mes contrats",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "26%",
        target: "Budget provisoire saisi : 24%",
        progress: "26%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Facture récurrente",
        reference: "Exemple · entretien PAC",
        detail: "Montant indicatif : 840 € · validation avant envoi",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Remplacement ballon",
        detail: "Exemple · document à vérifier avant envoi",
        amount: "1 280 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Le chiffrage d’un dépannage réunit déplacement, main-d’œuvre et pièces.",
        "Les contrats d’entretien comportent des échéances et des interventions à suivre.",
        "Les coûts de pièces, heures et déplacements peuvent être rattachés au chantier.",
        "Les heures d’équipe peuvent être renseignées par intervention.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis de dépannage et d’installation",
          description:
            "Préparez le devis avec vos prestations et tarifs saisis. Vérifiez quantités, prix et taux applicables avant de l’émettre.",
        },
        {
          titre: "Factures récurrentes à valider",
          description:
            "Leur préparation dépend des droits de votre formule et des réglages du contrat. Vérifiez dates, montants et destinataires; validez chaque émission et envoi.",
        },
        {
          titre: "Estimation des coûts de chantier",
          description:
            "Renseignez heures, pièces et déplacements pour une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Puis-je préparer un devis de dépannage depuis mon catalogue ?",
        answer:
          "Oui. Renseignez vos forfaits, prestations et tarifs dans le catalogue, puis vérifiez quantités, prix et taux applicables avant d’émettre le devis.",
      },
      {
        question: "Comment fonctionnent les factures récurrentes d’entretien ?",
        answer:
          "Leur préparation dépend des droits de votre formule et des réglages du contrat. Vérifiez chaque échéance, montant et destinataire; aucun document n’est émis ou envoyé sans votre validation.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Puis-je suivre les coûts d’un chantier CVC ?",
        answer:
          "Vous pouvez estimer les coûts à partir des heures, pièces et déplacements saisis. Les coûts manquants et le reste à faire ne sont pas calculés; vérifiez l’estimation.",
      },
      {
        question: "L’équipe peut-elle renseigner ses heures par intervention ?",
        answer:
          "Les membres de l’équipe peuvent saisir leurs heures selon les accès configurés. Vous vérifiez ces données avant de les utiliser pour le suivi des coûts.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Interventions et contrats à renseigner.",
      subline: "Les factures récurrentes dépendent des droits et réglages de votre formule. Vérifiez chaque document avant émission ou envoi.",
    },
    seo: {
      title: "Logiciel devis plombier chauffagiste | Devis et contrats - Atelier",
      description:
        "Préparez des devis de plomberie et CVC, suivez contrats d’entretien et dépenses saisies. Les factures récurrentes dépendent des droits et réglages; validez chaque émission et envoi.",
    },
    setupOffer: {
      headline: "Interventions et contrats à renseigner.",
      subline: "Les factures récurrentes dépendent des réglages et droits de votre formule; relisez et validez chaque document avant émission ou envoi.",
    },
  },
  {
    slug: "menuisier",
    metier: "Menuisier",
    whatsapp: "menuisier",
    hero: {
      headline: "Préparez vos devis avec des variantes de matériaux.",
      headlineAccent: "variantes de matériaux",
      subheadline:
        "Rassemblez dimensions, essences et finitions dans le devis. Vérifiez les tarifs et les taux de TVA applicables avant de le transmettre.",
      ctaPrimary: "Préparer un devis",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "34%",
        target: "Budget provisoire saisi : 30%",
        progress: "34%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Montant à vérifier",
        reference: "Exemple · aide à la rénovation",
        detail: "Montant saisi à titre illustratif : 1 200 €",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Variante chêne / MDF",
        detail: "Exemple · prix et conditions à vérifier",
        amount: "6 740 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un ouvrage peut comporter plusieurs essences, dimensions et finitions.",
        "Les tarifs et options de pose se retrouvent dans le devis.",
        "Les étapes de pose et les heures d’équipe se suivent par chantier.",
        "L’estimation de marge dépend des heures et achats renseignés.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis avec variantes de matériaux",
          description:
            "Présentez dimensions, essences, finitions et prix renseignés. Vérifiez taux de TVA et montants d’aides éventuels avant de les inclure.",
        },
        {
          titre: "Étapes de pose par chantier",
          description:
            "Rassemblez les tâches et personnes associées à chaque chantier. L’avancement dépend des informations saisies par l’équipe.",
        },
        {
          titre: "Temps et coûts par ouvrage",
          description:
            "Renseignez heures et achats pour une estimation. Les dépenses non saisies et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Le catalogue peut-il reprendre plusieurs unités et matériaux ?",
        answer:
          "Renseignez unités, dimensions, essences et finitions dans le catalogue. Les calculs reprennent ces données; vérifiez quantités, prix et taux avant émission.",
      },
      {
        question: "Atelier détermine-t-il l’éligibilité aux aides de rénovation ?",
        answer:
          "Non. L’éligibilité et le montant doivent être vérifiés auprès des organismes compétents. Si vous mentionnez une aide, saisissez uniquement un montant contrôlé; Atelier ne calcule pas l’aide et ne garantit pas son obtention.",
      },
      {
        question: "Puis-je suivre plusieurs chantiers de pose ?",
        answer:
          "Vous pouvez rassembler tâches et personnes par chantier. L’avancement présenté dépend des informations saisies et tenues à jour par l’équipe.",
      },
      {
        question: "Puis-je connaître la marge d’un ouvrage avant sa livraison ?",
        answer:
          "Atelier peut estimer la marge à partir des heures, achats et dépenses saisis. Les coûts manquants et le reste à faire ne sont pas calculés; contrôlez l’estimation avant décision.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Essences et finitions à renseigner.",
      subline: "Renseignez les variantes et prix matière. Vérifiez les taux et éventuels montants d’aides avant de les inclure.",
    },
    seo: {
      title: "Logiciel devis menuisier | Devis et variantes de matériaux - Atelier",
      description:
        "Préparez des devis de menuiserie avec variantes de matériaux et suivez les coûts saisis. Les taux de TVA et montants d’aides restent à vérifier; Atelier ne détermine pas l’éligibilité.",
    },
    setupOffer: {
      headline: "Essences et finitions à renseigner.",
      subline: "Renseignez les variantes et prix. Vérifiez taux de TVA et éventuels montants d’aides avant de les inclure dans un devis.",
    },
  },
  {
    slug: "peintre",
    metier: "Peintre / Plâtrier",
    whatsapp: "peintre en bâtiment",
    hero: {
      headline: "Préparez vos devis de peinture à partir des surfaces.",
      headlineAccent: "à partir des surfaces",
      subheadline:
        "Renseignez mesures, prestations et matériaux. Vérifiez les taux et montants d’aide avant de les indiquer; Atelier ne détermine pas l’éligibilité.",
      ctaPrimary: "Parler de mes devis",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "29%",
        target: "Budget provisoire saisi : 26%",
        progress: "29%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Solde à vérifier",
        reference: "Exemple · facture de chantier",
        detail: "Montant illustratif : 1 680 € · contrôle avant émission",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Peinture murs et plafonds",
        detail: "Exemple · surface et taux à vérifier",
        amount: "2 960 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "La surface et la préparation déterminent les quantités à chiffrer.",
        "Le taux applicable dépend de la nature des travaux et du logement.",
        "Devis sans réponse et factures à échéance demandent un suivi.",
        "L’estimation des coûts dépend des heures et achats enregistrés.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis de peinture à partir des surfaces",
          description:
            "Saisissez les dimensions et prestations du catalogue. Vérifiez taux de TVA, quantités et prix avant l’émission du devis.",
        },
        {
          titre: "Aides à vérifier avant de les indiquer",
          description:
            "L’éligibilité et le montant restent à vérifier auprès des organismes concernés. Si vous indiquez une aide, saisissez un montant contrôlé; Atelier ne calcule pas l’éligibilité.",
        },
        {
          titre: "Relances à vérifier avant envoi",
          description:
            "Suivez devis sans réponse et factures à échéance. Vérifiez le destinataire et le message; aucun envoi sans votre accord.",
        },
      ],
    },
    faq: [
      {
        question: "Atelier applique-t-il automatiquement le taux de TVA adapté ?",
        answer:
          "Vous renseignez le taux dans le catalogue, puis vérifiez qu’il correspond au logement, aux travaux et aux conditions applicables. Atelier ne détermine pas automatiquement le taux légal.",
      },
      {
        question: "Puis-je réutiliser mes prestations types de peinture ?",
        answer:
          "Vous pouvez préparer des prestations types avec vos lignes et tarifs, puis les reprendre dans un devis. Vérifiez quantités, conditions et montants avant émission.",
      },
      {
        question: "Atelier calcule-t-il les surfaces ?",
        answer:
          "Vous saisissez les dimensions nécessaires; les calculs reprennent ces mesures. Vérifiez les dimensions, unités et quantités avant d’émettre le devis.",
      },
      {
        question: "Comment la marge de chantier est-elle estimée ?",
        answer:
          "Elle peut être estimée à partir des heures, achats et dépenses saisis. Les coûts manquants et le reste à faire ne sont pas calculés; contrôlez l’estimation avant décision.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "La signature électronique est-elle disponible ?",
        answer:
          "Si cette option est activée pour votre compte, le client peut suivre le lien prévu et signer. La signature n’est acquise qu’après sa confirmation; vérifiez le statut reçu.",
      },
    ],
    cta: {
      headline: "Surfaces et prestations à renseigner.",
      subline: "Saisissez mesures et prix; taux et aides restent à vérifier auprès des organismes concernés avant d’émettre un devis.",
    },
    seo: {
      title: "Logiciel devis peintre | Chiffrage au m² et suivi de chantier - Atelier",
      description:
        "Préparez des devis peinture au m² à partir des mesures et tarifs saisis. Vérifiez taux, aides et relances; Atelier ne calcule pas l’éligibilité et la marge reste estimative.",
    },
    setupOffer: {
      headline: "Surfaces et prestations à renseigner.",
      subline: "Saisissez les mesures et tarifs du catalogue. Vérifiez le taux applicable et tout montant d’aide auprès des organismes concernés.",
    },
  },
  {
    slug: "tolier",
    metier: "Tôlier / Métallier",
    whatsapp: "métallier",
    whatsappHook: "Bonjour Samuel, je souhaite échanger au sujet du chiffrage en métallerie. Merci.",
    hero: {
      headline: "Structurez vos devis métal par dimensions et finitions.",
      headlineAccent: "dimensions et finitions",
      subheadline:
        "Rassemblez lignes au mètre ou à la pièce avec les prix saisis dans votre catalogue. Vérifiez les tarifs matière avant de transmettre le devis.",
      ctaPrimary: "Parler de mon chiffrage",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "23%",
        target: "Budget provisoire saisi : 22%",
        progress: "23%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Prix matière saisi",
        reference: "Exemple · aluminium",
        detail: "Tarif illustratif : à confirmer auprès du fournisseur",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Garde-corps avec option inox",
        detail: "Exemple · dimensions et tarifs à vérifier",
        amount: "8 920 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un ouvrage sur mesure combine dimensions, matières et finitions.",
        "Les prix matière saisis dans le catalogue sont à mettre à jour et vérifier.",
        "Les heures d’atelier, de pose et les achats contribuent au coût estimé.",
        "Les devis B2B peuvent regrouper plusieurs lignes et options.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Catalogue dimensionnel",
          description:
            "Renseignez vos unités, dimensions et prix au ml ou au m². Les calculs reprennent les données du catalogue; vérifiez les tarifs avant émission.",
        },
        {
          titre: "Devis avec variantes de finition",
          description:
            "Présentez plusieurs options de matière, finition et dimension dans le devis. Vérifiez prix et conditions avant de le transmettre au client.",
        },
        {
          titre: "Estimation des coûts par ouvrage",
          description:
            "Renseignez heures d’atelier, pose, matières et sous-traitance pour une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
        {
          titre: "Prix matière saisis dans le catalogue",
          description:
            "Les tarifs suivent les informations fournisseur que vous renseignez. Actualisez-les et vérifiez le prix applicable avant de transmettre le devis.",
        },
      ],
    },
    faq: [
      {
        question: "Le catalogue peut-il reprendre mes unités et dimensions ?",
        answer:
          "Renseignez unités, dimensions et prix dans le catalogue. Les calculs reprennent ces données; vérifiez unités, quantités et tarifs avant d’émettre le devis.",
      },
      {
        question: "Puis-je enregistrer des conditions tarifaires par client ?",
        answer:
          "Les conditions peuvent être renseignées dans le dossier client lorsqu’elles sont disponibles dans votre formule. Vérifiez les prix et règles repris sur chaque devis avant émission.",
      },
      {
        question: "Comment préparer une situation de travaux ?",
        answer:
          "Renseignez l’avancement, les acomptes et retenues configurées. Vérifiez le montant obtenu; aucune émission ni aucun envoi ne se fait sans votre confirmation.",
      },
      {
        question: "Puis-je estimer la marge avant la fin d’un chantier ?",
        answer:
          "L’estimation utilise les heures, matières et dépenses saisies. Les coûts manquants et le reste à faire ne sont pas calculés; contrôlez les données avant décision.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Dimensions et tarifs matière à renseigner.",
      subline: "Mettez à jour le catalogue avec des tarifs fournisseur vérifiés. Le périmètre et les réglages dépendent de vos droits.",
    },
    seo: {
      title: "Logiciel devis métallier | Catalogue dimensionnel et suivi - Atelier",
      description:
        "Préparez des devis de métallerie au ml ou au m² avec les tarifs renseignés. Les prix matière sont à mettre à jour et vérifier; la marge utilise les coûts saisis.",
    },
    setupOffer: {
      headline: "Dimensions et tarifs matière à renseigner.",
      subline: "Ajoutez les prix vérifiés dans votre catalogue. Vérifiez dimensions, tarifs et conditions avant d’émettre un devis.",
    },
  },
  {
    slug: "paysagiste",
    metier: "Paysagiste",
    whatsapp: "paysagiste",
    hero: {
      headline: "Suivez devis, contrats d’entretien et chantiers.",
      headlineAccent: "contrats d’entretien",
      subheadline:
        "Préparez les prestations par site et saisissez les coûts utiles au suivi. Les factures récurrentes dépendent de vos droits et réglages et restent à valider.",
      ctaPrimary: "Suivre mes contrats",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "32%",
        target: "Budget provisoire saisi : 28%",
        progress: "32%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Contrat d’entretien",
        reference: "Exemple · résidence",
        detail: "Montant indicatif : 1 150 € · validation avant envoi",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Gazon + clôture",
        detail: "Exemple · quantités et tarifs à vérifier",
        amount: "5 430 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Les tournées regroupent plusieurs sites et tâches.",
        "Les contrats d’entretien comportent des échéances à suivre.",
        "Un devis de création peut mêler surfaces, longueurs et volumes.",
        "La marge estimée dépend des heures, végétaux et matériaux enregistrés.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Factures récurrentes à valider",
          description:
            "Leur préparation dépend des droits de votre formule et des réglages du contrat. Vérifiez dates, montants et destinataires; validez chaque émission et envoi.",
        },
        {
          titre: "Planning de chantiers multi-sites",
          description:
            "Rassemblez sites, tâches et équipes dans le planning. Les disponibilités et l’avancement dépendent des informations tenues à jour par l’équipe.",
        },
        {
          titre: "Devis de création au m² et au ml",
          description:
            "Saisissez dimensions, quantités et prix du catalogue pour préparer le devis. Vérifiez taux de TVA et montants avant émission.",
        },
      ],
    },
    faq: [
      {
        question: "Atelier applique-t-il automatiquement le bon taux de TVA ?",
        answer:
          "Vous renseignez le taux dans le catalogue, puis vérifiez qu’il correspond au logement, aux travaux et aux conditions applicables. Atelier ne détermine pas automatiquement le taux légal.",
      },
      {
        question: "L’équipe peut-elle renseigner ses heures par site ?",
        answer:
          "Les membres de l’équipe peuvent saisir leurs heures selon les accès configurés. Vous vérifiez ces données avant de les utiliser pour le suivi des coûts.",
      },
      {
        question: "Puis-je réutiliser des prestations saisonnières ?",
        answer:
          "Vous pouvez préparer des prestations types, puis les reprendre et modifier les tarifs pour un nouveau devis. Vérifiez les quantités et conditions avant émission.",
      },
      {
        question: "Comment les coûts de végétaux et matériaux sont-ils suivis ?",
        answer:
          "Rattachez les achats enregistrés au chantier concerné. La marge affichée reste une estimation basée sur les coûts saisis, sans prévoir le reste à faire.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Contrats et tournées à cadrer.",
      subline: "Les factures récurrentes dépendent des droits et réglages de votre formule; relisez et validez chaque document avant émission ou envoi.",
    },
    seo: {
      title: "Logiciel devis paysagiste | Contrats et suivi de chantier - Atelier",
      description:
        "Préparez des devis de paysage et suivez contrats, sites et coûts saisis. Les factures récurrentes dépendent des droits et réglages et restent à valider avant envoi.",
    },
    setupOffer: {
      headline: "Prestations et contrats à renseigner.",
      subline: "Les factures récurrentes dépendent des droits et réglages; relisez les échéances et validez chaque document avant émission ou envoi.",
    },
  },
  {
    slug: "macon",
    metier: "Maçon / Rénovation",
    whatsapp: "maçon",
    hero: {
      headline: "Suivez les situations et les coûts saisis par chantier.",
      headlineAccent: "situations et les coûts",
      subheadline:
        "Rassemblez l’avancement déclaré, les acomptes et les dépenses enregistrées. La marge est estimée sur les coûts saisis et ne prévoit pas le reste à faire.",
      ctaPrimary: "Suivre mes chantiers",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "21%",
        target: "Budget provisoire saisi : 20%",
        progress: "21%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Situation de travaux",
        reference: "Exemple · rénovation",
        detail: "Montant illustratif : 12 400 € · avancement à valider",
      },
      latest: {
        label: "Dépense · exemple",
        time: "Exemple fictif",
        reference: "Location de mini-pelle",
        detail: "Exemple · rattachement chantier à vérifier",
        amount: "690 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Les situations d’avancement récapitulent les montants déjà facturés et les acomptes.",
        "Un chantier de rénovation peut associer matériaux, sous-traitance et main-d’œuvre.",
        "Les dépenses terrain se rattachent au chantier concerné.",
        "Une estimation n’inclut pas les heures et factures qui n’ont pas été enregistrées.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Situations de travaux à l’avancement",
          description:
            "Saisissez l’avancement, les acomptes et la retenue configurée. Vérifiez le montant; le document n’est pas émis ni envoyé sans votre confirmation.",
        },
        {
          titre: "Dépenses rattachées au chantier",
          description:
            "Renseignez chaque dépense et associez-la au chantier concerné. Vérifiez montant, fournisseur et catégorie avant de l’enregistrer.",
        },
        {
          titre: "Estimation des coûts du chantier",
          description:
            "Suivez heures, matériaux et dépenses saisis. L’estimation n’inclut pas les coûts manquants et ne prévoit pas le reste à faire.",
        },
      ],
    },
    faq: [
      {
        question: "Atelier applique-t-il automatiquement le taux de TVA adapté ?",
        answer:
          "Vous renseignez le taux dans le catalogue, puis vérifiez qu’il correspond au logement, aux travaux et aux conditions applicables. Atelier ne détermine pas automatiquement le taux légal.",
      },
      {
        question: "Comment renseigner une retenue de garantie ?",
        answer:
          "Vous pouvez enregistrer la retenue et ses conditions pour le chantier concerné. Vérifiez les montants et modalités; la libération reste à suivre selon votre contrat.",
      },
      {
        question: "Puis-je suivre les coûts de mes sous-traitants ?",
        answer:
          "Rattachez au chantier les factures et dépenses que vous enregistrez. L’estimation de marge ne comprend pas les coûts absents du suivi.",
      },
      {
        question: "Puis-je connaître la marge avant d’avoir toutes les factures ?",
        answer:
          "Atelier peut estimer la marge à partir des heures, dépenses et factures saisies. Les coûts manquants et le reste à faire ne sont pas calculés; vérifiez l’estimation.",
      },
      {
        question: "Atelier calcule-t-il l’éligibilité aux aides de rénovation ?",
        answer:
          "Non. L’éligibilité et le montant doivent être vérifiés auprès des organismes compétents. Si vous mentionnez une aide, saisissez uniquement un montant contrôlé; Atelier ne calcule pas l’aide et ne garantit pas son obtention.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
    ],
    cta: {
      headline: "Situations et coûts à renseigner.",
      subline: "Les calculs reprennent l’avancement, les acomptes et coûts saisis; ils ne prévoient pas le reste à faire.",
    },
    seo: {
      title: "Logiciel pour maçon | Situations de travaux et dépenses - Atelier",
      description:
        "Suivez situations, dépenses et heures renseignées par chantier. La marge reste une estimation basée sur les coûts saisis et ne prévoit pas le reste à faire; les aides sont à vérifier.",
    },
    setupOffer: {
      headline: "Situations et conditions à renseigner.",
      subline: "Renseignez avancement, acomptes et retenues. Vérifiez les montants avant émission; la marge estimée ne prévoit pas les coûts futurs.",
    },
  },
  {
    slug: "couvreur",
    metier: "Couvreur / Zingueur",
    whatsapp: "couvreur-zingueur",
    hero: {
      headline: "Préparez vos devis de toiture et suivez les acomptes.",
      headlineAccent: "devis de toiture",
      subheadline:
        "Structurez couverture, zinguerie et fournitures dans un devis. Vérifiez les taux, acomptes et relances avant chaque émission ou envoi.",
      ctaPrimary: "Préparer un devis",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "26%",
        target: "Budget provisoire saisi : 24%",
        progress: "26%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Acompte à vérifier",
        reference: "Exemple · réfection toiture",
        detail: "Montant illustratif : 5 590 € · contrôle avant émission",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Réfection + gouttières",
        detail: "Exemple · document à vérifier avant envoi",
        amount: "18 640 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un devis toiture peut combiner couverture, zinguerie, isolation et accessoires.",
        "Les interventions d’urgence et les acomptes ont des conditions à préciser.",
        "Les achats et locations de chantier contribuent à l’estimation des coûts.",
        "La marge estimée dépend des heures et achats enregistrés.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis toiture au m²",
          description:
            "Préparez couverture, zinguerie et fournitures à partir de votre catalogue. Vérifiez quantités, tarifs et taux de TVA avant émission.",
        },
        {
          titre: "Acomptes et relances à valider",
          description:
            "Préparez ces documents selon les conditions que vous renseignez. Vérifiez montants, échéances et destinataires; chaque envoi reste à confirmer par vous.",
        },
        {
          titre: "Estimation des coûts par toiture",
          description:
            "Renseignez heures, fournitures et locations pour une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Le catalogue reprend-il mes ouvrages et tarifs ?",
        answer:
          "Renseignez vos ouvrages et prix dans le catalogue. Les calculs reprennent ces données; vérifiez quantités, tarifs et taux de TVA avant l’émission du devis.",
      },
      {
        question: "Comment préparer une facture de dépannage ?",
        answer:
          "Renseignez les prestations et conditions de votre intervention, puis relisez le document. Vérifiez montant, client et échéance avant émission ou envoi.",
      },
      {
        question: "Puis-je facturer un acompte à l’acceptation du devis ?",
        answer:
          "Préparez l’acompte selon les conditions que vous avez fixées. Vérifiez le montant et validez vous-même l’émission et l’envoi; le solde reste à suivre selon le chantier.",
      },
      {
        question: "L’équipe peut-elle renseigner ses heures par chantier ?",
        answer:
          "Les membres de l’équipe peuvent saisir leurs heures selon les accès configurés. Vous vérifiez ces données avant de les utiliser pour le suivi des coûts.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Ouvrages et acomptes à renseigner.",
      subline: "Vérifiez quantités, tarifs, taux et conditions d’acompte avant chaque émission ou envoi.",
    },
    seo: {
      title: "Logiciel devis couvreur | Devis de couverture et suivi - Atelier",
      description:
        "Préparez vos devis de couverture au m², suivez acomptes et relances après vérification. La marge estimée repose sur les coûts enregistrés; le reste à faire n’est pas calculé.",
    },
    setupOffer: {
      headline: "Ouvrages et acomptes à renseigner.",
      subline: "Vérifiez tarifs, quantités et conditions de paiement avant émission. Les relances et envois restent à contrôler et valider.",
    },
  },
  {
    slug: "charpentier",
    metier: "Charpentier bois",
    whatsapp: "charpentier",
    hero: {
      headline: "Chiffrez fabrication et pose dans un même suivi.",
      headlineAccent: "fabrication et pose",
      subheadline:
        "Rassemblez sections, essences, heures et avancement. La marge est estimée sur les coûts renseignés et n’anticipe pas le reste à faire.",
      ctaPrimary: "Parler de mes chantiers",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "24%",
        target: "Budget provisoire saisi : 22%",
        progress: "24%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Situation de travaux",
        reference: "Exemple · extension bois",
        detail: "Montant illustratif : 12 400 € · avancement à valider",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Charpente traditionnelle",
        detail: "Exemple · document à vérifier avant envoi",
        amount: "27 900 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un chiffrage de charpente peut distinguer fabrication, pose et levage.",
        "Les achats de bois et leurs factures sont à suivre par chantier.",
        "Les situations d’avancement récapitulent les montants déjà facturés.",
        "La marge estimée dépend des heures et coûts enregistrés.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Chiffrage avec vos coefficients",
          description:
            "Renseignez essences, sections, coefficients et temps dans le catalogue. Vérifiez prix, quantités et taux avant d’émettre le devis.",
        },
        {
          titre: "Acomptes et situations à valider",
          description:
            "Préparez les documents selon les conditions de votre chantier. Vérifiez montants et avancement; chaque émission et envoi nécessite votre accord.",
        },
        {
          titre: "Estimation des coûts de fabrication et pose",
          description:
            "Renseignez heures, bois, quincaillerie et levage pour une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Puis-je séparer fabrication et pose sur mes devis ?",
        answer:
          "Vous pouvez structurer le devis par lots selon vos lignes et coûts renseignés. Vérifiez les quantités, tarifs et conditions avant de l’émettre.",
      },
      {
        question: "Comment préparer une situation sur un chantier long ?",
        answer:
          "Renseignez le pourcentage d’avancement et les montants déjà facturés. Vérifiez le calcul; aucune émission ni aucun envoi ne se fait sans votre confirmation.",
      },
      {
        question: "Les achats de bois sont-ils pris en compte dans la marge ?",
        answer:
          "Rattachez les achats et factures enregistrés au chantier concerné. L’estimation ne comprend que les coûts saisis et ne prévoit pas le reste à faire.",
      },
      {
        question: "L’équipe peut-elle saisir ses heures d’atelier et de pose ?",
        answer:
          "Les membres de l’équipe peuvent saisir leurs heures selon les accès configurés. Vous vérifiez ces données avant de les utiliser pour le suivi des coûts.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Fabrication et pose à suivre.",
      subline: "Renseignez les coûts et l’avancement; la marge reste une estimation basée sur les éléments enregistrés.",
    },
    seo: {
      title: "Logiciel devis charpentier | Chiffrage fabrication et pose - Atelier",
      description:
        "Préparez vos devis de charpente avec les coefficients saisis et suivez les situations. La marge est estimative et n’inclut que les coûts enregistrés.",
    },
    setupOffer: {
      headline: "Essences, sections et temps à renseigner.",
      subline: "Renseignez les coûts et l’avancement par chantier. La marge affichée dépend des données saisies et n’inclut pas les coûts manquants.",
    },
  },
  {
    slug: "carreleur",
    metier: "Carreleur / Mosaïste",
    whatsapp: "carreleur",
    hero: {
      headline: "Préparez vos devis de pose à partir des surfaces.",
      headlineAccent: "à partir des surfaces",
      subheadline:
        "Rassemblez préparation, fournitures et pose dans vos devis. Vérifiez les taux et prix; les estimations de marge reposent uniquement sur les coûts saisis.",
      ctaPrimary: "Préparer un devis",
    },
    heroMockup: {
      primaryMetric: {
        label: "Marge estimée · exemple",
        status: "Exemple fictif",
        value: "29%",
        target: "Budget provisoire saisi : 26%",
        progress: "29%",
        detail: "Calcul sur les coûts saisis ; reste à faire non inclus",
      },
      highlight: {
        badge: "Exemple fictif",
        label: "Facture à vérifier",
        reference: "Exemple · pose de carrelage",
        detail: "Montant illustratif : 2 180 € · contrôle avant émission",
      },
      latest: {
        label: "Devis · exemple",
        time: "Exemple fictif",
        reference: "Salle de bain · pose et finitions",
        detail: "Exemple · document à vérifier avant envoi",
        amount: "4 860 €",
      },
    },
    problems: {
      title: "À suivre dans l’activité",
      items: [
        "Un devis de pose peut inclure dépose, préparation, découpes, fournitures et pose.",
        "Les taux de TVA dépendent du contexte des travaux.",
        "Les achats de matériaux et heures de pose se suivent par chantier.",
        "L’estimation de marge dépend des achats et heures saisis.",
      ],
    },
    features: {
      title: "Fonctions pour votre activité",
      items: [
        {
          titre: "Devis de pose à partir des surfaces",
          description:
            "Saisissez dimensions, préparation et prestations du catalogue. Vérifiez quantités, prix et taux de TVA avant émission.",
        },
        {
          titre: "Relances à vérifier avant envoi",
          description:
            "Suivez devis sans réponse et factures à échéance. Vérifiez le destinataire et le message; aucun envoi sans votre accord.",
        },
        {
          titre: "Estimation des coûts par chantier",
          description:
            "Renseignez heures de pose et fournitures pour une estimation. Les coûts non saisis et le reste à faire n’y figurent pas.",
        },
      ],
    },
    faq: [
      {
        question: "Atelier applique-t-il automatiquement le taux de TVA adapté ?",
        answer:
          "Vous renseignez le taux dans le catalogue, puis vérifiez qu’il correspond au logement, aux travaux et aux conditions applicables. Atelier ne détermine pas automatiquement le taux légal.",
      },
      {
        question: "Puis-je distinguer fourniture et pose ?",
        answer:
          "Présentez les lignes de fourniture et de pose avec les prix que vous avez renseignés. Vérifiez montants, coefficients et coûts avant de transmettre le devis.",
      },
      {
        question: "Comment noter les travaux supplémentaires ?",
        answer:
          "Renseignez un avenant et faites-le vérifier et accepter par le client selon votre procédure. Validez le document avant toute émission ou envoi.",
      },
      {
        question: "Le formulaire public qualifie-t-il la demande de devis ?",
        answer:
          "La page partageable peut recueillir une demande à partir des informations du client. Elle ne qualifie pas automatiquement le besoin et ne garantit pas de réponse; vérifiez les demandes reçues.",
      },
      {
        question: "Factur-X suffit-il pour la facturation électronique ?",
        answer:
          "Non. Le PDF/XML Factur-X généré ne certifie pas chaque facture ni sa transmission. Une plateforme agréée (PA) configurée et autorisée est nécessaire pour transmettre; le calendrier dépend de la taille de l’entreprise et du type de flux. Sans connexion PA activée, le dépôt reste hors Atelier.",
      },
      {
        question: "Comment se déroule le paramétrage ?",
        answer:
          "Le périmètre et le calendrier se confirment selon vos données, les accès de votre formule et les réglages nécessaires. Vérifiez les informations saisies avant usage.",
      },
    ],
    cta: {
      headline: "Surfaces et fournitures à renseigner.",
      subline: "Vérifiez taux, prix et coûts saisis avant d’utiliser documents et estimations.",
    },
    seo: {
      title: "Logiciel devis carreleur | Devis au m² et suivi de chantier - Atelier",
      description:
        "Préparez des devis de carrelage au m² à partir des surfaces et tarifs saisis. Vérifiez les taux de TVA et les coûts; la marge affichée reste estimative.",
    },
    setupOffer: {
      headline: "Préparation et pose à renseigner.",
      subline: "Renseignez prix et quantités; vérifiez les taux, coûts et conditions avant émission.",
    },
  },
];

export function getMetierBySlug(slug: string): MetierData | undefined {
  return metiers.find((m) => m.slug === slug);
}
