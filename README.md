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

- Les maquettes et la démonstration sont fictives, ne constituent pas une mesure de résultat client et n’envoient aucun vrai devis.
- Aucun délai de réalisation, gain de temps moyen ou économie ne doit être présenté comme acquis sans preuve. Le comparateur expose ses hypothèses ; il ne calcule pas une économie garantie.
- Sarah prépare des propositions à partir des données accessibles ; l’utilisateur vérifie et confirme les actions sensibles.
- Les offres dépendent des conditions d’éligibilité affichées. Générer un Factur-X ne suffit pas à prouver la transmission ou la conformité réglementaire d’une facture.
- La capture de leads de production nécessite sa configuration serveur. Ne pas placer de clé fournisseur dans le bundle public.
- Meta ne se charge qu'après un accord publicitaire valide, conservé 180 jours. Le refus n'empêche ni la consultation ni les formulaires. Le pied de page permet de changer le choix ; expiration, retrait et Global Privacy Control révoquent le pixel chargé.
- Un événement `Lead` correspond à une capture serveur réussie. Un échec de capture peut ouvrir le brouillon WhatsApp demandé, mais ne compte pas comme un lead acquis. Fermer un formulaire en attente n'ouvre pas WhatsApp tardivement et n'autorise pas une seconde soumission simultanée.
