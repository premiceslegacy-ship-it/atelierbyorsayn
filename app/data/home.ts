import { SETUP_PRICE } from "./site";

const euros = (value: number) => `${value.toLocaleString("fr-FR")} €`;

const HUMAN_REVIEW_FAQ = {
  question: "Sarah envoie-t-elle sans moi ?",
  answer: "Non. Sarah prépare le brouillon. Vous le relisez et appuyez sur « Envoyer » avant tout départ chez le client.",
};

const EINVOICE_FAQ = {
  question: "Et la facture électronique ?",
  answer: "Atelier génère le PDF et le XML Factur-X. La connexion à Super PDP, plateforme agréée, est incluse dans toutes les offres. Si vous choisissez une autre plateforme, vous gérez la transmission et réglez ses frais éventuels à part.",
};

/** Questions utiles avant de démarrer, sans répéter les détails déjà visibles dans les offres. */
export const HOME_FAQ = [
  {
    question: "Je ne suis pas à l’aise avec l’informatique. C’est pour moi ?",
    answer: "Oui. Décrivez le chantier à Sarah, relisez le brouillon, puis envoyez-le. En clé en main, on installe et règle Atelier avec vous.",
  },
  HUMAN_REVIEW_FAQ,
  {
    question: "Je garde mes prix et mes anciens devis ?",
    answer: "Oui. Vos ouvrages et tarifs deviennent votre catalogue, repris depuis vos anciens devis et fichiers.",
  },
  {
    question: "Ça marche sur le chantier, sans ordinateur ?",
    answer: "Oui. Atelier s’ouvre sur téléphone, tablette ou ordinateur. Votre équipe y voit le planning et saisit ses heures.",
  },
  {
    question: `Après les ${euros(SETUP_PRICE)}, l’IA coûte combien ?`,
    answer: "Avec l’offre clé en main, vous ne payez pas d’abonnement Atelier. Vous payez l’IA à l’usage. Si vous ne l’utilisez pas, elle ne vous coûte rien.",
  },
  EINVOICE_FAQ,
  {
    question: "Et mes données si j’arrête ?",
    answer: "Vous exportez vos devis, factures et données comptables quand vous le voulez.",
  },
];

/** Notes de source du pied de page, numérotées dans l'ordre d'apparition des chiffres. */
export const HOME_NOTES = [
  "Tarifs publics HT relevés en décembre 2026 pour un utilisateur au mois : EBP Bâtiment Pro (82 €), Batappli Artisan (79 €) et Obat Pro (49 €). L’offre clé en main exclut le coût de l’IA, facturée à l’usage.",
];

/** Les trois questions communes aux pages métier. */
export const METIER_COMMON_FAQ = [
  {
    question: "Atelier choisit-il mon taux de TVA ?",
    answer: "Non, vous le fixez ligne par ligne ou dans votre catalogue. Le bon taux dépend du logement et des travaux : vérifiez-le avant d’envoyer le devis.",
  },
  HUMAN_REVIEW_FAQ,
  EINVOICE_FAQ,
];
