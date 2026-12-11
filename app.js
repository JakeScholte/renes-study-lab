const config = window.RENES_CONFIG || {};
const hasSupabase = Boolean(config.supabaseUrl && config.supabasePublishableKey);
const app = document.querySelector("#app");
const toastNode = document.querySelector("#toast");
const ACCESS_URL = hasSupabase ? `${config.supabaseUrl}/functions/v1/study-access` : "";

const navItems = [
  ["start","⌂","Start"], ["stappen","▤","Leer in stappen"],
  ["uitleg","✧","Leg het uit"], ["herhalen","↻","Slim herhalen"],
  ["toetsen","▣","Oefentoetsen"], ["flashcards","▧","Flashcards"],
  ["materiaal","◫","Lesmateriaal"], ["voortgang","⌁","Mijn voortgang"]
];

let activePage = "start";
let mobileNavOpen = false;
let accessToken = null;
let idleTimer = null;

function escapeHtml(value="") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}
function toast(message, error=false) {
  toastNode.textContent = message;
  toastNode.className = error ? "toast visible error" : "toast visible";
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => toastNode.className = "toast", 3200);
}
function icon(name) {
  const paths = {
    start:'<path d="m3 10 9-7 9 7v10a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 20Z"/><path d="M9 22V12h6v10"/>',
    stappen:'<path d="M3 5.5c3-1.2 6-1.2 9 .5v14c-3-1.7-6-1.7-9-.5z"/><path d="M21 5.5c-3-1.2-6-1.2-9 .5v14c3-1.7 6-1.7 9-.5z"/>',
    uitleg:'<path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    herhalen:'<path d="M20 7v5h-5"/><path d="M20 12a8 8 0 1 0 1 4"/>',
    toetsen:'<rect x="5" y="3" width="14" height="19" rx="2"/><path d="M9 3.5V2h6v1.5M9 9h6M9 13h6M9 17h3"/>',
    flashcards:'<rect x="7" y="4" width="14" height="17" rx="2"/><path d="M4 8v12a2 2 0 0 0 2 2h11M11 9h6M11 13h5"/>',
    materiaal:'<path d="M4 5h4v16H4zM10 3h5v18h-5zM17 7l3-1 3 13-3 1z"/>',
    voortgang:'<path d="M3 3v18h18"/><path d="m6 15 4-4 3 3 6-7"/>'
  };
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.start)+'</svg>';
}
async function accessRequest(payload, token=null) {
  const headers = { "Content-Type":"application/json", "apikey":config.supabasePublishableKey };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(ACCESS_URL, { method:"POST", headers, body:JSON.stringify(payload) });
  const result = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(result.error || "Toegang kon niet worden gecontroleerd.");
  return result;
}
function clearIdleTimer() {
  if (idleTimer) window.clearTimeout(idleTimer);
}
function lockLab(message="Je Study Lab is vergrendeld.") {
  clearIdleTimer();
  accessToken = null;
  sessionStorage.removeItem("renesStudySession");
  renderLogin(message);
}
function resetIdleTimer() {
  clearIdleTimer();
  idleTimer = window.setTimeout(()=>lockLab("Je sessie is verlopen. Voer je toegangscode opnieuw in."), 30*60*1000);
}
function renderLogin(message="Voer je persoonlijke toegangscode in om jouw dashboard te openen.") {
  app.innerHTML = `
    <main class="auth-shell">
      <section class="auth-card">
        <div class="brand-lockup"><div class="brand-mark">R</div><div><div class="brand-name">RENES <span>STUDY LAB</span></div><div class="brand-caption">PERSONAL LEARNING ENVIRONMENT</div></div></div>
        <div class="auth-symbol">⌑</div>
        <p class="eyebrow">JOUW LEEROMGEVING</p>
        <h1>Toegangscode<span>.</span></h1>
        <p class="auth-copy" id="auth-message">${escapeHtml(message)}</p>
        ${hasSupabase ? `
          <form id="pin-form" class="login-form">
            <label for="pin">Persoonlijke toegangscode (6–12 cijfers)</label>
            <input id="pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{6,12}" minlength="6" maxlength="12" autocomplete="current-password" required placeholder="••••••" autofocus>
            <button class="primary-button" type="submit">Open mijn dashboard <span>→</span></button>
            <p class="form-note">Persoonlijke toegang · Automatische vergrendeling na 30 minuten inactiviteit</p>
          </form>` : `
          <div class="setup-notice"><strong>Eenmalige configuratie nodig</strong><p>De beveiligde toegang wordt actief zodra de Supabase-projectconfiguratie en servergeheimen zijn ingesteld.</p></div>`}
        <div class="auth-footer"><span>LEARN.</span><span>UNDERSTAND.</span><span>APPLY.</span><span>MASTER.</span></div>
      </section>
      <div class="auth-orbit orbit-a"></div><div class="auth-orbit orbit-b"></div>
    </main>`;
  const form = document.querySelector("#pin-form");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const button = form.querySelector("button");
    const pinInput = form.querySelector("#pin");
    button.disabled = true; button.textContent = "Toegang controleren…";
    try {
      const result = await accessRequest({action:"login",pin:pinInput.value});
      accessToken = result.token;
      sessionStorage.setItem("renesStudySession", accessToken);
      pinInput.value = "";
      renderLab();
      resetIdleTimer();
    } catch (error) {
      document.querySelector("#auth-message").textContent = error.message;
      pinInput.value = ""; pinInput.focus();
      button.disabled = false; button.innerHTML = 'Open mijn dashboard <span>→</span>';
    }
  });
}
function bindSessionActivity() {
  ["pointerdown","keydown","touchstart","scroll"].forEach(eventName =>
    window.addEventListener(eventName, resetIdleTimer, {passive:true})
  );
}
function pageContent() {
  const common = {
    start: `
      <div class="welcome-row"><div><p class="eyebrow">MIJN WERKPLEK</p><h1>Goedemorgen, René.</h1><p class="muted">Welkom terug in jouw persoonlijke leeromgeving.</p></div><div class="date-chip">${new Intl.DateTimeFormat("nl-NL",{weekday:"long",day:"numeric",month:"long"}).format(new Date())}</div></div>
      <section class="hero-panel"><div class="hero-copy"><p class="eyebrow light">JOUW HOOFDSTUDIE</p><h2>KNVB <span>VC2</span></h2><p>Van theorie naar inzicht. Van inzicht naar handelen op het veld.</p><button class="hero-button" data-go="stappen">Verder met leren <b>→</b></button></div><div class="hero-ball">⚽</div><div class="hero-glow"></div></section>
      <div class="section-heading"><div><p class="eyebrow">JOUW LEERROUTE</p><h2>Waar wil je mee aan de slag?</h2></div></div>
      <div class="quick-grid">
        <button class="quick-card" data-go="stappen"><span class="quick-icon lavender">${icon("stappen")}</span><strong>Leer in stappen</strong><small>Werk doelgericht door de theorie.</small><b>Open leerroute →</b></button>
        <button class="quick-card" data-go="uitleg"><span class="quick-icon blue">${icon("uitleg")}</span><strong>Leg het uit</strong><small>Controleer of je de stof echt begrijpt.</small><b>Start uitleg →</b></button>
        <button class="quick-card" data-go="herhalen"><span class="quick-icon mint">${icon("herhalen")}</span><strong>Slim herhalen</strong><small>Houd kennis actief en scherp.</small><b>Herhaal kennis →</b></button>
        <button class="quick-card" data-go="toetsen"><span class="quick-icon peach">${icon("toetsen")}</span><strong>Oefentoetsen</strong><small>Test wat je al beheerst.</small><b>Bekijk toetsen →</b></button>
      </div>
      <section class="lower-grid"><article class="panel"><p class="eyebrow">STUDIES</p><h3>Mijn leergebieden</h3><div class="study-row"><div class="study-badge football">⚽</div><div><strong>KNVB VC2</strong><small>Hoofdstudie · Actief</small></div><span class="status-pill">In opbouw</span></div><div class="study-row muted-study"><div class="study-badge">▤</div><div><strong>Werk & ontwikkeling</strong><small>Wordt later toegevoegd</small></div><span class="status-pill planned">Gepland</span></div><div class="study-row muted-study"><div class="study-badge">♫</div><div><strong>Muziek</strong><small>Wordt later toegevoegd</small></div><span class="status-pill planned">Gepland</span></div></article>
      <article class="panel focus-panel"><p class="eyebrow">STUDY LAB</p><h3>Jouw leerprincipe</h3><div class="focus-quote">“Niet alleen weten wat je doet, maar begrijpen waarom je het doet.”</div><p class="muted small">Bestudeer de theorie, leg het uit in je eigen woorden en vertaal het naar de praktijk.</p></article></section>`,
    stappen: section("LEER IN STAPPEN","Bouw kennis rustig en gestructureerd op.","De VC2-leerroute verschijnt hier zodra de officiële cursusmaterialen zijn toegevoegd.","book-open"),
    uitleg: section("LEG HET UIT","Laat zien wat je werkelijk hebt begrepen.","In deze ruimte ga je leerstof in je eigen woorden uitleggen en je begrip verdiepen.","sparkles"),
    herhalen: section("SLIM HERHALEN","Houd belangrijke kennis actief.","Hier komt jouw persoonlijke herhaalschema op basis van onderwerpen die extra aandacht vragen.","refresh"),
    toetsen: section("OEFENTOETSEN","Oefen en controleer je kennis.","Toetsen worden opgebouwd vanuit jouw aangeleverde VC2-lesmateriaal. Er wordt nog geen officiële toetsinhoud verondersteld.","clipboard-check"),
    flashcards: section("FLASHCARDS","Train begrippen en inzichten.","Jouw persoonlijke kaartensets verschijnen hier zodra de eerste lesstof is verwerkt.","layers"),
    materiaal: section("LESMATERIAAL","Jouw centrale bibliotheek.","Hier komt de beveiligde bibliotheek voor PDF's, presentaties, documenten en eigen aantekeningen.","folder-open"),
    voortgang: section("MIJN VOORTGANG","Volg jouw ontwikkeling.","Zodra je met lessen en oefeningen werkt, verzamelen we hier jouw resultaten en leerhistorie.","chart")
  };
  return common[activePage] || common.start;
}
function section(title, subtitle, description, glyph) {
  return `<div class="page-intro"><p class="eyebrow">RENES STUDY LAB</p><h1>${title}</h1><p class="muted">${subtitle}</p></div><section class="empty-state panel"><div class="empty-icon">${glyph==="book-open"?"▤":glyph==="sparkles"?"✧":glyph==="refresh"?"↻":glyph==="clipboard-check"?"▣":glyph==="layers"?"▧":glyph==="folder-open"?"◫":"⌁"}</div><h2>Deze werkruimte wordt ingericht</h2><p>${description}</p><span class="status-pill planned">Basisfase</span></section>`;
}
function renderLab() {
  app.innerHTML = `
    <div class="app-layout">
      <aside class="sidebar ${mobileNavOpen?"open":""}">
        <div class="brand-lockup"><div class="brand-mark small-mark">R</div><div><div class="brand-name">RENES <span>STUDY LAB</span></div><div class="brand-caption">LEARN · DEVELOP · MASTER</div></div></div>
        <p class="sidebar-label">MIJN WERKPLEK</p>
        <nav class="nav-list" aria-label="Hoofdnavigatie">${navItems.map(([id,glyph,label])=>`<button class="nav-link ${activePage===id?"active":""}" data-page="${id}"><span class="nav-icon">${icon(id)}</span><span>${label}</span>${activePage===id?'<i class="active-dot"></i>':""}</button>`).join("")}</nav>
        <div class="sidebar-bottom"><div class="sidebar-user"><div class="user-avatar">R</div><div><strong>René</strong><small>Persoonlijke omgeving</small></div><button class="logout-button" id="logout" title="Uitloggen">↗</button></div><div class="sidebar-foot">RENES STUDY LAB <span>·</span> V0.1</div></div>
      </aside>
      <main class="main-column">
        <header class="topbar"><button class="mobile-menu" id="mobile-menu" aria-label="Menu">☰</button><div class="breadcrumb">MIJN WERKPLEK <span>/</span> ${navItems.find(x=>x[0]===activePage)?.[2]||"Start"}</div><div class="topbar-right"><span class="secure-label"><i></i> PRIVÉ OMGEVING</span><div class="top-avatar">R</div></div></header>
        <div class="page-content">${pageContent()}</div>
      </main>
    </div>`;
  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click",()=>{activePage=button.dataset.page;mobileNavOpen=false;renderLab();}));
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click",()=>{activePage=button.dataset.go;renderLab();}));
  document.querySelector("#mobile-menu")?.addEventListener("click",()=>{mobileNavOpen=!mobileNavOpen;renderLab();});
  document.querySelector("#logout")?.addEventListener("click",()=>lockLab("Je bent uitgelogd."));
}
function renderConfigError() {
  app.innerHTML = `<main class="auth-shell"><section class="auth-card"><div class="brand-lockup"><div class="brand-mark">R</div><div><div class="brand-name">RENES <span>STUDY LAB</span></div><div class="brand-caption">CONFIGURATIE</div></div></div><h1>De beveiligde omgeving wordt voorbereid.</h1><p class="auth-copy">De projectbasis staat klaar. Om inloggen te activeren, moet eerst een eigen Supabase-project worden gekoppeld. Tot die tijd blijft de leeromgeving gesloten.</p><div class="setup-notice"><strong>Volgende technische stap</strong><p>Maak het Supabase-project aan, activeer e-mail/wachtwoord-authenticatie en vul de Project URL en publishable key in config.js in.</p></div></section></main>`;
}
async function start() {
  if (!hasSupabase) { renderLogin("De projectconfiguratie ontbreekt."); return; }
  bindSessionActivity();
  const savedToken = sessionStorage.getItem("renesStudySession");
  if (savedToken) {
    try {
      await accessRequest({action:"validate"}, savedToken);
      accessToken = savedToken;
      renderLab();
      resetIdleTimer();
      return;
    } catch {
      sessionStorage.removeItem("renesStudySession");
    }
  }
  renderLogin();
}
start().catch(error=>{console.error(error);renderLogin("Er ging iets mis bij het starten. Probeer de pagina opnieuw te laden.");});
