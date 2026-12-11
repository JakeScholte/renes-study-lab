# RENES STUDY LAB

Persoonlijke leeromgeving voor René. De eerste hoofdstudie is KNVB VC2; later kunnen onder meer werk, business, muziek en persoonlijke ontwikkeling worden toegevoegd.

## Huidige basis

- StudyForge-geïnspireerde navigatie en antraciet/paarse vormgeving.
- Acht werkruimtes: Start, Leer in stappen, Leg het uit, Slim herhalen, Oefentoetsen, Flashcards, Lesmateriaal en Mijn voortgang.
- Eerste VC2-leeronderdeel: **Model Coachen van voetballen**.
- De leerroute benoemt expliciet de **Oefen- en leerfase**.
- PIN-toegang via Supabase Edge Function `study-access`.
- 6–12-cijferige PIN, maximaal 5 foutieve pogingen per 15 minuten per IP-hash.
- Tijdelijk ondertekend toegangstoken (12 uur); automatische UI-vergrendeling na 30 minuten inactiviteit.
- PIN-attempts-tabel is alleen server-side toegankelijk (RLS aan; clientrollen hebben geen toegang).

## PIN-configuratie

Supabase Dashboard → Edge Functions → Secrets:

- `STUDY_PIN`: persoonlijke toegangscode van 6–12 cijfers. Deel deze niet in chat of GitHub.
- `STUDY_SESSION_SECRET`: minimaal 32 willekeurige tekens. Deel deze nooit en commit hem nooit.

De Edge Function gebruikt de Supabase server-side secret key uitsluitend server-side voor rate limiting. Er staat geen service-role/secret key in de browsercode of repository. De browser gebruikt alleen de publieke publishable key.

## Belangrijke hosting- en privacygrens

**Deze repository staat momenteel op Public en de GitHub Pages-website is publiek gehost.** Een PIN-scherm verbergt de interface voor normale bezoekers, maar maakt de website, HTML, CSS, JavaScript of bestanden in de repository niet privé. Behandel de PIN-gate daarom niet als volledige privacybeveiliging voor bestanden die in GitHub of GitHub Pages staan.

Daarom geldt:

- Plaats nooit de PIN, sessiesleutel, service-role/secret key of persoonlijke documenten in deze repository.
- Zet geen privé-cursusbestanden, voortgang, persoonlijke aantekeningen of andere privégegevens in statische bestanden, openbare Storage-buckets of de GitHub Pages-map.
- De huidige PIN-gate beschermt de toegang tot de interface. De huidige Edge Function heeft nog geen beveiligde lesmateriaal- of voortgangs-API.
- Voordat privélesmateriaal of persoonlijke voortgang wordt toegevoegd, moeten alle lees- en schrijfverzoeken via server-side Edge Functions lopen die het ondertekende toegangstoken valideren. Bestanden moeten in een private Storage-bucket staan en alleen via gecontroleerde, tijdelijke toegang worden aangeboden.
- Een sessietoken in `sessionStorage` is niet hetzelfde als een HttpOnly-cookie; voorkom XSS en houd de sessieduur beperkt.

Wil je dat ook de broncode en de website zelf uitsluitend voor jou zichtbaar zijn, dan is een hostingoplossing met echte toegangscontrole nodig. GitHub Pages op een gratis account biedt geen privé gepubliceerde site.

## Inhoudelijke uitgangspunten

KNVB VC2 wordt gevuld op basis van René's eigen officiële cursusmateriaal. Verzin geen officiële cursusinhoud of leerdoelen. Scheid officiële lesstof van aanvullende uitleg en voorbeelden. De eerste inhoudelijke module is **Model Coachen van voetballen**. Gebruik consequent de term **Oefen- en leerfase**.

## Bestanden

- `index.html` — app-entrypoint
- `styles.css` — responsive vormgeving en navigatie
- `app.js` — app-shell, PIN-scherm, sessiebeheer en werkruimtes
- `config.js` — publieke Supabase Project URL en publishable key
- `.github/workflows/` — GitHub Pages deployment

---
**Learn. Understand. Apply. Master.**
