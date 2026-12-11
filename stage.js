/* =====================================================================
   STAGE BIJ NORMEC PRAXIS
   Alle inhoud van de stagepagina staat in window.STAGE hieronder.
   - Foto's: een pad in deze site (bv. "img/stage/foto.jpg") of een bestandsnaam uit Wix Media.
   - TikTok-video: zet het bestand in img/stage/ en vul "video" in (bv. "img/stage/stagedag.mp4"),
     of plak een TikTok-link in "tiktok".
   ===================================================================== */
window.STAGE = {
  logo: "https://normecgroup.com/dist/images/logos/logo-primary.svg",
  titel: "Stage bij Normec Praxis",
  kort: "Van een salesboek op mijn bureau tot een volledige aanpak om nieuwe klanten te vinden voor CertProof: koude leadgeneratie met lemlist, nieuwsbrieven, LinkedIn-posts en demo's bij bedrijven.",
  hero: "img/stage/victor-bureau.jpg",
  feiten: [
    ["Bedrijf", "Normec Praxis, Izegem"],
    ["Sector", "Praktijkgerichte veiligheidsopleidingen"],
    ["Product", "CertProof"],
    ["Focus", "Leadgeneratie, marketing en demo's"],
    ["Jaar", "2026"]
  ],
  bedrijf: [
    "Normec Praxis maakt deel uit van de Normec-groep en is gespecialiseerd in praktische veiligheidsopleidingen: heftruck, hoogwerker, VCA en veel meer. Theorie wordt er meteen praktijk, met opleidingen die afgestemd zijn op wat elke klant echt nodig heeft.",
    "Tijdens mijn stage werkte ik vooral rond CertProof, het nieuwe digitale overzicht waarin bedrijven alle attesten van hun medewerkers op één plek zien."
  ],
  probleem: {
    titel: "Het probleem dat CertProof oplost",
    vraag: "Stel dat een inspecteur morgen het attest van een van je heftruckchauffeurs wil zien. Heb je het binnen de minuut?",
    zonder: ["Attesten zitten bij verschillende opleiders", "Medische attesten staan ergens anders", "Eén collega houdt een Excel-lijst bij", "Een verlopen certificaat valt pas op als iemand ernaar vraagt"],
    met: ["Alle attesten op één plek, ook van andere opleiders", "Een mail voordat een attest vervalt", "De medewerker toont zijn attest op zijn smartphone", "Bij een audit exporteer je alles naar Excel of zip"]
  },

  /* Het verhaal van de stage, hoofdstuk per hoofdstuk */
  hoofdstukken: [
    { id: "boek", kort: "Het boek", titel: "Het begon met een boek", },
    { id: "lemlist", kort: "Koude leads", titel: "Koude leadgeneratie met lemlist" },
    { id: "nieuwsbrief", kort: "Nieuwsbrieven", titel: "Nieuwsbrieven voor bestaande klanten" },
    { id: "posts", kort: "LinkedIn", titel: "LinkedIn-posts in Canva" },
    { id: "demo", kort: "Demo's", titel: "Demo's bij bedrijven" },
    { id: "tiktok", kort: "Stagedag", titel: "Een dag op stage, in één video" }
  ],

  boek: {
    foto: "img/stage/slim-prospecteren.jpg",
    titel: "Slim Prospecteren",
    auteur: "Jorik Van den Bosch",
    tekst: [
      "Mijn stage begon niet achter een computer, maar met een boek: Slim Prospecteren van Jorik Van den Bosch, een no-nonsense salesgids om structureel nieuwe B2B-klanten te vinden.",
      "Ik las het en vertaalde de lessen meteen naar de praktijk. Het boek werd het fundament van alles wat volgde: de lemlist-campagne, de mails, de belscripts en de manier waarop ik demo's aanpak."
    ],
    lessen: [
      ["Persoonlijk, geen reclame", "Korte mails in platte tekst, zonder logo of banner. Ze moeten aanvoelen als een bericht van een mens."],
      ["Eén vraag per mail", "Elke mail eindigt met één vraag die je in één zin kunt beantwoorden."],
      ["Meerdere kanalen", "Mail, LinkedIn en telefoon wisselen elkaar af, in een vast ritme."],
      ["Eerst testen, dan opschalen", "Begin met een kleine groep, kijk wat werkt en schaal pas daarna op."]
    ]
  },

  campagne: {
    intro: "Met de lessen uit het boek bouwde ik in lemlist een campagne voor koude leadgeneratie: bedrijven benaderen die CertProof nog niet kennen. Elke doelgroep kreeg een eigen boodschap, want een HR-verantwoordelijke ligt van andere dingen wakker dan een preventieadviseur.",
    cijfers: [["3", "persona's"], ["5", "stappen per lead"], ["A/B", "versies per mail"], ["4.000+", "contacten klaargezet"]],
    personas: [
      ["Preventieadviseur", "Audits, inspecties en veiligheid op de vloer", "inspectie bij {{bedrijf}}"],
      ["HR", "Tijd: attesten opvragen bij aanwerving en vertrek", "attesten bijhouden bij {{bedrijf}}"],
      ["Bedrijfsleider", "Risico en aansprakelijkheid: wie mag wat?", "wie mag wat bij {{bedrijf}}"]
    ],
    stappen: [
      { dag: "Dag 0", kanaal: "LinkedIn", titel: "Connectieverzoek", a: "Een connectieverzoek zonder nota: eerst kennismaken, nog niets verkopen.", b: "" },
      { dag: "Dag 1", kanaal: "E-mail", titel: "Mail 1: de vraag", a: "“Inspectie bij uw bedrijf”: als een inspecteur morgen een attest vraagt, heb je het dan binnen de minuut?", b: "“Audit bij uw bedrijf”: hoe snel kun je aantonen dat iedereen een geldig certificaat heeft?" },
      { dag: "Dag 8", kanaal: "E-mail", titel: "Mail 2: de klantcase", a: "Hoe HKS zijn attesten bijhoudt: van verspreide Excel-lijsten naar één overzicht. Met een aanbod om de eigen lijst kosteloos te importeren.", b: "Uw certificaten klaar voor een audit: we importeren kosteloos één eigen lijst, zodat je meteen ziet wat vervalt." },
      { dag: "Dag 15", kanaal: "E-mail", titel: "Mail 3: de controle", a: "De herkenbare situatie: een controle, en net de HR-collega die de lijsten bijhoudt is afwezig. Uitnodiging voor een demo van 15 minuten.", b: "Hoe HKS zijn audits voorbereidt: met één klik tonen dat iedereen in orde is, inclusief medische attesten." },
      { dag: "Dag 23", kanaal: "E-mail", titel: "Mail 4: vijf vragen", a: "Een laatste mail met vijf vragen die ook zonder ons van pas komen, en een kosteloze proef tot 31 december.", b: "Vijf vragen om te weten of je klaar bent voor de volgende audit." }
    ],
    regels: ["Platte tekst, zonder logo, banner of bijlage", "Geen link in de eerste mail", "Opvolgmails als antwoord in dezelfde thread", "Versturen op dinsdag tot donderdag, tussen 8 en 10 uur", "Maximaal 30 à 40 nieuwe contacten per dag", "Wie antwoordt, krijgt altijd een persoonlijk antwoord"]
  },

  nieuwsbrief: {
    tekst: [
      "Naast koude leads zijn er de contacten die Normec Praxis al kent: klanten, en mensen die zich inschreven voor het CertProof-webinar. Voor hen werkte ik de nieuwsbriefcampagne van januari 2027 uit: drie nieuwsbrieven, elk voor een andere doelgroep.",
      "Elke nieuwsbrief vertelt hetzelfde verhaal in de taal van de lezer: wie mag wat doen op de werkvloer, en hoe CertProof dat in één overzicht toont. De knop is telkens dezelfde: plan een demo van 15 minuten met je eigen gegevens."
    ],
    brieven: [
      ["img/stage/nb-Bedrijfsleiders.jpg", "Bedrijfsleiders", "Is uw team in orde met zijn attesten? Probeer CertProof 3 maanden gratis", "451"],
      ["img/stage/nb-Ploegchefs_werfleiders.jpg", "Ploegchefs en werfleiders", "Wie mag wat op de werkvloer? Probeer CertProof 3 maanden gratis", "131"],
      ["img/stage/nb-Webinar.jpg", "Webinardeelnemers", "Hoe ziet CertProof eruit voor uw bedrijf?", "42"]
    ],
    werkwijze: [
      ["Lijsten verzamelen", "Contacten uit het klantenbestand en de webinarinschrijvingen samenbrengen in Excel."],
      ["Filteren en opkuisen", "Filteren op functie, branche en bron. Dubbels, lege en foute e-mailadressen eruit, en nagaan dat niemand twee nieuwsbrieven krijgt."],
      ["Klaarzetten als CSV", "Per doelgroep een importbestand voor Copernica, met e-mailadres, opt-in, voornaam voor een persoonlijke aanhef, taal en bron."],
      ["Nieuwsbrief bouwen", "De nieuwsbrief zelf in HTML, met onderwerp en preheader per doelgroep, in de huisstijl van Normec Praxis."],
      ["Testen en versturen", "Eerst een testmail om aanhef en knoppen na te kijken. Daarna versturen op dinsdag of donderdag rond 9 uur."]
    ],
    school: "Contactlijsten via Excel en CSV filteren en segmenteren leerde ik in Idea & Innovation Management. Hier paste ik het toe op echte lijsten, voor een echte campagne."
  },

  posts: [
    ["3e3147_381866e92c424f089df4b0cb66b92249~mv2.png", "Nog 3 lijsten? Of 1 overzicht.", "Preventieadviseur"],
    ["3e3147_6089483e1fad40bcb0f5638e45d76a15~mv2.png", "Mag Koen morgen de hoogwerker op?", "Preventieadviseur"],
    ["3e3147_d04b0377413143139aa565c7f3a55037~mv2.png", "Minder najagen. Meer preventie.", "Preventieadviseur"],
    ["3e3147_dde3cf675e554d4fb63f378da8a8ec44~mv2.png", "Jouw to-do lijst, maar korter.", "HR"],
    ["3e3147_c76a99d610124206b374558ac6c91d50~mv2.png", "Minder vragen aan HR.", "HR"],
    ["3e3147_91df1a39c08047798da768c470f2031c~mv2.png", "Jouw eigen team, al klaar in de demo.", "HR"]
  ],

  demo: {
    intro: "Een demo is waar alles samenkomt. Bedrijven sturen hun eigen Excel-lijst, wij zetten die kosteloos in CertProof, en in de demo zien ze meteen hun eigen team. Ik bereidde demo's voor, gaf ze zelf en belde ook deelnemers van het CertProof-webinar op om hen verder te helpen.",
    stappen: [["Kort gesprek", "15 minuten, online via Microsoft Teams."], ["Wij zetten alles klaar", "Een demo met hun eigen medewerkers en attesten."], ["Zij zien hun team", "Wie in orde is, wat binnenkort vervalt en wie een nieuwe opleiding nodig heeft."]]
  },

  tiktok: {
    tekst: "Voor school maakte ik een korte TikTok-video over hoe een dag op mijn stage eruitziet: van de eerste koffie tot de laatste demo.",
    video: "img/stage/stagedag.mp4",
    poster: "img/stage/stagedag-poster.jpg",
    link: ""
  },

  links: [
    ["Normec Praxis", "https://normecgroup.com/companies/normec-praxis"],
    ["Normec Praxis op LinkedIn", "https://www.linkedin.com/company/normecpraxis"],
    ["CertProof", "https://www.certproof.be/nl/"],
    ["CertProof voor bedrijven", "https://company.certproof.be/nl"]
  ],
  /* Stagementoren: ["Naam", "Functie", "https://www.linkedin.com/in/..."] (alleen als het bedrijf dat toestaat) */
  mentoren: [],

  /* Unieke ervaring: vul titel en tekst in, dan verschijnt het blok op de pagina */
  ervaring: { titel: "", tekst: [] },

  motivatie: [
    "Ik koos voor Normec Praxis omdat ik wilde leren hoe je een nieuw product bij bedrijven op de kaart zet. In de les hoor je veel over marketing en sales, maar ik wilde zelf ervaren hoe dat in de praktijk loopt: van de eerste mail tot een demo bij een klant.",
    "CertProof was nieuw en moest nog zijn weg vinden naar klanten. Dat gaf me de kans om zelf mee te bouwen aan de aanpak, en niet alleen een bestaand proces te volgen."
  ],
  reflectie: [
    "Terugkijkend heeft de stage die motivatie meer dan waargemaakt. Ik ging van een boek over prospecteren naar een volledige aanpak: persona's, een lemlist-campagne, nieuwsbrieven met gefilterde contactlijsten, LinkedIn-posts en demo's.",
    "Ik leerde vooral dat goede communicatie begint bij de lezer: wie is het, waar ligt die van wakker, en welke ene vraag wil je dat hij beantwoordt? Die manier van denken neem ik mee naar elk volgend project."
  ],

  /* Eindstagerapport of presentatie: pad naar het bestand (bv. "img/stage/eindstagerapport.pdf"). Leeg = nog niet beschikbaar. */
  rapport: "",
  /* Formulier: inzendingen komen per mail binnen op dit adres */
  formulierMail: "vanwonterghemvictor@gmail.com",

  leerde: [
    ["Sales is een vak", "Dankzij Slim Prospecteren weet ik dat prospecteren geen geluk is, maar een systeem dat je kunt leren en verbeteren."],
    ["Schrijven voor één lezer", "Een HR-verantwoordelijke en een preventieadviseur hebben een andere zorg. Eén boodschap voor iedereen werkt niet."],
    ["Testen in plaats van gokken", "Met A/B-versies leer je wat echt werkt, in plaats van te vertrouwen op je buikgevoel."],
    ["Zelf demo's geven", "Een product tonen aan bedrijven en vragen live beantwoorden, daar groeide ik het meest."]
  ]
};

/* ---------- weergave van de stagepagina ---------- */
window.renderStage = function (el, H) {
  const S = window.STAGE, esc = H.esc, img = H.img, C = S.campagne;
  const tt = u => { const m = String(u || '').match(/video\/(\d+)/); return m ? m[1] : null; };
  const nr = id => S.hoofdstukken.findIndex(x => x.id == id) + 1;
  const kop = id => { const k = S.hoofdstukken[nr(id) - 1]; return `<span class="eyebrow">Hoofdstuk ${nr(id)} · ${esc(k.kort)}</span><h2>${esc(k.titel)}</h2>`; };

  let h = `<div class="phead st-hero"><div class="wrap st-herogrid">
    <div><a class="crumb" href="#portfolio">← Terug naar portfolio</a><span class="eyebrow" style="color:var(--lime);display:flex">Stage · een van mijn grootste projecten</span><h1>${esc(S.titel)}</h1><p>${esc(S.kort)}</p><div class="tags"><span>Stage</span><span>CertProof</span><span>2026</span></div></div>
    <div class="st-photo">${S.hero ? `<img src="${img(S.hero, 1000)}" alt="Victor aan het werk bij Normec Praxis" data-lb="${S.hero}" data-cap="Aan het werk bij Normec Praxis">` : ''}<div class="st-logo"><img src="${S.logo}" alt="Normec"><b>Praxis</b></div></div>
  </div></div>`;
  h += `<div class="band" style="padding-top:0"><div class="wrap"><div class="facts">${S.feiten.map(f => `<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div>`;
  h += `<div class="two" style="margin-top:64px"><div><span class="eyebrow">Het bedrijf</span><h2>Veiligheid in de praktijk</h2>${S.bedrijf.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    <div class="st-quote"><span>De vraag waar het om draait</span><p>${esc(S.probleem.vraag)}</p></div></div>`;
  h += `<div class="versus" style="margin-top:72px"><span class="eyebrow" style="color:var(--lime)">CertProof</span><h2>${esc(S.probleem.titel)}</h2>
    <div class="switch" role="tablist" id="st-sw"><button class="on" data-k="zonder">Zonder CertProof</button><button data-k="met">Met CertProof</button></div>
    <ul class="st-list" id="st-list"></ul></div>`;

  /* tijdlijn */
  h += `<div style="margin-top:88px"><span class="eyebrow">Mijn stage in zes hoofdstukken</span><h2 style="margin-bottom:24px">Van een boek tot een volledige salesaanpak</h2>
    <ol class="st-time">${S.hoofdstukken.map((k, i) => `<li><a href="#" data-jump="st-${k.id}"><b>${i + 1}</b><span>${esc(k.kort)}</span></a></li>`).join('')}</ol></div>`;

  /* 1 boek */
  const Bk = S.boek;
  h += `<div id="st-boek" class="st-chap"><div class="st-book"><figure data-lb="${Bk.foto}" data-cap="${esc(Bk.titel)} – ${esc(Bk.auteur)}"><img loading="lazy" src="${img(Bk.foto, 900)}" alt="Het boek ${esc(Bk.titel)}"></figure>
    <div>${kop('boek')}${Bk.tekst.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>
    <h3 style="margin:40px 0 18px">Wat ik uit het boek toepaste</h3><div class="mech">${Bk.lessen.map((l, i) => `<article><b>${i + 1}</b><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></article>`).join('')}</div></div>`;

  /* 2 lemlist */
  h += `<div id="st-lemlist" class="versus st-chap">${kop('lemlist').replace('class="eyebrow"', 'class="eyebrow" style="color:var(--lime)"')}<p style="color:#cfe3e6;margin-top:14px;max-width:760px">${esc(C.intro)}</p>
    <div class="st-num">${C.cijfers.map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>
    <h3 style="color:#fff;margin:34px 0 14px">Drie persona's, drie boodschappen</h3>
    <div class="st-pers">${C.personas.map(p => `<article><b>${esc(p[0])}</b><p>${esc(p[1])}</p><span>Onderwerp: “${esc(p[2])}”</span></article>`).join('')}</div>
    <h3 style="color:#fff;margin:34px 0 0">De reeks, stap voor stap</h3>
    <div class="switch" role="tablist" id="st-ab" style="margin-top:16px"><button class="on" data-v="a">Versie A</button><button data-v="b">Versie B</button></div>
    <ol class="st-flow">${C.stappen.map((s, i) => `<li><button class="${i ? '' : 'on'}" data-i="${i}"><span>${esc(s.dag)} · ${esc(s.kanaal)}</span><b>${esc(s.titel)}</b></button></li>`).join('')}</ol>
    <div class="st-mail" id="st-mail"></div>
    <h3 style="color:#fff;margin:34px 0 14px">Mijn spelregels</h3><div class="st-chips">${C.regels.map(r => `<span>${esc(r)}</span>`).join('')}</div></div>`;

  /* 3 nieuwsbrief */
  const N = S.nieuwsbrief, tot = N.brieven.reduce((x, y) => x + (+y[3] || 0), 0);
  h += `<div id="st-nieuwsbrief" class="st-chap">${kop('nieuwsbrief')}<div class="two" style="align-items:start;margin-top:8px"><div>${N.tekst.map(t => `<p>${esc(t)}</p>`).join('')}
    <div class="st-num st-num3"><div><b>${N.brieven.length}</b><span>nieuwsbrieven</span></div><div><b>${tot}</b><span>contacten, gefilterd</span></div><div><b>0</b><span>dubbels</span></div></div>
    <div class="tabs st-nbtabs" role="tablist" style="margin-top:26px">${N.brieven.map((n, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${esc(n[1])}</button>`).join('')}</div>
    <div class="st-nbinfo" id="st-nbinfo"></div></div>
    <figure class="st-nbshot" id="st-nbshot"></figure></div>
    <h3 style="margin:48px 0 18px">Hoe ik een nieuwsbrief opstelde</h3>
    <ol class="st-proc">${N.werkwijze.map((w, i) => `<li><b>${i + 1}</b><h4>${esc(w[0])}</h4><p>${esc(w[1])}</p></li>`).join('')}</ol>
    <p class="st-schoolnote"><span class="st-school">Geleerd in Idea &amp; Innovation Management</span> ${esc(N.school)}</p>
    <p style="font-size:13.5px;color:var(--soft)">Om privacyredenen staan er geen contactgegevens op deze pagina. De voorbeelden gebruiken een fictieve aanhef.</p></div>`;

  /* 4 posts */
  const groepen = ['Alle', ...new Set(S.posts.map(p => p[2]))];
  h += `<div id="st-posts" class="st-chap"><div class="head"><div>${kop('posts')}<p style="margin-top:10px;max-width:640px">Voor elke persona ontwierp ik reeksen LinkedIn-posts in de huisstijl van Normec Praxis. Dit is de selectie die gekozen werd.</p></div><div class="tabs st-filter">${groepen.map((g, i) => `<button class="${i ? '' : 'on'}" data-f="${esc(g)}">${esc(g)}</button>`).join('')}</div></div>
    <div class="st-posts">${S.posts.map(p => `<figure data-grp="${esc(p[2])}" data-lb="${p[0]}" data-cap="${esc(p[1])}"><img loading="lazy" src="${img(p[0], 900)}" alt="${esc(p[1])}"><figcaption><i>${esc(p[2])}</i>${esc(p[1])}</figcaption></figure>`).join('')}</div></div>`;

  /* 5 demo */
  h += `<div id="st-demo" class="st-chap two"><div>${kop('demo')}<p>${esc(S.demo.intro)}</p></div>
    <ol class="st-steps">${S.demo.stappen.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol></div>`;

  /* 6 tiktok */
  const T = S.tiktok, vid = tt(T.link);
  const speler = T.video ? `<video src="${T.video}" ${T.poster ? `poster="${T.poster}"` : ''} controls playsinline preload="none"></video>`
    : vid ? `<iframe src="https://www.tiktok.com/embed/v2/${vid}" title="TikTok-video" loading="lazy" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`
    : `<div class="st-ttph"><b>▶</b><span>Een dag op stage</span><em>Video komt binnenkort</em></div>`;
  h += `<div id="st-tiktok" class="st-chap st-ttwrap"><div class="st-phone">${speler}</div><div>${kop('tiktok')}<p>${esc(T.tekst)}</p><span class="st-school">Schoolopdracht</span></div></div>`;

  /* unieke ervaring, motivatie en reflectie */
  if (S.ervaring && S.ervaring.titel) h += `<div class="st-chap st-exp"><span class="eyebrow" style="color:var(--lime)">Een unieke ervaring</span><h2>${esc(S.ervaring.titel)}</h2>${S.ervaring.tekst.map(t => `<p>${esc(t)}</p>`).join('')}</div>`;
  h += `<div class="st-chap"><div class="st-mr"><article><span class="eyebrow">Vooraf</span><h2>Mijn motivatie</h2>${S.motivatie.map(t => `<p>${esc(t)}</p>`).join('')}</article>
    <article><span class="eyebrow">Achteraf</span><h2>Terugblik</h2>${S.reflectie.map(t => `<p>${esc(t)}</p>`).join('')}</article></div></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Wat ik leerde</span><h2 style="margin-bottom:28px">Wat ik meeneem uit deze stage</h2>
    <div class="mech">${S.leerde.map((l, i) => `<article><b>${i + 1}</b><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></article>`).join('')}</div></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Meer weten</span><h2 style="margin-bottom:22px">Het bedrijf${S.mentoren.length ? ' en mijn mentoren' : ''}</h2><div class="st-links">${S.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} <span>↗</span></a>`).join('')}${S.mentoren.map(m => `<a class="mentor" href="${m[2]}" target="_blank" rel="noopener"><i>in</i><b>${esc(m[0])}</b><em>${esc(m[1])}</em></a>`).join('')}</div></div>`;

  /* CTA: rapport achter formulier */
  h += `<div class="st-chap st-cta" id="st-cta"><div><span class="eyebrow" style="color:var(--lime)">Eindstagerapport</span><h2>Wil je het hele verhaal lezen?</h2><p>Download mijn eindstagerapport en presentatie. Laat even weten wie je bent, dan krijg je meteen toegang.</p></div>
    <form id="st-form" novalidate><label>Naam<input name="naam" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label>
    <label>Bedrijf of school<input name="organisatie" autocomplete="organization"></label><label class="chk"><input type="checkbox" name="toestemming" required> Victor mag mij contacteren over dit rapport.</label>
    <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"><button class="btn lime" type="submit">Download het rapport</button><p class="st-msg" id="st-msg" role="status"></p></form></div>`;
  h += `<div class="cta" style="margin-top:64px"><a class="btn" href="#portfolio">← Alle projecten</a><a class="btn lime" href="#contact">Vragen over mijn stage?</a></div></div></div>`;
  el.innerHTML = h;

  const list = el.querySelector('#st-list'), sw = el.querySelector('#st-sw');
  const setP = k => { sw.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k == k)); list.className = 'st-list ' + k; list.innerHTML = S.probleem[k].map(x => `<li>${esc(x)}</li>`).join(''); };
  sw.onclick = e => { const b = e.target.closest('button'); if (b) setP(b.dataset.k); }; setP('zonder');

  let v = 'a', cur = 0; const mail = el.querySelector('#st-mail'), flow = el.querySelector('.st-flow'), vs = el.querySelectorAll('#st-ab button');
  const setM = () => { const s = C.stappen[cur]; flow.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.i == cur)); vs.forEach(b => b.classList.toggle('on', b.dataset.v == v));
    const t = (v == 'b' && s.b) ? s.b : s.a; mail.innerHTML = `<span>${esc(s.dag)} · ${esc(s.kanaal)}${s.b ? ` · versie ${v.toUpperCase()}` : ''}</span><h3>${esc(s.titel)}</h3><p>${esc(t)}</p>`; };
  flow.onclick = e => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; setM(); } };
  vs.forEach(b => b.onclick = () => { v = b.dataset.v; setM(); }); setM();

  const nbI = el.querySelector('#st-nbinfo'), nbS = el.querySelector('#st-nbshot'), setN = i => { const n = N.brieven[i];
    el.querySelectorAll('.st-nbtabs button').forEach(b => b.classList.toggle('on', +b.dataset.i == i));
    nbI.innerHTML = `<span>Onderwerp</span><b>${esc(n[2])}</b><em>${esc(n[3])} contacten</em>`;
    nbS.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${esc(n[1])}</span></div><img src="${n[0]}" alt="Nieuwsbrief voor ${esc(n[1])}" data-lb="${n[0]}" data-cap="Nieuwsbrief: ${esc(n[1])}">`; };
  el.querySelector('.st-nbtabs').onclick = e => { const b = e.target.closest('button'); if (b) setN(+b.dataset.i); }; setN(0);

  const form = el.querySelector('#st-form'), msg = el.querySelector('#st-msg');
  form.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(form));
    if (!d.naam || !/^\S+@\S+\.\S+$/.test(d.email || '') || !d.toestemming) { msg.textContent = 'Vul je naam en een geldig e-mailadres in, en vink het vakje aan.'; return; }
    const btn = form.querySelector('button'); btn.disabled = true; msg.textContent = 'Even geduld…';
    try { await fetch('https://formsubmit.co/ajax/' + S.formulierMail, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ naam: d.naam, email: d.email, organisatie: d.organisatie || '', _subject: 'Interesse in je eindstagerapport', _template: 'table', _honey: d._honey || '' }) }); } catch (_) {}
    form.innerHTML = S.rapport ? `<h3>Bedankt, ${esc(d.naam)}!</h3><p>Je download staat klaar.</p><a class="btn lime" href="${S.rapport}" download>Download het rapport</a>`
      : `<h3>Bedankt, ${esc(d.naam)}!</h3><p>Mijn eindstagerapport wordt nog afgewerkt. Je staat op de lijst en krijgt het van mij zodra het klaar is.</p>`; };

  el.querySelector('.st-filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.st-filter button').forEach(x => x.classList.toggle('on', x == b));
    el.querySelectorAll('.st-posts figure').forEach(f => f.hidden = !(b.dataset.f == 'Alle' || f.dataset.grp == b.dataset.f)); };
  el.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = el.querySelector('#' + a.dataset.jump); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); });
};
