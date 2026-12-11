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

## Openbare lesstof en PIN-toegang

Deze repository en de GitHub Pages-website zijn openbaar. De PIN-gate is de normale toegangspoort tot het dashboard: 6–12 cijfers, rate limiting bij mislukte pogingen en sessievergrendeling. De lesstof voor KNVB VC2 is door René aangemerkt als niet-vertrouwelijk en mag daarom als openbare cursusinhoud in deze repository worden opgenomen.

Belangrijk onderscheid: de PIN beschermt de normale interface-flow, maar is geen toegangscontrole op statische bestanden. Iemand die de openbare repository of website rechtstreeks benadert, kan bestanden en broncode bekijken zonder eerst de PIN in te voeren. Dat is voor de door René aangewezen openbare lesstof acceptabel.

Beveiligingsafspraken blijven:
- Plaats nooit de PIN, sessiesleutel, service-role/secret key of andere inloggegevens in deze repository.
- De Supabase server-side secret key blijft uitsluitend server-side; de browser gebruikt alleen de publieke publishable key.
- Voeg geen materiaal toe dat later toch vertrouwelijk of persoonlijk blijkt zonder eerst de opslag- en toegangsopzet te wijzigen.
- De PIN-attempts-tabel blijft server-side en RLS-beveiligd.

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
