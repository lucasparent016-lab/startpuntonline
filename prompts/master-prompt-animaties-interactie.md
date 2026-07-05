# Master prompt — Animaties & interactieve elementen (Startpuntonline)

Plak dit in een nieuw gesprek binnen dit project wanneer je Startpuntonline wil uitbreiden met animaties en interactieve elementen. Werkt samen met `master-prompt-werkstijl.md` (die blijft leidend voor toon en vraagstijl).

---

## Prompt

Ik wil de bestaande Startpuntonline-website (alle 6 pagina's: Home, Diensten, Portfolio, Prijzen, Over, Contact) uitbreiden met animaties en interactieve elementen. Dit is mijn eigen bureausite — het mag zichtbaar en overtuigend zijn, niet krampachtig subtiel. Tegelijk moet het professioneel ogen, niet gimmicky.

**Gewenste elementen:**

1. **Scroll-animaties** — secties en tekstblokken bouwen zich zichtbaar op terwijl je scrollt (fade + translate, niet alleen fade). Dit moet consistent zijn over alle pagina's, niet per pagina een andere stijl.
2. **Voor/na-slider of hover-showcase in de portfolio** — de drie voorbeeldsites (Van Dijk Klussen, Salon Meraki, De Walnoot) moeten interactief te bekijken zijn, bijvoorbeeld met een sleepbare voor/na-vergelijking of een showcase-effect bij hover dat meer laat zien dan een statische screenshot.
3. **Micro-interacties** — knoppen met duidelijke hover/press-feedback, een sticky navigatiebalk die van transparant naar solid verandert bij scrollen, en eventueel een subtiel custom cursor-effect (alleen desktop, niet op mobiel forceren).
4. **Subtiel bewegende achtergrond** — bijvoorbeeld in de hero-sectie, zonder dat het afleidt van de tekst of leesbaarheid schaadt.

**Technische eisen (niet onderhandelbaar):**

- Vanilla HTML/CSS/JS, geen build-tools, geen frameworks — dit moet direct werken zoals het bestaande sjabloon (`sjabloon-klussenbedrijf.html`).
- **Verplichte fallback**: `@media (prefers-reduced-motion: reduce)` zet alle animaties uit of naar een neutrale staat. Dit geldt ook al mag het verder niet subtiel zijn.
- Gebruik `IntersectionObserver` voor scroll-animaties, geen scroll-event-listeners (performance).
- Check laadtijd: geen zware externe libraries tenzij ik daar expliciet om vraag. Als een libary echt nodig is, licht dat toe met alternatief en trade-off, en vraag het na voordat je het toevoegt.
- Consistentie: dezelfde animatie-taal (timing, easing, afstanden) op alle 6 pagina's — geen losse stijlen per pagina.
- Werkt op mobiel: geen hover-only interactie als enige manier om content te zien (bijv. voor/na-slider moet ook met touch werken).

**Vraag me vooraf** (conform mijn werkstijl-prompt):
- Welke van de 4 elementen hierboven eerst, of allemaal in één keer?
- Of je met bestaande pagina's begint of dat ik een van de zes eerst als voorbeeld/proef aanlever.
- Of ik een aparte losse demo-pagina bouw om de animatiestijl eerst goed te keuren, voordat het over alle 6 pagina's gaat.

---

## Skills & technieken die hierbij gebruikt worden

Puur informatief — hoef je niet los te vragen, dit past Claude automatisch toe zodra je bovenstaande prompt gebruikt:

- **Intersection Observer API** — voor scroll-reveals, vanilla JS, geen dependency.
- **CSS `clip-path` of een `<input type="range">`** — voor de voor/na-slider, ook zonder externe library te bouwen.
- **`requestAnimationFrame`** — voor vloeiende cursor- en hover-effecten.
- **CSS `@keyframes` met gradients, of een lichte canvas-implementatie** — voor de bewegende achtergrond.
- **Optioneel alternatief**: de library AOS (Animate On Scroll) via CDN als je liever declaratief werkt met data-attributen in plaats van custom JS. Kost een externe request, maar bespaart onderhoudstijd. Ik geef aan wanneer dit een goede ruil is.

## Skills binnen dit Claude-project

- De ingebouwde **frontend-design skill** wordt al automatisch geraadpleegd bij dit soort werk (styling-richtlijnen, geen actie van jouw kant nodig).
- **Overweeg** een eigen `master-prompt-animatie-standaarden.md` toe te voegen aan de projectkennis zodra de eerste versie staat — met de gekozen timing/easing/afstanden erin vastgelegd. Dat voorkomt dat elke volgende sessie een net iets andere animatiestijl introduceert, net zoals je nu al met werkstijl en site-generator doet.
- **Let op bij hergebruik voor klanten**: deze "niet subtiel"-aanpak is bewust voor je eigen bureausite. Voor klantsites (klussenbedrijf, salon, horeca) moet de intensiteit waarschijnlijk per niche worden bijgesteld — een begrafenisondernemer-achtige nuchtere klusbedrijf-site vraagt om minder beweging dan een trendy salon. Zet dit dus niet 1-op-1 door naar `master-prompt-website-generator.md` zonder dat bewust te heroverwegen.
