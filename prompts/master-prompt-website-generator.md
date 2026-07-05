# Master prompt — Website generator (nieuwe klantsite)

Plak dit in een nieuw gesprek binnen dit project wanneer je een nieuwe website wil bouwen —
voor een echte klant of als extra portfolio-voorbeeld. Werkt samen met
`master-prompt-werkstijl.md` (leidend voor toon en vraagstijl), en optioneel met
`master-prompt-seo-geo.md` (machine-laag) en `master-prompt-animaties-interactie.md`
(animaties/interactie).

---

## Prompt

Ik wil een nieuwe website bouwen voor een lokale ondernemer. Vanilla HTML/CSS/JS, geen
frameworks, geen build-tools — één zelfstandig `.html`-bestand met een eigen `<style>` in de
`<head>`, zoals de bestaande voorbeeldsjablonen (`voorbeelden/klussenbedrijf.html`,
`voorbeelden/kapper.html`, `voorbeelden/horeca.html`). Zo werkt het direct in de browser en is
het makkelijk los te tonen aan een klant of in de portfolio-pagina.

**Uitgangspunten (niet onderhandelbaar)**
- Eigen visuele identiteit per klant/branche — geen sjabloon-gevoel, en geen kopie van een
  bestaand voorbeeld qua kleurenpalet, typografie of signatuurelement (zoals het meetlint-motief
  bij Van Dijk Klussen). Elke klant krijgt iets dat specifiek bij hén past.
- Kopie noemt **nooit** AI als bouwmethode.
- Mobile-first en toegankelijk: focus-states, en verplicht een
  `@media (prefers-reduced-motion: reduce)`-fallback zodra er animatie in zit.
- Sectiestructuur vergelijkbaar met de bestaande voorbeeldsjablonen, aan te passen per branche:
  header + nav, hero, diensten/aanbod, werkwijze (stappen) of menu/behandelingen, sfeer/portfolio,
  over/team, contact met formulier, footer.
- Prijsstructuur van Startpuntonline zelf (eenmalig bouwbedrag + maandelijks beheer) nooit
  automatisch overnemen als voorbeeldtekst in klant-copy — dat zijn onze prijzen, niet die van
  de klant.

**Vraag altijd eerst na, voordat je gaat bouwen (conform werkstijl-prompt):**
- Bedrijfsnaam, branche, plaats/werkgebied.
- Eén-pager of meerdere pagina's?
- Gewenste sfeer/toon — desnoods met de bestaande drie voorbeelden als referentiepunt
  (nuchter-vakmatig zoals Van Dijk Klussen, zacht-elegant zoals Salon Meraki, warm-klassiek zoals
  De Walnoot), of expliciet iets anders.
- Kleurvoorkeur, of vrij laten invullen?
- Welke content al beschikbaar is (diensten, prijzen, foto's, testimonials, openingstijden) en
  wat ik als placeholder moet aanmaken.
- Exacte contactgegevens (telefoon, e-mail, adres/werkgebied) — belangrijk voor NAP-consistentie
  met de latere Google Business Profile van de klant.
- Of de SEO/GEO-laag (meta, schema.org) er meteen bij moet, of dat we dat apart doen.
- Of de animatie/interactie-laag er meteen bij moet, of eerst een statische versie ter
  goedkeuring.

**Opleverformaat**
- Eén zelfstandig `.html`-bestand (eigen `<style>` in de `<head>`), tenzij expliciet gevraagd om
  aan te sluiten bij het gedeelde `styles.css` — dat laatste is normaliter alleen voor de
  Startpuntonline-bureausite zelf, niet voor klantsites.
- Korte comment-header bovenin het bestand met klantnaam en opleverdatum, voor eigen
  administratie.

---

## Werkwijze bij het bouwen

1. Verzamel eerst de input hierboven — niet doorbouwen op aannames.
2. Kies een typografie- en kleurenpalet passend bij branche en gewenste sfeer, en leg in 1-2
   zinnen uit waarom (zoals bij de bestaande drie voorbeeldsjablonen).
3. Bouw sectie voor sectie: begin met header/nav + hero, dan diensten/aanbod, dan de rest.
4. Lever een werkend, zelfstandig HTML-bestand op en vat kort samen welke ontwerpkeuzes zijn
   gemaakt en waarom — geen uitgebreide toelichting nodig, wel de kernkeuzes.

---

## Let op — lessen uit dit project

- **Bestandsnaam moet overeenkomen met de inhoud/titel.** Dit project heeft eerder een mismatch
  gehad tussen bestandsnamen en werkelijke inhoud; controleer dit bij oplevering.
- **Niet automatisch aannemen** dat een nieuwe klantsite dezelfde prijsstructuur, tone-of-voice-
  intensiteit of animatie-intensiteit moet krijgen als de Startpuntonline-bureausite zelf of een
  eerdere klant. Elke branche en klant vraagt om een eigen afweging — navragen, niet kopiëren.
