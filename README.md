# Atelier — site public

Site React Router 7 / Vite : accueil, dix pages métier et articles existants.

## Développement et qualification

Node.js 24 :

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run test:static
npm run test:e2e
```

Le build compile le contenu existant et génère les pages SEO ; ce n’est ni une publication d’articles ni une notification IndexNow. La prévisualisation utilise `npm run preview`.

Les parcours navigateur bloquent les requêtes externes par défaut. Les tests de conversion interceptent explicitement `/api/lead`, WhatsApp et Meta : ils vérifient les interactions et les destinations, pas la livraison d’un contact réel.

## Contrats de présentation

- L’accueil et les pages métier partagent les mêmes vignettes HTML/CSS dans `AppVignettes` et `ProductOverview`. Leurs fragments représentent des fonctions et valeurs synthétiques qualifiées dans Atelier ; aucune capture d’écran n’est utilisée dans ces scènes. Les onglets du chantier explorent seulement les données d’exemple, sans requête ni mutation métier.
- Les cinq scènes produit reprennent les motifs de pile, planning et invitation des skills Apple : fragments à taille lisible, plans superposés, cadrages distincts et fond commun. Les liaisons heures/chantier et facture/chantiers sont tracées d’après les positions réelles des éléments, puis recalculées au redimensionnement. Le contrôle responsive couvre aussi les montants masqués par un autre plan.
- Le CTA « Demander une démo » ouvre le formulaire de contact existant. L’ancienne simulation de génération de devis reste supprimée. Le comparateur compact commun oppose les abonnements au clé en main, selon une durée et un budget IA explicitement choisis ; il expose les différences d’inclusions et coûts exclus, sans promettre une économie. Le mois affiché est le premier mois strictement moins cher, pas celui de l’égalité exacte.
- Sarah prépare des propositions à partir des données accessibles ; l’utilisateur vérifie et confirme les actions sensibles.
- Les offres dépendent des conditions d’éligibilité affichées. Générer un Factur-X ne suffit pas à prouver la transmission ou la conformité réglementaire d’une facture.
- Les pages métier, le journal, les articles et les pages légales emploient la même palette neutre, les mêmes repères typographiques et les mêmes hauteurs d’action. Les contenus légaux et les sources éditoriales ne sont pas réécrits par cette mise en forme.
- La capture de leads de production nécessite sa configuration serveur. Ne pas placer de clé fournisseur dans le bundle public.
- Meta ne se charge qu'après un accord publicitaire valide, conservé 180 jours. Le refus n'empêche ni la consultation ni les formulaires. Le pied de page permet de changer le choix ; expiration, retrait et Global Privacy Control révoquent le pixel chargé.
- Un événement `Lead` correspond à une capture serveur réussie. Un échec de capture peut ouvrir le brouillon WhatsApp demandé, mais ne compte pas comme un lead acquis. Fermer un formulaire en attente n'ouvre pas WhatsApp tardivement et n'autorise pas une seconde soumission simultanée.
