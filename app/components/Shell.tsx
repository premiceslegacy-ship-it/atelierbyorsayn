import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { metiers } from "@legacy/data/metiers";
import { APP_URL, buildWhatsAppUrl } from "../data/site";
import { ConversionLink } from "./ConversionLink";
import { openMarketingPreferences } from "../lib/marketingConsent";
import styles from "./Shell.module.css";

export function Navbar({ onWhatsAppClick, night = false }: { onWhatsAppClick?: () => void; night?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const path = location.pathname.replace(/\/$/, "");
  const isTradePage = metiers.some((metier) => path === `/${metier.slug}`);
  const pricingHref = isTradePage ? `${path}#tarifs` : "/#tarifs";
  const productHref = isTradePage ? `${path}#produit` : "/#produit";
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  // Sur une page qui s'ouvre de nuit, la barre reste nue et claire tant que rien n'a défilé.
  useEffect(() => {
    if (!night) return;
    const read = () => setScrolled(window.scrollY > 8);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [night]);

  const contact = onWhatsAppClick ? (
    <button type="button" className={styles.cta} onClick={() => { setOpen(false); onWhatsAppClick(); }}>Parler à Samuel</button>
  ) : (
    <ConversionLink className={styles.cta} aria-label="Parler à Samuel sur WhatsApp, nouvel onglet" href={buildWhatsAppUrl(undefined, "navbar")} source="navbar" target="_blank" rel="noreferrer">Parler à Samuel</ConversionLink>
  );

  return (
    <header className={styles.header} data-night={night && !scrolled && !open ? "" : undefined} onKeyDown={(event) => {
      if (event.key === "Escape" && open) { setOpen(false); menuButton.current?.focus(); }
    }}>
      <nav className={styles.nav} aria-label="Navigation principale">
        <Link className={styles.logo} to="/" aria-label="Atelier, accueil">
          <img src="/logo-atelier-noir.svg" alt="" width="706" height="80" />
        </Link>
        <div className={styles.links}>
          <Link to={productHref}>Fonctionnalités</Link>
          <Link to={pricingHref}>Tarifs</Link>
          <Link to="/blog">Guides</Link>
        </div>
        <div className={styles.actions}>
          <a className={styles.login} href={`${APP_URL}/login`}>Se connecter</a>
          {contact}
          <button ref={menuButton} type="button" className={styles.toggle} aria-expanded={open} aria-controls={open ? "mobile-menu" : undefined} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only" data-lire>Menu</span>
          </button>
        </div>
      </nav>
      {open && (
        <nav id="mobile-menu" className={styles.mobile} aria-label="Navigation mobile">
          <Link to={productHref}>Fonctionnalités</Link>
          <Link to={pricingHref}>Tarifs</Link>
          <Link to="/blog">Guides</Link>
          <a href={`${APP_URL}/login`}>Se connecter</a>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <Link className={styles.footerLogo} to="/" aria-label="Atelier, accueil">
            <img src="/logo-atelier-noir.svg" alt="" width="706" height="80" loading="lazy" />
          </Link>
          <p>Devis, factures et chantiers.<br />Du bureau au terrain.</p>
        </div>
        <div>
          <h2>Atelier</h2>
          <Link to="/#produit">Le produit</Link>
          <Link to="/#tarifs">Tarifs</Link>
          <Link to="/blog">Le journal</Link>
          <a href={`${APP_URL}/login`}>Connexion</a>
        </div>
        <div>
          <h2>Votre métier</h2>
          {metiers.map((metier) => <Link key={metier.slug} to={`/${metier.slug}`}>{metier.metier}</Link>)}
        </div>
        <div>
          <h2>Informations</h2>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <button type="button" onClick={openMarketingPreferences}>Cookies publicitaires</button>
          <Link to="/cgv">CGV</Link>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} Orsayn</span>
        <span>Conçu en France, pour le terrain.</span>
      </div>
    </footer>
  );
}

export function SiteShell({ children, onWhatsAppClick, night = false }: {
  children: React.ReactNode;
  onWhatsAppClick?: () => void;
  night?: boolean;
}) {

  return (
    <>
      <a className={styles.skip} href="#site-content">Aller au contenu</a>
      <Navbar onWhatsAppClick={onWhatsAppClick} night={night} />
      <div className="site-shell">
        <div id="site-content" tabIndex={-1}>{children}</div>
        <Footer />
      </div>
    </>
  );
}
