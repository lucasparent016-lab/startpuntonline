# Master prompt — SEO & GEO/AEO (Startpuntonline)

Plak dit in een nieuw gesprek samen met `master-prompt-website-generator.md` wanneer je een nieuwe klantsite bouwt, of gebruik het los om een bestaande site te controleren. Werkt samen met `master-prompt-werkstijl.md` (blijft leidend voor toon en vraagstijl).

Dit is op **5 juli 2026** voor het eerst toegepast op de Startpuntonline-site zelf en de 3 voorbeeldsites (Van Dijk Klussen, Salon Meraki, De Walnoot).

---

## Prompt

Bouw of controleer deze website op de volgende punten. Dit zijn geen visuele wijzigingen — de bezoeker ziet niets anders, het is de "machine-laag" onder de site voor zoekmachines én AI-antwoordsystemen (ChatGPT, Perplexity, Google AI Overviews).

**1. Meta-basis (elke pagina)**
- Unieke `<title>` per pagina: [Onderwerp] — [Kernwoord] | [Bedrijfsnaam], max ~60 tekens.
- Unieke `<meta name="description">` per pagina, met plaatsnaam + dienst erin verwerkt, max ~155 tekens.
- Geen twee pagina's met dezelfde title/description.

**2. Kopstructuur**
- Precies één `<h1>` per pagina — het hoofdonderwerp van die pagina.
- Logische opbouw daaronder: H2 voor secties, H3 voor subonderdelen. Nooit een niveau overslaan.

**3. LocalBusiness schema (JSON-LD in de `<head>`)**
- Kies het meest specifieke schema.org-subtype dat past bij de branche, bijvoorbeeld:
  - Klussenbedrijf/bouw → `HomeAndConstructionBusiness`
  - Kapper/beauty → `HairSalon` (of `BeautySalon`)
  - Horeca → `Restaurant` (of `CafeOrCoffeeShop`, `BarOrPub`)
  - Startpuntonline zelf / algemene dienstverlening → `ProfessionalService`
- Minimaal invullen: `name`, `description`, `telephone`, `areaServed` of `address`, `priceRange`.
- Nooit gegevens verzinnen die de klant niet heeft aangeleverd — bij twijfel navragen in plaats van invullen met een placeholder die als echt kan worden gelezen.

**4. FAQPage schema**
- Als de site een FAQ-blok heeft (zoals de `<details>`-vragen op Prijzen): voeg `FAQPage`-schema toe met dezelfde vraag/antwoord-teksten die al zichtbaar op de pagina staan. Nooit afwijkende of extra vragen in de schema zetten die niet ook zichtbaar zijn — dat wordt door Google als misleidend gezien.

**5. robots.txt + sitemap.xml**
- Bij elke live site: `robots.txt` met expliciete `Allow: /` voor zoekmachines én de bekende AI-crawlers (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended) — dit voorkomt dat een hostingpartij (bijv. Cloudflare) ze automatisch blokkeert.
- `sitemap.xml` met alle pagina's van de site, met het echte domein van de klant zodra dat bekend is.

**6. Afbeeldingen (zodra er echte foto's komen i.p.v. placeholders)**
- Elke `<img>` krijgt een beschrijvende `alt`-tekst met waar relevant de plaatsnaam/dienst erin — nooit leeg laten, nooit keyword-stuffing.

**7. NAP-consistentie**
- Naam, adres en telefoonnummer op de website moeten **exact** overeenkomen met wat er straks in de Google Business Profile van de klant komt te staan. Dit valt buiten de website zelf, maar wijs de klant er expliciet op — inconsistentie hierin kost meetbaar ranking.

---

## Eerlijk perspectief — prioriteitsvolgorde

Voor de meeste van onze klanten (klussenbedrijf, kapper, horeca — hyperlocale, transactionele zoekopdrachten) geldt:

1. **Google Business Profile + reviews** — dit weegt zwaarder dan alles hierboven samen. Buiten onze scope (wij bouwen de site, niet het profiel), maar altijd actief aanraden bij oplevering.
2. **Punt 1 t/m 3 hierboven** (meta, kopstructuur, LocalBusiness schema) — de basis die altijd geldt.
3. **Punt 4 t/m 7** — waardevol, maar secundair.
4. **GEO/AEO als apart doel nastreven** — voor deze doelgroep een bonus, geen primaire strategie. AI-antwoordsystemen worden vooral geraadpleegd bij informatieve vragen ("hoe renoveer ik een badkamer"), niet bij directe transactionele zoekopdrachten ("kapper afspraak Leiden") waar Google Maps/de kaart-pack nog altijd domineert. Niet oververkopen aan klanten als dé reden om een website te nemen.

GEO is bovendien een jong vakgebied — veel content erover komt van bureaus die GEO-audits verkopen, dus behandel stellige claims over "AI-zichtbaarheid" met gezonde scepsis totdat er onafhankelijke meetstandaarden zijn.

---

## Vraag altijd na bij een nieuwe klant (conform werkstijl-prompt)

- Exacte bedrijfsnaam, adres of werkgebied, telefoonnummer, e-mailadres — precies zoals de klant dit ook in Google Business Profile (gaat) voeren.
- Officiële openingstijden.
- 2-3 kernwoorden die de klant zelf associeert met zijn bedrijf (voor natuurlijke verwerking in titels/beschrijvingen — nooit geforceerd stoppen).
- Het definitieve domein, zodra bekend, voor een correcte sitemap.xml.
