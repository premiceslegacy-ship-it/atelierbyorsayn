export interface MetierQuoteLine { label: string; short?: string; detail: string; amount: number }

/** Devis d'exemple du métier, montré dans le hero et la dictée à Sarah. Montants HT. */
export interface MetierQuote {
  client: string;
  title: string;
  prompt: string;
  spoken: string;
  lines: MetierQuoteLine[];
}

export interface MetierCopy { title: string; text: string }

export interface MetierData {
  slug: string;
  metier: string;
  /** Libellé métier en français naturel, utilisé dans le message WhatsApp ("je suis …"). */
  whatsapp: string;
  /** Message prérempli; l’utilisateur relit et confirme lui-même tout envoi WhatsApp. */
  whatsappHook?: string;
  hero: { headline: string; accent: string; subheadline: string };
  quote: MetierQuote;
  /** Le texte des cinq cartes de fonctions, écrit pour le métier. */
  vignettes: { dictation: MetierCopy; pocket: MetierCopy; team: MetierCopy; hours: MetierCopy; split: MetierCopy };
  /** Trois questions propres au métier; les questions communes (TVA, Sarah, facture électronique) s'ajoutent à l'affichage. */
  faq: { question: string; answer: string }[];
  seo: { title: string; description: string };
}

export const metiers: MetierData[] = [
  {
    slug: "electricien",
    metier: "Électricien",
    whatsapp: "électricien",
    hero: {
      headline: "Le devis de la visite,",
      accent: "dicté en route.",
      subheadline: "Sarah chiffre le tableau, les prises et les liaisons avec vos prix. Vous relisez, puis suivez heures et achats jusqu’à la facture.",
    },
    quote: {
      client: "Marc Garcia",
      title: "Remise aux normes du tableau",
      prompt: "Devis pour Marc Garcia : nouveau tableau, huit prises et mise à la terre.",
      spoken: "Devis pour Marc Garcia : remplacement du tableau électrique, huit prises sur lignes dédiées et mise à la terre.",
      lines: [
        { label: "Tableau électrique 3 rangées, pose et câblage", short: "Tableau électrique 3 rangées", detail: "1 forfait × 1 280,00 €", amount: 1280 },
        { label: "Huit prises sur lignes dédiées", detail: "8 u × 120,00 €", amount: 960 },
        { label: "Mise à la terre et liaison équipotentielle", short: "Mise à la terre", detail: "1 forfait × 420,00 €", amount: 420 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez le tableau. Le devis est prêt.", text: "Tableau, prises, mise à la terre : Sarah pose les lignes avec vos prix. Vous relisez, vous envoyez." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos du tableau, tâches faites, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et son électricien." },
      hours: { title: "Chaque heure a son chantier.", text: "Les heures pointées entrent dans le coût du chantier, avec le matériel acheté." },
      split: { title: "Un achat, deux chantiers.", text: "Le câble acheté pour deux chantiers se répartit, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Mes équipes peuvent-elles noter leurs heures ?", answer: "Oui, depuis leur téléphone, selon les accès que vous leur donnez. Vous retrouvez les heures par chantier." },
      { question: "Puis-je recevoir des demandes de devis de mes clients ?", answer: "Oui, grâce à une page partageable où le client décrit son besoin. Rien ne garantit qu’il en enverra : vous lisez chaque demande et vous y répondez." },
      { question: "Puis-je connaître ma marge avant la fin du chantier ?", answer: "Oui, c’est une estimation à partir des heures, achats et dépenses déjà saisis. Ce qui n’est pas encore saisi n’y figure pas, et le reste à faire n’est pas prévu." },
    ],
    seo: {
      title: "Logiciel devis électricien | Devis et suivi de chantier - Atelier",
      description: "Dictez vos devis d’électricité à Sarah, avec vos prix. Heures, achats et marge de chaque chantier suivis dans le même outil.",
    },
  },
  {
    slug: "plombier",
    metier: "Plombier / CVC",
    whatsapp: "plombier-chauffagiste",
    hero: {
      headline: "Le devis de dépannage,",
      accent: "dicté sur place.",
      subheadline: "Sarah chiffre la panne avec vos forfaits et vos tarifs. Contrats d’entretien, heures et pièces restent au même endroit.",
    },
    quote: {
      client: "Hélène Lefèbvre",
      title: "Remplacement du chauffe-eau",
      prompt: "Dépannage chez Hélène Lefèbvre : chauffe-eau de 200 litres à remplacer.",
      spoken: "Dépannage chez Hélène Lefèbvre : dépose du vieux chauffe-eau, pose d’un 200 litres avec groupe de sécurité.",
      lines: [
        { label: "Dépose et évacuation de l’ancien ballon", short: "Dépose de l’ancien ballon", detail: "1 forfait × 120,00 €", amount: 120 },
        { label: "Chauffe-eau électrique 200 litres", detail: "1 u × 780,00 €", amount: 780 },
        { label: "Raccordements et groupe de sécurité", detail: "1 forfait × 260,00 €", amount: 260 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez le dépannage. Le devis est prêt.", text: "Déplacement, main-d’œuvre, pièces : Sarah prépare les lignes avec vos forfaits. Vous relisez." },
      pocket: { title: "L’intervention tient dans la poche.", text: "Photos avant-après, tâches faites, heures : tout se note sur place." },
      team: { title: "L’équipe sait où aller.", text: "Chaque intervention a son créneau et son plombier." },
      hours: { title: "Chaque heure a son chantier.", text: "Heures, pièces et déplacements saisis entrent dans le coût du chantier." },
      split: { title: "Une facture, deux chantiers.", text: "Le grossiste facture une fois, vous répartissez entre les chantiers concernés." },
    },
    faq: [
      { question: "Puis-je faire un devis de dépannage depuis mon catalogue ?", answer: "Oui. Vous gardez vos forfaits, vos prestations et vos tarifs dans le catalogue, et Sarah les reprend pour préparer les lignes. Relisez quantités et prix avant d’envoyer." },
      { question: "Comment suivre mes contrats d’entretien ?", answer: "Atelier prépare les factures récurrentes d’un contrat, selon la formule choisie et les réglages du contrat. Vous relisez et validez chaque échéance avant qu’elle soit émise et envoyée." },
      { question: "Puis-je suivre les coûts d’un chantier de chauffage ?", answer: "Oui, à partir des heures, des pièces et des déplacements que vous saisissez. C’est une estimation : ce qui n’est pas saisi n’y figure pas, et le reste à faire n’est pas prévu." },
    ],
    seo: {
      title: "Logiciel devis plombier chauffagiste | Devis et contrats - Atelier",
      description: "Dictez vos devis de dépannage à Sarah, avec vos forfaits. Contrats d’entretien, heures d’intervention et pièces suivis dans le même outil.",
    },
  },
  {
    slug: "menuisier",
    metier: "Menuisier",
    whatsapp: "menuisier",
    hero: {
      headline: "Vos cotes dictées,",
      accent: "le devis déjà chiffré.",
      subheadline: "Sarah reprend vos essences, vos finitions et vos prix. Vous relisez, puis suivez la pose et les heures du chantier.",
    },
    quote: {
      client: "Famille Roux",
      title: "Escalier en chêne",
      prompt: "Devis pour la famille Roux : escalier en chêne de quinze marches, vernis.",
      spoken: "Devis pour la famille Roux : escalier quart tournant en chêne, quinze marches, finition vernis.",
      lines: [
        { label: "Fabrication de l’escalier en chêne", short: "Escalier en chêne", detail: "1 forfait × 3 600,00 €", amount: 3600 },
        { label: "Pose et ajustements", detail: "1 forfait × 900,00 €", amount: 900 },
        { label: "Finition vernis", detail: "15 marches × 30,00 €", amount: 450 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez l’ouvrage. Le devis est prêt.", text: "Essence, dimensions, finition : Sarah prépare les lignes avec vos prix. Vous relisez, vous envoyez." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Étapes de pose, photos, heures : l’équipe note tout depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Chaque pose a son créneau et ses personnes." },
      hours: { title: "Chaque heure a son ouvrage.", text: "Atelier et pose : les heures entrent dans le coût du chantier, avec le bois acheté." },
      split: { title: "Une facture, deux chantiers.", text: "Les panneaux commandés pour deux ouvrages se répartissent, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Mon catalogue peut-il garder mes essences et mes finitions ?", answer: "Oui. Vous y renseignez vos unités, vos dimensions, vos essences et vos finitions, et les calculs du devis les reprennent." },
      { question: "Atelier me dit-il si mon client a droit à des aides ?", answer: "Non. L’éligibilité et le montant se vérifient auprès des organismes concernés. Si vous mentionnez une aide sur un devis, vous saisissez un montant que vous avez contrôlé." },
      { question: "Puis-je suivre plusieurs chantiers de pose en même temps ?", answer: "Oui. Chaque chantier réunit ses tâches et ses personnes. L’avancement affiché dépend de ce que l’équipe renseigne." },
    ],
    seo: {
      title: "Logiciel devis menuisier | Devis et variantes de matériaux - Atelier",
      description: "Dictez vos devis sur mesure à Sarah, avec vos essences, vos finitions et vos prix. Pose, heures et marge suivies par chantier.",
    },
  },
  {
    slug: "peintre",
    metier: "Peintre / Plâtrier",
    whatsapp: "peintre en bâtiment",
    hero: {
      headline: "Mesurez la pièce,",
      accent: "dictez le devis.",
      subheadline: "Sarah chiffre chaque pièce avec vos prestations types et vos prix. Vous relisez, vous envoyez.",
    },
    quote: {
      client: "Julie Bernard",
      title: "Salon et chambre",
      prompt: "Devis pour Julie Bernard : peinture du salon et de la chambre, 64 m² de murs.",
      spoken: "Devis pour Julie Bernard : préparation et peinture deux couches du salon et de la chambre, soixante-quatre mètres carrés de murs.",
      lines: [
        { label: "Préparation des murs", detail: "64 m² × 10,00 €", amount: 640 },
        { label: "Peinture deux couches", detail: "64 m² × 18,00 €", amount: 1152 },
        { label: "Protection et remise en état", detail: "1 forfait × 180,00 €", amount: 180 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez les pièces. Le devis est prêt.", text: "Surfaces, préparation, couches : Sarah prépare les lignes avec vos prestations types." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos avant-après, pièces terminées, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et son peintre." },
      hours: { title: "Chaque heure a son chantier.", text: "Les heures entrent dans le coût du chantier, avec la peinture achetée." },
      split: { title: "Une facture, deux chantiers.", text: "Les pots commandés pour deux chantiers se répartissent, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Puis-je réutiliser mes prestations types ?", answer: "Oui. Vous préparez vos prestations types avec vos lignes et vos tarifs, puis vous les reprenez dans chaque devis." },
      { question: "Atelier calcule-t-il mes surfaces ?", answer: "Vous saisissez les dimensions, et Atelier calcule les quantités à partir de ces mesures. Contrôlez dimensions et unités avant d’envoyer le devis." },
      { question: "Mon client peut-il signer le devis en ligne ?", answer: "Oui, si la signature électronique est activée sur votre compte : le client suit le lien reçu et signe. Le devis n’est accepté qu’une fois la signature confirmée, vérifiez le statut." },
    ],
    seo: {
      title: "Logiciel devis peintre | Chiffrage au m² et suivi de chantier - Atelier",
      description: "Dictez vos devis de peinture à Sarah : surfaces, préparation et couches chiffrées avec vos prix. Heures et marge suivies par chantier.",
    },
  },
  {
    slug: "tolier",
    metier: "Tôlier / Métallier",
    whatsapp: "métallier",
    whatsappHook: "Bonjour Samuel, je souhaite échanger au sujet du chiffrage en métallerie. Merci.",
    hero: {
      headline: "Le devis métal,",
      accent: "chiffré au ml et au m².",
      subheadline: "Vos prix au mètre linéaire, au m² ou à la pièce sont dans le catalogue. Sarah les applique à vos dimensions, vous relisez.",
    },
    quote: {
      client: "SCI Les Tilleuls",
      title: "Garde-corps acier",
      prompt: "Devis pour la SCI Les Tilleuls : garde-corps acier de 6 mètres, thermolaqué.",
      spoken: "Devis pour la SCI Les Tilleuls : garde-corps acier de six mètres linéaires, thermolaqué, avec pose.",
      lines: [
        { label: "Garde-corps acier", detail: "6 ml × 300,00 €", amount: 1800 },
        { label: "Thermolaquage", detail: "6 ml × 90,00 €", amount: 540 },
        { label: "Pose et scellement", detail: "1 forfait × 480,00 €", amount: 480 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez l’ouvrage. Le devis est prêt.", text: "Garde-corps, escalier, portail : Sarah chiffre au mètre ou à la pièce avec votre catalogue." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos de pose, tâches faites, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Atelier le matin, pose l’après-midi : chaque créneau a son chantier." },
      hours: { title: "Chaque heure a son ouvrage.", text: "Heures d’atelier, de pose et acier acheté entrent dans le coût du chantier." },
      split: { title: "Une facture, deux chantiers.", text: "Le fournisseur d’acier facture une fois, vous répartissez entre les ouvrages." },
    },
    faq: [
      { question: "Puis-je chiffrer au mètre linéaire, au m² ou à la pièce ?", answer: "Oui. Vous renseignez unités, dimensions et prix dans le catalogue, et les calculs du devis les reprennent." },
      { question: "Puis-je enregistrer des conditions de prix par client ?", answer: "Oui, dans la fiche du client, si votre formule le permet. Vérifiez les prix repris sur chaque devis avant de l’envoyer." },
      { question: "Puis-je facturer à l’avancement ?", answer: "Oui. Vous renseignez l’avancement, les acomptes et les retenues, et Atelier calcule la situation. Rien n’est émis ni envoyé sans votre confirmation." },
    ],
    seo: {
      title: "Logiciel devis métallier | Catalogue dimensionnel et suivi - Atelier",
      description: "Dictez vos devis métal à Sarah : prix au mètre, au m² ou à la pièce, finitions incluses. Heures d’atelier, pose et marge suivies par ouvrage.",
    },
  },
  {
    slug: "paysagiste",
    metier: "Paysagiste",
    whatsapp: "paysagiste",
    hero: {
      headline: "Le devis de création,",
      accent: "dicté dans le jardin.",
      subheadline: "Sarah chiffre avec vos prix au m² et au ml. Chantiers, sites d’entretien et heures de l’équipe se suivent au même endroit.",
    },
    quote: {
      client: "Jean Petit",
      title: "Terrasse et haie",
      prompt: "Devis pour Jean Petit : terrasse en dalles de 30 m² et haie de 12 mètres.",
      spoken: "Devis pour Jean Petit : terrasse en dalles de trente mètres carrés et haie de douze mètres, plants fournis.",
      lines: [
        { label: "Terrasse en dalles", detail: "30 m² × 100,00 €", amount: 3000 },
        { label: "Haie, plants fournis", detail: "12 ml × 80,00 €", amount: 960 },
        { label: "Évacuation des déblais", detail: "1 forfait × 340,00 €", amount: 340 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez le jardin. Le devis est prêt.", text: "Surfaces, longueurs, plants : Sarah prépare les lignes au m² et au ml avec vos prix." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos du jardin, tâches faites, heures : l’équipe note tout depuis le terrain." },
      team: { title: "L’équipe sait où aller.", text: "Chaque site a son créneau et ses personnes, de la création à l’entretien." },
      hours: { title: "Chaque heure a son site.", text: "Les heures entrent dans le coût du chantier, avec les végétaux et les matériaux achetés." },
      split: { title: "Une facture, deux chantiers.", text: "La pépinière facture une fois, vous répartissez entre les chantiers concernés." },
    },
    faq: [
      { question: "Mes équipes peuvent-elles noter leurs heures par site ?", answer: "Oui, depuis leur téléphone, selon les accès que vous leur donnez. Vous retrouvez les heures par site." },
      { question: "Puis-je reprendre mes prestations d’une saison à l’autre ?", answer: "Oui. Vous préparez des prestations types, puis vous les reprenez dans un nouveau devis en changeant les tarifs si besoin." },
      { question: "Les contrats d’entretien se facturent-ils tout seuls ?", answer: "Atelier prépare les factures récurrentes, selon la formule choisie et les réglages du contrat. Vous relisez et validez chaque échéance avant qu’elle soit émise et envoyée." },
    ],
    seo: {
      title: "Logiciel devis paysagiste | Contrats et suivi de chantier - Atelier",
      description: "Dictez vos devis de création à Sarah, avec vos prix au m² et au ml. Contrats d’entretien, planning et heures de l’équipe dans le même outil.",
    },
  },
  {
    slug: "macon",
    metier: "Maçon / Rénovation",
    whatsapp: "maçon",
    hero: {
      headline: "Vos devis et situations",
      accent: "sans calculette.",
      subheadline: "Sarah chiffre le devis avec vos prix. Avancement, acomptes et retenue de garantie se calculent ensuite dans Atelier.",
    },
    quote: {
      client: "Camille Faure",
      title: "Ouverture dans un mur porteur",
      prompt: "Devis pour Camille Faure : ouverture de 2,40 m dans un mur porteur, avec poutre.",
      spoken: "Devis pour Camille Faure : ouverture de deux mètres quarante dans un mur porteur, étaiement, poutre et reprise des enduits.",
      lines: [
        { label: "Étaiement et ouverture", detail: "1 forfait × 1 900,00 €", amount: 1900 },
        { label: "Poutre et appuis", detail: "1 forfait × 1 250,00 €", amount: 1250 },
        { label: "Reprise des enduits", detail: "1 forfait × 680,00 €", amount: 680 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez le chantier. Le devis est prêt.", text: "Ouverture, poutre, enduits : Sarah prépare les lignes avec vos prix. Vous relisez." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos, tâches faites, heures : le compagnon note tout depuis le chantier." },
      team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et ses compagnons." },
      hours: { title: "Chaque heure a son chantier.", text: "Heures, matériaux et sous-traitance s’additionnent dans le coût du chantier." },
      split: { title: "Une facture, deux chantiers.", text: "Le négoce facture une fois, vous répartissez entre les chantiers concernés." },
    },
    faq: [
      { question: "Comment saisir une retenue de garantie ?", answer: "Vous l’enregistrez avec ses conditions sur le chantier concerné. La libération de la retenue reste à suivre selon votre contrat." },
      { question: "Puis-je suivre les coûts de mes sous-traitants ?", answer: "Oui. Vous rattachez au chantier les factures et dépenses que vous enregistrez. L’estimation de marge ne compte pas ce qui est absent du suivi." },
      { question: "Atelier calcule-t-il les aides de rénovation ?", answer: "Non. L’éligibilité et le montant se vérifient auprès des organismes concernés. Atelier ne calcule pas l’aide et ne garantit pas son obtention." },
    ],
    seo: {
      title: "Logiciel pour maçon | Situations de travaux et dépenses - Atelier",
      description: "Dictez vos devis de maçonnerie à Sarah, avec vos prix. Situations, acomptes, retenue de garantie et dépenses suivis par chantier.",
    },
  },
  {
    slug: "couvreur",
    metier: "Couvreur / Zingueur",
    whatsapp: "couvreur-zingueur",
    hero: {
      headline: "Le devis de toiture,",
      accent: "dicté depuis la rue.",
      subheadline: "Couverture, zinguerie, fournitures : Sarah chiffre avec vos ouvrages et vos prix. Vous relisez, vous validez chaque envoi.",
    },
    quote: {
      client: "Paul Girard",
      title: "Réfection de toiture",
      prompt: "Devis pour Paul Girard : toiture de 80 m² en tuiles, avec gouttières zinc.",
      spoken: "Devis pour Paul Girard : réfection d’une toiture de quatre-vingts mètres carrés en tuiles, avec gouttières en zinc.",
      lines: [
        { label: "Dépose et évacuation", detail: "80 m² × 24,00 €", amount: 1920 },
        { label: "Pose de tuiles", detail: "80 m² × 80,00 €", amount: 6400 },
        { label: "Gouttières zinc", detail: "14 ml × 70,00 €", amount: 980 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez la toiture. Le devis est prêt.", text: "Couverture, zinguerie, fournitures : Sarah prépare les lignes avec vos ouvrages. Vous relisez." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos de la toiture, tâches faites, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et ses couvreurs." },
      hours: { title: "Chaque heure a son chantier.", text: "Heures, fournitures et locations entrent dans le coût du chantier." },
      split: { title: "Une facture, deux chantiers.", text: "Les tuiles commandées pour deux toitures se répartissent, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Mon catalogue reprend-il mes ouvrages et mes tarifs ?", answer: "Oui. Vous y renseignez vos ouvrages et vos prix, et les calculs du devis les reprennent." },
      { question: "Puis-je demander un acompte à l’acceptation du devis ?", answer: "Oui. Vous préparez l’acompte selon les conditions que vous fixez, vous validez vous-même l’émission et l’envoi, et le solde se suit sur le chantier." },
      { question: "Puis-je facturer un dépannage rapidement ?", answer: "Oui. Vous renseignez les prestations de l’intervention, puis vous relisez montant, client et échéance avant d’envoyer." },
    ],
    seo: {
      title: "Logiciel devis couvreur | Devis de couverture et suivi - Atelier",
      description: "Dictez vos devis de toiture à Sarah : couverture, zinguerie et fournitures avec vos prix. Acomptes, relances et marge suivis par chantier.",
    },
  },
  {
    slug: "charpentier",
    metier: "Charpentier bois",
    whatsapp: "charpentier",
    hero: {
      headline: "Fabrication et pose,",
      accent: "un seul devis dicté.",
      subheadline: "Sarah chiffre avec vos essences, vos sections et vos coefficients. Heures d’atelier et achats de bois suivent le chantier.",
    },
    quote: {
      client: "Famille Dubois",
      title: "Charpente traditionnelle",
      prompt: "Devis pour la famille Dubois : charpente en chêne de 60 m², fabrication et pose.",
      spoken: "Devis pour la famille Dubois : charpente traditionnelle en chêne sur soixante mètres carrés, fabrication en atelier et pose.",
      lines: [
        { label: "Fabrication en atelier", detail: "1 forfait × 5 800,00 €", amount: 5800 },
        { label: "Levage et pose", detail: "1 forfait × 2 400,00 €", amount: 2400 },
        { label: "Quincaillerie et traitement", detail: "1 forfait × 650,00 €", amount: 650 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez la charpente. Le devis est prêt.", text: "Fabrication, levage, pose : Sarah prépare les lignes avec vos essences et vos coefficients." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos du levage, tâches faites, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Atelier ou pose : chaque créneau a son chantier et ses charpentiers." },
      hours: { title: "Chaque heure a son chantier.", text: "Heures d’atelier, de pose et bois acheté entrent dans le coût du chantier." },
      split: { title: "Une facture, deux chantiers.", text: "Le bois commandé pour deux chantiers se répartit, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Puis-je séparer fabrication et pose sur un devis ?", answer: "Oui. Vous structurez le devis par lots, avec vos lignes et vos coûts, puis vous relisez quantités et tarifs." },
      { question: "Les achats de bois comptent-ils dans la marge ?", answer: "Oui, une fois rattachés au chantier. L’estimation compte les coûts saisis et ne prévoit pas le reste à faire." },
      { question: "Comment facturer un chantier long ?", answer: "Vous renseignez le pourcentage d’avancement et les montants déjà facturés, et Atelier calcule la situation. Rien n’est émis ni envoyé sans votre confirmation." },
    ],
    seo: {
      title: "Logiciel devis charpentier | Chiffrage fabrication et pose - Atelier",
      description: "Dictez vos devis de charpente à Sarah, avec vos essences et vos coefficients. Fabrication, pose, situations et achats de bois suivis par chantier.",
    },
  },
  {
    slug: "carreleur",
    metier: "Carreleur / Mosaïste",
    whatsapp: "carreleur",
    hero: {
      headline: "Fourniture et pose",
      accent: "chiffrées à la dictée.",
      subheadline: "Sarah sépare préparation, fourniture et pose avec vos prix. Vous relisez, puis suivez les heures et les achats du chantier.",
    },
    quote: {
      client: "Inès Marchand",
      title: "Carrelage de la cuisine",
      prompt: "Devis pour Inès Marchand : carrelage de la cuisine, 18 m², fourniture et pose.",
      spoken: "Devis pour Inès Marchand : carrelage de cuisine sur dix-huit mètres carrés, préparation du sol, fourniture et pose.",
      lines: [
        { label: "Préparation du sol", detail: "18 m² × 20,00 €", amount: 360 },
        { label: "Carreaux grès cérame, fourniture", short: "Carreaux, fourniture", detail: "18 m² × 45,00 €", amount: 810 },
        { label: "Pose et joints", detail: "18 m² × 50,00 €", amount: 900 },
      ],
    },
    vignettes: {
      dictation: { title: "Vous dictez la pose. Le devis est prêt.", text: "Préparation, fourniture, pose : Sarah prépare les lignes séparées avec vos prix." },
      pocket: { title: "Le chantier tient dans la poche.", text: "Photos avant-après, pièces carrelées, heures : tout se note depuis le téléphone." },
      team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et son carreleur." },
      hours: { title: "Chaque heure a son chantier.", text: "Les heures de pose entrent dans le coût du chantier, avec les fournitures achetées." },
      split: { title: "Une facture, deux chantiers.", text: "Le carrelage commandé pour deux chantiers se répartit, avec le lien vers la facture d’origine." },
    },
    faq: [
      { question: "Puis-je séparer fourniture et pose ?", answer: "Oui. Vous présentez des lignes de fourniture et des lignes de pose, avec les prix que vous avez renseignés." },
      { question: "Comment noter les travaux en plus ?", answer: "Vous préparez un avenant, que votre client vérifie et accepte selon votre procédure. Validez le document avant de l’émettre ou de l’envoyer." },
      { question: "Le formulaire en ligne trie-t-il les demandes de devis ?", answer: "Non. La page partageable recueille ce que le client décrit, sans qualifier son besoin ni garantir de demandes. Vous lisez chaque demande." },
    ],
    seo: {
      title: "Logiciel devis carreleur | Devis au m² et suivi de chantier - Atelier",
      description: "Dictez vos devis de pose à Sarah : préparation, fourniture et pose chiffrées avec vos prix. Heures, achats et marge suivis par chantier.",
    },
  },
];

export function getMetierBySlug(slug: string): MetierData | undefined {
  return metiers.find((m) => m.slug === slug);
}
