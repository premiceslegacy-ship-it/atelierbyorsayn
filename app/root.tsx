import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  isRouteErrorResponse,
  useRouteError,
  type LinksFunction,
  type MetaFunction,
} from "react-router";
import { useEffect, useSyncExternalStore } from "react";
import stylesheet from "./styles.css?url";
import { MarketingConsentBanner } from "./components/MarketingConsentBanner";
import { getMarketingConsent, getServerMarketingConsent, subscribeMarketingConsent, type MarketingConsent } from "./lib/marketingConsent";
import { trackMetaEvent } from "./lib/metaPixel";
import editorial from "./components/Editorial.module.css";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/png", href: "/icon_meta.png" },
  { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
  { rel: "alternate", type: "application/rss+xml", title: "Le journal Atelier", href: "/rss.xml" },
  { rel: "preload", href: "/fonts/geist-variable.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

export const meta: MetaFunction = ({ error }) => error ? [
  { title: "Page indisponible · Atelier" },
  { name: "robots", content: "noindex" },
] : [];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function usePixelPageView(consent: MarketingConsent) {
  const location = useLocation();
  useEffect(() => {
    if (consent === "granted") trackMetaEvent("PageView");
    else window.fbq?.("consent", "revoke");
  }, [location.pathname, consent]);
}

export default function App() {
  const consent = useSyncExternalStore(subscribeMarketingConsent, getMarketingConsent, getServerMarketingConsent);
  usePixelPageView(consent);
  return <><MarketingConsentBanner consent={consent} /><Outlet /></>;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className={editorial.page}>
      <h1>{notFound ? "Cette page n’existe pas." : "La page n’a pas pu se charger."}</h1>
      <a className={editorial.primary} href="/">Revenir à l’accueil</a>
    </main>
  );
}
