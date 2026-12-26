import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { metiers } from "../src/data/metiers";
import { PRICING_TIERS, SETUP_PRICE, TRIAL_LIMITS } from "../app/data/site";

const SITE_URL = "https://www.atelier-btp.fr";
const output = join(process.cwd(), "build/client");
const contentDirectory = join(process.cwd(), "content/blog");
const staticRoutes = [
  "",
  "blog",
  "mentions-legales",
  "confidentialite",
  "cgv",
  ...metiers.map((metier) => metier.slug),
];
const articles = readdirSync(contentDirectory)
  .filter((file) => file.endsWith(".md"))
  .map((file) => matter(readFileSync(join(contentDirectory, file), "utf8")))
  .filter((article) => article.data.draft !== true)
  .sort((a, b) => String(b.data.publishedAt).localeCompare(String(a.data.publishedAt)));

mkdirSync(output, { recursive: true });

const routeEntries = [
  ...staticRoutes.map((path) => ({ path, lastmod: "2026-07-17" })),
  ...articles.map((article) => ({ path: `blog/${article.data.slug}`, lastmod: article.data.updatedAt ?? article.data.publishedAt })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeEntries.map(({ path, lastmod }) => `  <url><loc>${SITE_URL}/${path}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>\n`;
writeFileSync(join(output, "sitemap.xml"), sitemap);

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Le journal Atelier</title><link>${SITE_URL}/blog</link><description>Gestion, marge et IA métier pour les artisans du BTP.</description><language>fr-FR</language>
${articles.map(({ data }) => `  <item><title><![CDATA[${data.title}]]></title><link>${SITE_URL}/blog/${data.slug}</link><guid>${SITE_URL}/blog/${data.slug}</guid><pubDate>${new Date(`${data.publishedAt}T12:00:00Z`).toUTCString()}</pubDate><description><![CDATA[${data.description}]]></description></item>`).join("\n")}
</channel></rss>\n`;
writeFileSync(join(output, "rss.xml"), rss);

writeFileSync(join(output, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /assets/*.map$\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const tarifs = PRICING_TIERS.map((tier) => `${tier.name} ${tier.price} € HT/mois : ${tier.quotas.join(", ")}`).join(". ");
const llms = `# Atelier

> Application de gestion et assistante IA métier pour les artisans du BTP, conçue par Orsayn.

## Pages principales

- [Accueil](${SITE_URL}/) : proposition de valeur, Sarah, preuves approuvées et tarifs
- [Le journal](${SITE_URL}/blog) : guides sourcés pour artisans du BTP
- [Tarifs](${SITE_URL}/#tarifs) : ${tarifs}. Essai Pro sans carte : ${TRIAL_LIMITS}. Expert n’a pas d’essai gratuit automatique.

## Articles

${articles.map(({ data }) => `- [${data.title}](${SITE_URL}/blog/${data.slug}) : ${data.description}`).join("\n")}

## Vérité produit

Sarah prépare, résume, alerte et propose à partir du contexte présent dans Atelier. L’artisan valide les actions sensibles. L’offre clé en main coûte ${SETUP_PRICE.toLocaleString("fr-FR")} € HT en une fois, sans abonnement Atelier obligatoire, puis l’IA se paie à l’usage. Elle comprend la reprise des données et 30 jours d’accompagnement, dont 14 avec support prioritaire. La connexion à Super PDP est incluse dans toutes les offres. Le client gère et règle séparément les éventuels frais d’une plateforme externe. Les résultats clients publiés sont des cas réels anonymisés et ne constituent pas une garantie.
`;
writeFileSync(join(output, "llms.txt"), llms);

console.log(`SEO généré : ${routeEntries.length} URLs, ${articles.length} articles, sitemap, RSS, robots et llms.txt.`);
