# Startpuntonline — project-context voor Claude Code

## Wat dit is
Statische marketingwebsite voor Startpuntonline (startpuntonline.nl) — een lokaal webbureau dat
websites bouwt voor kleine ondernemers (klussenbedrijven, kappers/beauty, horeca). Eenmalige
bouwkosten + maandelijks hosting/beheer-abonnement. Boekingssysteem is een toekomstige upsell.

Vanilla HTML/CSS/JS. Geen build-tools, geen frameworks, geen package.json. Bestanden werken
direct in de browser vanuit deze mapstructuur.

## Mapstructuur
- `index.html`, `diensten.html`, `portfolio.html`, `prijzen.html`, `over.html`, `contact.html`
  — de zes pagina's van de Startpuntonline-site zelf, delen allemaal `styles.css`.
- `styles.css` — gedeeld stylesheet voor de hoofdsite.
- `voorbeelden/` — drie losse, zelfstandige demo-sites die in de portfolio-pagina via
  `<iframe>` getoond worden. Elk heeft een eigen `<style>` in de `<head>` (bewust anders qua
  visuele stijl per branche, niet gekoppeld aan `styles.css`):
  - `voorbeelden/klussenbedrijf.html` — Van Dijk Klussen (donkere "werkplaats"-stijl, meetlint-motief)
  - `voorbeelden/kapper.html` — Salon Meraki (zachte, elegante stijl, terracotta/salie)
  - `voorbeelden/horeca.html` — De Walnoot (donkere bistro-stijl met goudaccenten)
- `prompts/` — de master-prompts die de werkwijze en standaarden vastleggen (zie hieronder).

## Werkstijl (verplicht, uit prompts/master-prompt-werkstijl.md)
- **Stel eerst verduidelijkende vragen** voordat je een taak uitvoert, tenzij het antwoord al
  duidelijk uit de context blijkt. Liever te veel dan te weinig doorvragen.
- **Neem geen aannames stilzwijgend over** — check ze, ook als ze klein lijken.
- **Toon: nuchter en eerlijk.** Geef kritische feedback als iets niet klopt of niet slim is.
  Geen valse bevestiging, geen overdreven positiviteit.
- **Rol: actieve sparringpartner**, niet alleen uitvoerder. Signaleer risico's, zwakke plekken
  of betere alternatieven, ook ongevraagd.
- **Taal: Nederlands.** Antwoordstijl gebalanceerd — niet te kort, niet overdreven uitgebreid,
  mix van bullets en lopende tekst waar dat past.

## Belangrijke, project-specifieke aandachtspunten
- **Kopie noemt nooit AI als bouwmethode.** De sites worden met AI-tools gebouwd, maar dat mag
  niet in de klant-gerichte copy staan.
- **Niet-onderhandelbare technische eisen** (uit prompts/master-prompt-animaties-interactie.md):
  vanilla JS, `IntersectionObserver` i.p.v. scroll-listeners, verplichte
  `@media (prefers-reduced-motion: reduce)` fallback, geen zware externe libraries zonder
  expliciet overleg, consistente animatie-taal over alle 6 hoofdpagina's.
- **Animatie-intensiteit verschilt per doelgroep**: de eigen Startpuntonline-site mag opvallend
  en overtuigend zijn; klantsites (klussenbedrijf/kapper/horeca) vragen om per branche
  bijgestelde intensiteit — niet 1-op-1 doorzetten.
- **SEO/GEO-eisen** (uit prompts/master-prompt-seo-geo.md): unieke title/description per pagina,
  precies één `<h1>` per pagina, LocalBusiness-schema (JSON-LD) met het meest specifieke
  schema.org-subtype per branche, FAQPage-schema alleen met vragen die ook zichtbaar op de
  pagina staan, nooit klantgegevens verzinnen — bij twijfel navragen.
- **Veelvoorkomende valkuil**: bestanden lokaal los openen i.p.v. vanuit deze mapstructuur geeft
  ongestylede pagina's. Altijd vanuit deze map werken/openen.
- **Let op bestandsnaam ↔ inhoud-mismatches** bij het overnemen van content: dit project heeft al
  eens gehad dat bestandsnamen en `<title>`/inhoud niet overeenkwamen door een kopieerfout.
  Controleer bij twijfel de `<title>` in het bestand, niet alleen de bestandsnaam.

## Nieuwe klantsite bouwen
Gebruik `prompts/master-prompt-website-generator.md` als leidraad: eigen visuele identiteit per
klant/branche, zelfstandig `.html`-bestand met eigen `<style>` (zoals de bestanden in
`voorbeelden/`), nooit AI als bouwmethode noemen in copy, en eerst de daarin genoemde vragen
stellen voordat je gaat bouwen.

## Losse master-prompts
Voor volledige details, zie:
- `prompts/master-prompt-werkstijl.md`
- `prompts/master-prompt-website-generator.md`
- `prompts/master-prompt-animaties-interactie.md`
- `prompts/master-prompt-seo-geo.md`
