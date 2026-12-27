import { SETUP_PRICE } from "./site";

const euros = (value: number) => `${value.toLocaleString("fr-FR")} €`;

const HUMAN_REVIEW_FAQ = {
  question: "Sarah envoie-t-elle sans moi ?",
  answer: "Non. Sarah prépare le devis. Vous le relisez et vous l’envoyez.",
};

const EINVOICE_FAQ = {
  question: "Et la facture électronique ?",
  answer: "Atelier génère le PDF et le XML Factur-X. La connexion à Super PDP, plateforme agréée, est incluse. Si vous en choisissez une autre, vous gérez l’envoi et ses frais éventuels.",
};

/** Questions utiles avant de démarrer, sans répéter les détails déjà visibles dans les offres. */
export const HOME_FAQ = [
  {
    question: "Faut-il savoir utiliser un logiciel de devis ?",
    answer: "Non. Dictez les travaux à Sarah et relisez son devis. En clé en main, on règle Atelier avec vous.",
  },
  HUMAN_REVIEW_FAQ,
  {
    question: "Je garde mes tarifs ?",
    answer: "Oui. Vos anciens devis et vos fichiers servent à créer votre catalogue.",
  },
  {
    question: "Je peux travailler sur mon téléphone ?",
    answer: "Oui. Sur téléphone ou tablette, votre équipe voit aussi le planning et pointe ses heures.",
  },
  {
    question: `Après les ${euros(SETUP_PRICE)}, l’IA coûte combien ?`,
    answer: "Vous réglez votre consommation à OpenRouter, selon le modèle choisi. Si vous n’utilisez pas l’IA, vous ne payez rien de plus.",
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
