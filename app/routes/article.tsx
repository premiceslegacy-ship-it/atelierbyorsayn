import { data, Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from "react-router";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { SiteShell } from "../components/Shell";
import { StructuredData } from "../components/StructuredData";
import { getArticle, getRelatedArticles, titleForDisplay } from "../lib/articles";
import { buildWhatsAppUrl, SITE_URL } from "../data/site";
import { ConversionLink } from "../components/ConversionLink";
import styles from "../components/Editorial.module.css";

const ARTICLE_DATE = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const formatDate = (value: string) => ARTICLE_DATE.format(new Date(value.length === 10 ? `${value}T12:00:00` : value));

export function loader({ params }: LoaderFunctionArgs) {
  const article = getArticle(params.slug ?? "");
  if (!article) throw data("Article introuvable", { status: 404 });
  return { article, related: getRelatedArticles(article) };
}

export const meta: MetaFunction<typeof loader> = ({ data: routeData }) => {
  if (!routeData) return [{ title: "Article introuvable - Atelier" }];
  const { article } = routeData;
  const url = `${SITE_URL}/blog/${article.slug}`;
  return [
    { title: `${article.title} - Atelier` },
    { name: "description", content: article.description },
    { name: "author", content: article.author },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: "article" },
    { property: "og:title", content: article.title },
    { property: "og:description", content: article.description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${SITE_URL}${article.heroImage}` },
    { property: "article:published_time", content: article.publishedAt },
    ...(article.updatedAt ? [{ property: "article:modified_time", content: article.updatedAt }] : []),
    { name: "twitter:card", content: "summary_large_image" },
    { tagName: "link", rel: "canonical", href: url },
  ];
};

export default function ArticleRoute() {
  const { article, related } = useLoaderData<typeof loader>();
  const published = formatDate(article.publishedAt);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: [`${SITE_URL}${article.heroImage}`],
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    author: { "@type": "Person", name: article.author, url: article.authorUrl },
    publisher: { "@type": "Organization", name: "Orsayn", url: "https://orsayn.fr" },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    inLanguage: "fr-FR",
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Le journal", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_URL}/blog/${article.slug}` },
    ],
  };
  return (
    <SiteShell>
      <StructuredData data={[schema, breadcrumbs]} />
      <main className={styles.page}>
        <header className={styles.articleHero}>
          <nav className={styles.breadcrumbs} aria-label="Fil d’Ariane">
            <ol>
              <li><Link to="/">Accueil</Link></li>
              <li><ChevronRight aria-hidden="true" /><Link to="/blog">Le journal</Link></li>
              <li><ChevronRight aria-hidden="true" /><span aria-current="page">{article.title}</span></li>
            </ol>
          </nav>
          <h1>{titleForDisplay(article.title)}</h1>
          <p className={styles.deck}>{article.description}</p>
          <div className={styles.meta}>
            <span>Par <a href={article.authorUrl} target="_blank" rel="noreferrer">{article.author}</a></span>
            <span>{published}</span>
            {article.updatedAt && <span>Mis à jour le {formatDate(article.updatedAt)}</span>}
            <span><Clock /> {article.readingMinutes} min</span>
          </div>
          <picture><source srcSet={article.heroImage.replace(".webp", ".avif")} type="image/avif" /><img src={article.heroImage} alt="" width="1200" height="750" fetchPriority="high" /></picture>
        </header>
        <div className={styles.articleLayout}>
          <aside className={styles.toc}>
            <p>Dans cet article</p>
            {article.headings.map((heading) => <a key={heading.id} href={`#${heading.id}`}>{heading.text}</a>)}
          </aside>
          <article className={styles.prose} dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
        <section className={styles.sources}>
          <h2>Sources</h2>
          <ol>{article.sources.map((source) => <li key={source.url}><a href={source.url} target={source.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{source.title}</a></li>)}</ol>
        </section>
        <section className={styles.cta}>
          <h2>Voyons Atelier avec vos chantiers.</h2>
          <ConversionLink className={styles.primary} aria-label="Parler à Samuel sur WhatsApp, nouvel onglet" href={buildWhatsAppUrl(undefined, `article-${article.slug}`, article.title)} source={`article-${article.slug}`} target="_blank" rel="noreferrer">
            Parler à Samuel sur WhatsApp <ArrowRight aria-hidden="true" />
          </ConversionLink>
        </section>
        {related.length > 0 && <section className={styles.related}><h2>Pour la suite</h2><div>{related.map((item) => <Link key={item.slug} to={`/blog/${item.slug}`}>{item.title}<ArrowRight aria-hidden="true" /></Link>)}</div></section>}
      </main>
    </SiteShell>
  );
}
