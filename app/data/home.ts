import { PRICING_TIERS, SETUP_PRICE, TRIAL_DAYS } from "./site";

const euros = (value: number) => `${value.toLocaleString("fr-FR")} €`;

/** Les questions que posent vraiment les artisans avant de s'équiper, dans leurs mots. */
export const HOME_FAQ = [
  {
    question: "Je ne suis pas à l’aise avec l’informatique. C’est pour moi ?",
    answer: "Oui. Si vous savez envoyer un message vocal, vous savez faire un devis dans Atelier : vous décrivez le chantier à Sarah, elle prépare les lignes avec vos prix, vous relisez. En clé en main, on installe tout avec vous.",
  },
  {
    question: "Sarah peut-elle envoyer un devis sans moi ?",
    answer: "Non. Sarah prépare le brouillon, la relance ou le point chantier. Rien ne part chez votre client tant que vous n’avez pas relu et appuyé sur Envoyer.",
  },
  {
    question: "Je fais mes devis sur Word ou Excel depuis 15 ans. Je perds tout ?",
    answer: "Non. Vos prix et vos ouvrages deviennent votre catalogue Atelier. En clé en main, on le reprend pour vous depuis vos anciens devis et vos fichiers.",
  },
  {
    question: "Ça marche sur le chantier, sans ordinateur ?",
    answer: "Oui. Atelier s’ouvre dans le navigateur du téléphone, de la tablette et de l’ordinateur, sans logiciel à installer. Votre équipe voit son planning et note ses heures depuis le chantier.",
  },
  {
    question: `Après les ${euros(SETUP_PRICE)}, je paie quoi chaque mois ?`,
    answer: "Aucun abonnement Atelier. Vous payez l’IA à l’usage. Si vous ne l’utilisez pas, elle ne vous coûte rien. La conversation vocale en direct et une éventuelle plateforme agréée se règlent à part si vous en voulez.",
  },
  {
    question: "Clé en main ou abonnement Pro, comment choisir ?",
    answer: `Vous voulez que tout soit prêt sans y passer vos soirées, et ne plus payer de mensualité : clé en main. Vous préférez tester seul et payer au mois : Pro à ${PRICING_TIERS[0].price} € HT, ${TRIAL_DAYS} jours offerts sans carte.`,
  },
  {
    question: "Et la facture électronique obligatoire ?",
    answer: "Atelier produit vos factures en PDF et en XML Factur-X, le format attendu par la réforme. Depuis septembre 2026, toute entreprise doit pouvoir en recevoir ; les TPE devront en émettre en septembre 2027. L’envoi passe par la plateforme agréée de votre choix.",
  },
  {
    question: "Mes données sont à qui si j’arrête ?",
    answer: "À vous. Vous exportez vos devis, vos factures et votre export comptable quand vous voulez.",
  },
  {
    question: "Mon équipe doit-elle apprendre un logiciel ?",
    answer: "Non. Chaque compagnon ouvre sa journée sur son téléphone : son chantier, son créneau, ses heures à noter. Vous retrouvez tout rangé par chantier.",
  },
];

/** Notes de source du pied de page, numérotées dans l'ordre d'apparition des chiffres. */
export const HOME_NOTES = [
  "Étude Qonto et OpinionWay auprès de 300 dirigeants de TPE du BTP, avril 2026 : temps moyen consacré chaque semaine à la gestion administrative et financière.",
  "Dodge Construction Network et CMiC, rapport « AI for Contractors », décembre 2025 : part des entreprises de construction américaines qui attendent de l’IA qu’elle change la façon de préparer, gérer et livrer leurs chantiers.",
  "Prix publics HT relevés en décembre 2026, 1 utilisateur, formule mensuelle la plus proche d’Atelier : EBP Bâtiment Pro, Batappli Artisan, Obat Pro. Pour Atelier clé en main, le calcul exclut l’IA, facturée à l’usage.",
];

/**
 * Témoignages réels des premières entreprises équipées. La section ne les affiche que remplis,
 * avec l'accord écrit de la personne (nom, métier, ville, citation exacte, photo facultative).
 */
export const TESTIMONIALS: { name: string; trade: string; city: string; quote: string; photo?: string; stars?: number }[] = [];

/** Les trois questions que se posent tous les métiers; chaque page métier y ajoute les siennes. */
export const METIER_COMMON_FAQ = [
  {
    question: "Atelier choisit-il mon taux de TVA ?",
    answer: "Non, vous le fixez ligne par ligne ou dans votre catalogue. Le bon taux dépend du logement et des travaux : vérifiez-le avant d’envoyer le devis.",
  },
  HOME_FAQ[1],
  HOME_FAQ[6],
];
