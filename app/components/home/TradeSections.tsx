import type { ReactNode } from "react";

import { DictationScene, HoursScene, ImportScene, PocketScene, SentScene, SetupScene, SplitScene, TeamScene } from "./Scenes";
import { euro, MARTIN_QUOTE, type DemoQuote } from "./demo";
import h from "./Home.module.css";

export interface VignetteCopy { title: string; text: string }
export interface VignetteSet { dictation: VignetteCopy; pocket: VignetteCopy; team: VignetteCopy; hours: VignetteCopy; split: VignetteCopy }

const HOME_VIGNETTES: VignetteSet = {
  dictation: { title: "Vous dictez. Le devis est prêt.", text: "Sarah prépare les lignes avec vos prix. Vous relisez, vous envoyez." },
  pocket: { title: "Le chantier tient dans la poche.", text: "Tâches, photos, heures : votre équipe avance depuis son téléphone." },
  team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et ses personnes." },
  hours: { title: "Chaque heure a son chantier.", text: "Les heures pointées entrent dans le coût du chantier." },
  split: { title: "Une facture, deux chantiers.", text: "Répartissez un achat et gardez le lien vers l’original." },
};

function Vignette({ className, label, scene, title, text }: { className?: string; label: string; scene: ReactNode; title: string; text: string }) {
  return (
    <article className={`${h.vignette} ${className ?? ""}`}>
      <div className={h.scene} role="img" aria-label={label}>{scene}</div>
      <div className={h.vignetteCopy}><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

export function Features({ heading = "Du premier appel au dernier règlement.", copy = HOME_VIGNETTES, quote = MARTIN_QUOTE }: { heading?: string; copy?: VignetteSet; quote?: DemoQuote }) {
  const suffix = quote.totalLabel === "Total HT" ? "HT" : "TTC";
  return (
    <section id="produit" className={h.features} aria-labelledby="features-title">
      <div className={h.sectionHead}><h2 id="features-title">{heading}</h2><p>Exemples de chantiers indépendants.</p></div>
      <div className={h.bento}>
        <Vignette
          className={h.wide}
          label={`Vous décrivez les travaux à Sarah : « ${quote.prompt} » Avec les prix de votre catalogue, elle prépare le devis DEV-2026-001 : ${quote.lines.length} lignes, ${euro(quote.total)} ${suffix}.`}
          {...copy.dictation}
          scene={<DictationScene quote={quote} />}
        />
        <Vignette
          className={h.narrow}
          label="Maison Martin : Marc termine les réseaux d’eau, le chantier passe de 33 à 67 % et une photo est ajoutée."
          {...copy.pocket}
          scene={<PocketScene />}
        />
        <Vignette
          label="Julien et Marc sont assignés mardi 8 décembre à 8 heures à la pose des réseaux, salle de bain Maison Martin."
          {...copy.team}
          scene={<TeamScene />}
        />
        <Vignette
          label="16 heures cette semaine sur le chantier Maison Martin : 8 heures pour Julien Morel, 8 heures pour Marc Dubois."
          {...copy.hours}
          scene={<HoursScene />}
        />
        <Vignette
          label="Une facture Plomberie Rhône de 1 000 euros répartie : 600 euros sur la cuisine Famille Leroy, 400 euros sur la salle de bain Maison Martin."
          {...copy.split}
          scene={<SplitScene />}
        />
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className={h.steps} aria-labelledby="steps-title">
      <div className={h.sectionHead}>
        <h2 id="steps-title">On installe. Vous chiffrez.</h2>
        <p>Avec l’offre clé en main, vous retrouvez vos prix dès le premier devis.</p>
      </div>
      <ol className={h.stepList} aria-label="Mise en place d’Atelier">
        <li>
          <div className={h.stepScene}><ImportScene /></div>
          <h3><span>1</span>On reprend vos prix</h3>
          <p>Vos ouvrages, vos unités, vos tarifs, depuis vos anciens devis et vos fichiers.</p>
        </li>
        <li>
          <div className={h.stepScene}><SetupScene /></div>
          <h3><span>2</span>On règle Atelier avec vous</h3>
          <p>Logo, mentions, taux horaire, équipe : tout est prêt pour votre métier.</p>
        </li>
        <li>
          <div className={h.stepScene}><SentScene /></div>
          <h3><span>3</span>Votre premier devis part</h3>
          <p>Vous dictez un chantier à Sarah, vous relisez, vous envoyez.</p>
        </li>
      </ol>
    </section>
  );
}
