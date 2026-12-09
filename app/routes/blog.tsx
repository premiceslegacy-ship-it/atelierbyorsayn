import { Link, type MetaFunction } from "react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "../components/Shell";
import { StructuredData } from "../components/StructuredData";
import { getArticles, titleForDisplay } from "../lib/articles";
import { SITE_URL } from "../data/site";
import styles from "../components/Editorial.module.css";

export const meta: MetaFunction = () => [
  { title: "Le journal Atelier : Gestion, marge et IA pour artisans du BTP" },
  { name: "description", content: "Guides de terrain sur la facturation, la marge chantier, la trésorerie et l'IA métier pour les artisans du BTP." },
  { name: "robots", content: "index, follow" },
  { property: "og:title", content: "Le journal Atelier" },
  { property: "og:type", content: "website" },
  { property: "og:url", content: `${SITE_URL}/blog` },
  { tagName: "link", rel: "canonical", href: `${SITE_URL}/blog` },
];

export default function BlogRoute() {
  const articles = getArticles();
  return (
    <SiteShell>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Le journal Atelier", url: `${SITE_URL}/blog` }} />
      <main className={styles.page}>
        <header className={styles.blogHero}>
          <h1>Les chiffres et papiers<br />de vos chantiers.</h1>
          <p>Devis, marge, factures et trésorerie : des guides pour le bâtiment.</p>
        </header>
        <div className={styles.grid}>
          {articles.map((article, index) => (
            <Link className={`${styles.card} ${index === 0 ? styles.featured : ""}`} to={`/blog/${article.slug}`} key={article.slug}>
              <picture><source srcSet={article.heroImage.replace(".webp", ".avif")} type="image/avif" /><img src={article.heroImage} alt="" width="1200" height="750" loading={index === 0 ? "eager" : "lazy"} decoding="async" /></picture>
              <div>
                <h2>{titleForDisplay(article.title)}</h2>
                <p>{article.description}</p>
                <span>{article.readingMinutes} min de lecture <ArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
