# RENES STUDY LAB

Persoonlijke leeromgeving voor René. De eerste hoofdstudie is KNVB VC2; later kunnen onder meer werk, business, muziek en persoonlijke ontwikkeling worden toegevoegd.

## Projectstatus — technische basis

- Eigen private GitHub-repository: `JakeScholte/renes-study-lab`
- StudyForge-geïnspireerde navigatie en donkerblauw/paarse vormgeving
- Startdashboard met KNVB VC2 als eerste hoofdstudie
- Acht werkruimtes: Start, Leer in stappen, Leg het uit, Slim herhalen, Oefentoetsen, Flashcards, Lesmateriaal en Mijn voortgang
- PIN-toegang via Supabase Edge Function `study-access`
- 6–12-cijferige PIN, maximaal 5 foutieve pogingen per 15 minuten per IP-hash
- Tijdelijk ondertekend toegangstoken (12 uur); automatische UI-vergrendeling na 30 minuten inactiviteit
- PIN-attempts-tabel is alleen server-side toegankelijk (RLS aan, anon/authenticated ingetrokken)

## PIN-toegang instellen (eenmalig)

Open Supabase Dashboard → Edge Functions → Secrets en voeg toe:

- `STUDY_PIN`: jouw eigen toegangscode van 6–12 cijfers. Deel deze niet in chat of GitHub.
- `STUDY_SESSION_SECRET`: minimaal 32 willekeurige tekens, gegenereerd met een wachtwoordmanager of cryptografische generator. Deel deze nooit en commit hem nooit.

De Edge Function gebruikt de Supabase server-side secret key uit de standaard omgevingsvariabelen om alleen de rate-limit tabel te beheren. Geen secret/service-role key staat in de browser of repository.

De functie is al gedeployed als `study-access`. De webapp roept deze aan met de publieke publishable key en slaat het tijdelijke toegangstoken alleen op in `sessionStorage`.

## Belangrijke beveiligingsgrens

De PIN-gate schermt de huidige gebruikersinterface af. **Voordat persoonlijke lesbestanden, voortgang of andere privédata worden toegevoegd, moeten alle lees- en schrijfoperaties via server-side Edge Functions lopen die het toegangstoken valideren.** Gebruik geen directe browserqueries naar privé-tabellen of Storage. Een sessietoken in `sessionStorage` is bovendien niet hetzelfde als een HttpOnly-cookie; voorkom XSS en houd de sessieduur beperkt.

De rate-limit is een extra drempel, geen vervanging voor een sterke toegangscode. Kies geen verjaardag, herhaalde cijfers of een code die je elders gebruikt.

## Bestanden

- `index.html` — app-entrypoint
- `styles.css` — responsive vormgeving en navigatie
- `app.js` — app-shell, PIN-scherm en sessiebeheer
- `config.js` — publieke Supabase Project URL en publishable key
- `.gitignore` — lokale en deploymentbestanden uitsluiten

## Hosting

De repository is privé. GitHub Pages maakt een website niet automatisch privé. De uiteindelijke publicatie moet de Supabase-PIN-gate gebruiken; de broncode blijft los van persoonlijke documenten. Gebruik geen openbare Storage-buckets.

## Inhoudelijke uitgangspunten

KNVB VC2 wordt gevuld op basis van René's eigen officiële cursusmateriaal. Verzin geen officiële cursusinhoud of leerdoelen. Scheid officiële lesstof van aanvullende uitleg en voorbeelden.

---
**Learn. Understand. Apply. Master.**
