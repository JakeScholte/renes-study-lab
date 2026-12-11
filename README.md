# RENES STUDY LAB

Persoonlijke leeromgeving voor René. De eerste hoofdstudie is KNVB VC2; later kunnen onder meer werk, business, muziek en persoonlijke ontwikkeling worden toegevoegd.

## Projectstatus

**Fase 1 — technische basis**

- Eigen repository: `JakeScholte/renes-study-lab`
- StudyForge-geïnspireerde navigatie en donkerblauw/paarse vormgeving
- Startdashboard met KNVB VC2 als eerste hoofdstudie
- Acht werkruimtes: Start, Leer in stappen, Leg het uit, Slim herhalen, Oefentoetsen, Flashcards, Lesmateriaal en Mijn voortgang
- Supabase Auth-login voorbereid
- Geen openbare registratie of lokale demo-toegang

## Bestanden

- `index.html` — app-entrypoint
- `styles.css` — responsive vormgeving en navigatie
- `app.js` — app-shell, pagina's en Supabase Auth
- `config.js` — publieke Supabase Project URL en publishable key
- `.gitignore` — lokale en deploymentbestanden uitsluiten

## Supabase koppelen

1. Maak een afzonderlijk Supabase-project voor RENES STUDY LAB.
2. Schakel Email/Password sign-in in.
3. Maak uitsluitend de persoonlijke gebruiker handmatig aan via Supabase Auth; bouw geen publieke registratie.
4. Vul in `config.js` de Project URL en de **publishable key** in.
5. Gebruik nooit een `service_role`- of secret key in browsercode.
6. Stel database- en Storage-RLS policies in voordat persoonlijke gegevens of bestanden worden opgeslagen.

De publishable key is bedoeld voor gebruik in de browser. Privacy wordt afgedwongen door Auth, RLS en Storage policies — niet door de key geheim te houden.

## Hosting en privacy

De repository is privé. GitHub Pages maakt een website niet automatisch privé. Gebruik voor de uiteindelijke persoonlijke omgeving een hostingoplossing die bij de gewenste toegangsbeveiliging past, bijvoorbeeld Vercel met Supabase Auth. De huidige code toont geen studiewerkruimte zolang Supabase nog niet is geconfigureerd.

## Lokaal bekijken

Omdat `app.js` een ES-module importeert, open je de app via een lokale webserver en niet rechtstreeks via `file://`. Na Supabase-configuratie kan de login getest worden.

## Inhoudelijke uitgangspunten

KNVB VC2 wordt gevuld op basis van René's eigen officiële cursusmateriaal. De app mag officiële cursusinhoud niet verzinnen. Aanvullende uitleg en voorbeelden moeten herkenbaar gescheiden blijven van de aangeleverde lesstof.

---
**Learn. Understand. Apply. Master.**
