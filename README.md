# RENES STUDY LAB

Persoonlijke leeromgeving voor René. De bestaande leeromgeving is leeggemaakt en staat klaar om opnieuw met cursusmateriaal te worden gevuld.

## Huidige basis

- StudyForge-geïnspireerde navigatie en antraciet/paarse vormgeving.
- Acht werkruimtes: Start, Leer in stappen, Leg het uit, Slim herhalen, Oefentoetsen, Flashcards, Lesmateriaal en Mijn voortgang.
- De acht werkruimtes zijn aanwezig en wachten op nieuwe lesstof.
- Er is momenteel geen cursusinhoud, oefentoets, flashcardset of lesmodule geladen.
- PIN-toegang via Supabase Edge Function `study-access`.
- 6–12-cijferige PIN, maximaal 5 foutieve pogingen per 15 minuten per IP-hash.
- Tijdelijk ondertekend toegangstoken (12 uur); automatische UI-vergrendeling na 30 minuten inactiviteit.
- PIN-attempts-tabel is alleen server-side toegankelijk (RLS aan; clientrollen hebben geen toegang).

## PIN-configuratie

Supabase Dashboard → Edge Functions → Secrets:

- `STUDY_PIN`: persoonlijke toegangscode van 6–12 cijfers. Deel deze niet in chat of GitHub.
- `STUDY_SESSION_SECRET`: minimaal 32 willekeurige tekens. Deel deze nooit en commit hem nooit.

De Edge Function gebruikt de Supabase server-side secret key uitsluitend server-side voor rate limiting. Er staat geen service-role/secret key in de browsercode of repository. De browser gebruikt alleen de publieke publishable key.

## Openbare lesstof en PIN-toegang

Deze repository en de GitHub Pages-website zijn openbaar. De PIN-gate is de normale toegangspoort tot het dashboard: 6–12 cijfers, rate limiting bij mislukte pogingen en sessievergrendeling. Nieuw aangeleverd lesmateriaal mag als openbare cursusinhoud in deze repository worden opgenomen, conform de keuze van René.

Belangrijk onderscheid: de PIN beschermt de normale interface-flow, maar is geen toegangscontrole op statische bestanden. Iemand die de openbare repository of website rechtstreeks benadert, kan bestanden en broncode bekijken zonder eerst de PIN in te voeren. Dat is voor de door René aangewezen openbare lesstof acceptabel.

Beveiligingsafspraken blijven:
- Plaats nooit de PIN, sessiesleutel, service-role/secret key of andere inloggegevens in deze repository.
- De Supabase server-side secret key blijft uitsluitend server-side; de browser gebruikt alleen de publieke publishable key.
- Voeg geen materiaal toe dat later toch vertrouwelijk of persoonlijk blijkt zonder eerst de opslag- en toegangsopzet te wijzigen.
- De PIN-attempts-tabel blijft server-side en RLS-beveiligd.

## Inhoudelijke uitgangspunten

De leeromgeving wordt opnieuw gevuld op basis van het cursusmateriaal dat René opnieuw aanlevert. Verzin geen officiële cursusinhoud of leerdoelen. Behoud de oorspronkelijke hoofdstukvolgorde, terminologie en detailniveau. Scheid broninhoud duidelijk van aanvullende uitleg en voorbeelden.

## Bestanden

- `index.html` — app-entrypoint
- `styles.css` — responsive vormgeving en navigatie
- `app.js` — app-shell, PIN-scherm, sessiebeheer en werkruimtes
- `config.js` — publieke Supabase Project URL en publishable key
- `.github/workflows/` — GitHub Pages deployment

---
**Learn. Understand. Apply. Master.**
