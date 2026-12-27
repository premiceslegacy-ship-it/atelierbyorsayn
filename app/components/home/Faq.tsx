import { Plus } from "lucide-react";
import { buildWhatsAppUrl } from "../../data/site";
import { HOME_FAQ } from "../../data/home";
import styles from "./Faq.module.css";

type FaqItem = { question: string; answer: string };

export function Faq({ items = HOME_FAQ, title = "Questions pratiques.", source = "faq" }: { items?: FaqItem[]; title?: string; source?: string }) {
  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.faqHead}>
        <h2 id="faq-title">{title}</h2>
        <a href={buildWhatsAppUrl(undefined, source)} target="_blank" rel="noreferrer">Une question ? Écrivez à Samuel.</a>
      </div>
      <div className={styles.faqList}>
        {items.map((item) => (
          <details key={item.question}>
            <summary data-utile="suite">{item.question.replace(/ ([:;!?])/g, "\u00a0$1")}<Plus aria-hidden="true" /></summary>
            <p>{item.answer.replace(/ ([:;!?])/g, "\u00a0$1")}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
