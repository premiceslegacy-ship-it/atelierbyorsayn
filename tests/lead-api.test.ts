import assert from "node:assert/strict";
import { afterEach, it } from "node:test";
import handler from "../api/lead.ts";

const fetchOriginal = globalThis.fetch;
const destinationOriginal = process.env.ATELIER_DEMANDE_URL;
afterEach(() => {
  globalThis.fetch = fetchOriginal;
  if (destinationOriginal === undefined) delete process.env.ATELIER_DEMANDE_URL;
  else process.env.ATELIER_DEMANDE_URL = destinationOriginal;
});

const soumettre = (corps: unknown) => handler(new Request("https://atelier-btp.fr/api/lead", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(corps),
}));
const valide = {
  key: "general", prenom: "Lina", entreprise: "Atelier Lina", telephone: "06 12 34 56 78", source: "Ads",
  offer: "Clé en main (2 500 €)", metier: "Électricien", metaux: ["Acier"], douleurs: ["Mes devis partent trop tard"],
  page: "/tolier", utm_source: "instagram", utm_medium: "social", utm_campaign: "atelier-hiver", utm_content: "video", utm_term: "",
};

it("garde la réponse du formulaire et transmet la page et les paramètres de campagne après un seul nouvel essai", async () => {
  process.env.ATELIER_DEMANDE_URL = "http://127.0.0.1:8787/api/demande/atelier";
  let appels = 0;
  let adresse = "";
  let transmises: Record<string, unknown> | undefined;
  globalThis.fetch = (async (input, init) => {
    appels++;
    adresse = String(input);
    transmises = JSON.parse(String(init?.body)) as Record<string, unknown>;
    return appels === 1 ? new Response("indisponible", { status: 503 }) : Response.json({ ok: true });
  }) as typeof fetch;
  const reponse = await soumettre(valide);
  assert.equal(reponse.status, 200);
  assert.deepEqual(await reponse.json(), { ok: true });
  assert.equal(appels, 2);
  assert.equal(adresse, process.env.ATELIER_DEMANDE_URL);
  assert.deepEqual(transmises, {
    prenom: "Lina", entreprise: "Atelier Lina", telephone: "06 12 34 56 78", email: "", source: "Ads",
    offer: "Clé en main (2 500 €)", metier: "Électricien", metaux: ["Acier"], douleurs: ["Mes devis partent trop tard"],
    page: "/tolier", utm_source: "instagram", utm_medium: "social", utm_campaign: "atelier-hiver", utm_content: "video", utm_term: "",
  });
});

it("transmet les champs d'un nouveau formulaire et accepte un e-mail sans téléphone", async () => {
  let transmises: Record<string, unknown> = {};
  globalThis.fetch = (async (_input, init) => { transmises = JSON.parse(String(init?.body)) as Record<string, unknown>; return Response.json({ ok: true }); }) as typeof fetch;
  const { telephone: _telephone, ...sansTelephone } = valide;
  assert.equal((await soumettre({ ...sansTelephone, email: "lina@example.fr", metier: "Vitrier", budget: "5 000 €", souhaits: ["Devis", "Factures"] })).status, 200);
  assert.deepEqual([transmises.email, transmises.telephone, transmises.metier, transmises.budget, transmises.souhaits], ["lina@example.fr", "", "Vitrier", "5 000 €", ["Devis", "Factures"]]);
  assert.equal("key" in transmises, false);
  assert.equal((await soumettre(sansTelephone)).status, 400);
});

it("refuse une saisie invalide ou trop grande avant le transfert", async () => {
  let appels = 0;
  globalThis.fetch = (async () => { appels++; return Response.json({ ok: true }); }) as typeof fetch;
  assert.equal((await soumettre({ ...valide, telephone: "123" })).status, 400);
  assert.equal((await handler(new Request("https://atelier-btp.fr/api/lead", { method: "POST", body: " ".repeat(12_001) }))).status, 413);
  assert.equal(appels, 0);
});

it("retourne une erreur si le service reste indisponible après le nouvel essai", async () => {
  let appels = 0;
  globalThis.fetch = (async () => { appels++; return new Response("indisponible", { status: 503 }); }) as typeof fetch;
  const reponse = await soumettre(valide);
  assert.equal(appels, 2);
  assert.equal(reponse.status, 502);
  assert.deepEqual(await reponse.json(), { error: "Lead service error" });
});
