import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { metiers } from "@legacy/data/metiers";
import { buildWhatsAppUrl } from "../data/site";
import { ConversionLink } from "./ConversionLink";
import { openMarketingPreferences } from "../lib/marketingConsent";

const links = [
  ["Ce qui change pour vous", "/#benefices"],
  ["Rencontrer Sarah", "/#demo"],
  ["Exemples dans Atelier", "/#resultats"],
  ["Reprendre le contrôle", "/#tarifs"],
  ["Tips de chantier", "/blog"],
] as const;

export function Navbar({ onWhatsAppClick, darkHeader = false }: { onWhatsAppClick?: () => void; darkHeader?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const pricingHref = location.pathname === "/" || location.pathname.startsWith("/blog") ? "/#tarifs" : `${location.pathname}#tarifs`;
  const resolveHref = (label: string, href: string) => label === "Reprendre le contrôle" ? pricingHref : href;
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${darkHeader ? "site-header--home" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="floating-nav" aria-label="Navigation principale">
        <button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
        <div className="nav-links nav-links--left">
          {links.slice(0, 3).map(([label, href]) => <Link key={href} to={resolveHref(label, href)}>{label}</Link>)}
        </div>
        <Link className="wordmark wordmark--nav" to="/" aria-label="Atelier, accueil">
          <img src={darkHeader ? (scrolled ? "/logo-atelier-noir.svg" : "/logo-atelier-blanc.png") : "/logo-atelier-blanc.png"} alt="" width="708" height="84" />
        </Link>
        <div className="nav-links nav-links--right">
          {links.slice(3).map(([label, href]) => <Link key={href} to={resolveHref(label, href)}>{label}</Link>)}
        </div>
        <div className="nav-actions">
          {onWhatsAppClick ? (
            <button type="button" className="button button--primary button--small" onClick={onWhatsAppClick}>
              <MessageCircle aria-hidden="true" /> Poser une question
            </button>
          ) : (
            <ConversionLink
              className="button button--primary button--small"
              href={buildWhatsAppUrl(undefined, "navbar")}
              source="navbar"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle aria-hidden="true" /> Poser une question
            </ConversionLink>
          )}
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="mobile-menu">
          {links.map(([label, href]) => <Link key={href} to={resolveHref(label, href)}>{label}</Link>)}
          <Link to="/#demo">Voir Sarah à l'œuvre</Link>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const location = useLocation();
  const pricingHref = "/#tarifs";

  return (
    <footer id="footer" className="footer">
      <div className="footer-grid">
        <div>
          <Link className="wordmark wordmark--footer" to="/" aria-label="Atelier, accueil">
            <img src="/logo-atelier-blanc.png" alt="" width="706" height="80" />
          </Link>
          <p>Le logiciel de gestion pensé pour les artisans du BTP, avec Sarah, l'assistante IA intégrée.</p>
        </div>
        <div>
          <p className="footer-label">Découvrir</p>
          <Link to="/#benefices">Ce que ça change</Link>
          <Link to={pricingHref}>Tarifs</Link>
          <Link to="/blog">Le journal</Link>
        </div>
        <div>
          <p className="footer-label">Métiers</p>
          {metiers.map((metier) => <Link key={metier.slug} to={`/${metier.slug}`}>Atelier pour {metier.metier}</Link>)}
        </div>
        <div>
          <p className="footer-label">Informations</p>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <button type="button" className="privacy-settings-link" onClick={openMarketingPreferences}>Cookies publicitaires</button>
          <Link to="/cgv">CGV</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Orsayn</span>
        <span>Conçu en France, pour le terrain.</span>
      </div>
    </footer>
  );
}

export function SiteShell({
  children,
  darkHeader = false,
  onWhatsAppClick,
}: {
  children: React.ReactNode;
  darkHeader?: boolean;
  onWhatsAppClick?: () => void;
}) {
  const location = useLocation();
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) {
      setShowMobileCta(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setShowMobileCta(!entry.isIntersecting), { threshold: 0.08 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <Navbar darkHeader={darkHeader} onWhatsAppClick={onWhatsAppClick} />
      <div className={darkHeader ? "site-shell site-shell--home" : "site-shell"}>
        {children}
        <Footer />
      </div>
      {onWhatsAppClick ? (
        <button
          type="button"
          className={`mobile-whatsapp ${darkHeader ? "mobile-whatsapp--home" : ""} ${showMobileCta ? "is-visible" : ""}`}
          onClick={onWhatsAppClick}
          tabIndex={showMobileCta ? undefined : -1}
          aria-hidden={!showMobileCta}
        >
          <MessageCircle aria-hidden="true" /> Récupérer du temps
        </button>
      ) : (
        <ConversionLink
          className={`mobile-whatsapp ${darkHeader ? "mobile-whatsapp--home" : ""} ${showMobileCta ? "is-visible" : ""}`}
          href={buildWhatsAppUrl(undefined, "mobile-sticky")}
          source="mobile-sticky"
          target="_blank"
          rel="noreferrer"
          tabIndex={showMobileCta ? undefined : -1}
          aria-hidden={!showMobileCta}
        >
          <MessageCircle aria-hidden="true" /> Récupérer du temps
        </ConversionLink>
      )}
    </>
  );
}
