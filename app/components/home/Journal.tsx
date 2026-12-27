import { Link, useLoaderData } from "react-router";
import { ArrowRight } from "lucide-react";
import type { loader } from "../../routes/home";
import { SITE_URL } from "../../data/site";
import { StructuredData } from "../StructuredData";
import { Section } from "./Section";
import s from "./Journal.module.css";

export function Journal() {
  const { guides } = useLoaderData<typeof loader>();
  return (
    <Section id="journal" title={<>Le journal <span>Atelier.</span></>}>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Le journal Atelier",
        url: `${SITE_URL}/#journal`,
        itemListElement: guides.map(({ title, slug }, i) => ({
          "@type": "ListItem", position: i + 1, name: title, url: `${SITE_URL}/blog/${slug}`,
        })),
      }} />
      <div className={s.layout}>
        {guides.map(({ slug, title, heroImage, readingMinutes }, index) => (
          <Link className={s.guide} key={slug} to={`/blog/${slug}`}>
            {index === 0 && (
              <picture>
                <source srcSet={heroImage.replace(".webp", ".avif")} type="image/avif" />
                <img src={heroImage} alt="" width="1200" height="750" loading="lazy" decoding="async" />
              </picture>
            )}
            <div>
              <h3>{title}</h3>
              <span>{readingMinutes} min de lecture</span>
            </div>
            <ArrowRight aria-hidden="true" />
          </Link>
        ))}
        <Link className={s.all} to="/blog">Tout le journal <ArrowRight aria-hidden="true" /></Link>
      </div>
    </Section>
  );
}
