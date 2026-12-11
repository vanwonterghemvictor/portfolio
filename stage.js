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
      "Naast koude leads zijn er de bestaande klanten van Normec Praxis: bedrijven die hun mensen al bij ons laten opleiden. Voor hen werkte ik nieuwsbrieven uit.",
      "Hun voordeel: de attesten die hun medewerkers bij Normec Praxis behaalden, staan al automatisch in CertProof. De nieuwsbrief laat hen dat ontdekken en nodigt hen uit om ook de attesten van andere opleiders toe te voegen."
    ],
    beeld: ""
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
    video: "",
    link: ""
  },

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
  const N = S.nieuwsbrief;
  h += `<div id="st-nieuwsbrief" class="st-chap two"><div>${kop('nieuwsbrief')}${N.tekst.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    ${N.beeld ? `<figure data-lb="${N.beeld}" data-cap="Nieuwsbrief" style="margin:0;cursor:zoom-in"><img loading="lazy" src="${img(N.beeld, 1000)}" alt="Nieuwsbrief" style="border-radius:20px"></figure>`
      : `<div class="st-mailmock"><div class="bar"><i></i><i></i><i></i></div><span>Van: Normec Praxis</span><b>Uw Normec-attesten staan al klaar in CertProof</b><p>De attesten die uw medewerkers bij ons behaalden, staan automatisch in uw overzicht. Voeg ook die van andere opleiders toe, kosteloos tot 31 december.</p><em>Bekijk uw overzicht →</em></div>`}</div>`;

  /* 4 posts */
  const groepen = ['Alle', ...new Set(S.posts.map(p => p[2]))];
  h += `<div id="st-posts" class="st-chap"><div class="head"><div>${kop('posts')}<p style="margin-top:10px;max-width:640px">Voor elke persona ontwierp ik reeksen LinkedIn-posts in de huisstijl van Normec Praxis. Dit is de selectie die gekozen werd.</p></div><div class="tabs st-filter">${groepen.map((g, i) => `<button class="${i ? '' : 'on'}" data-f="${esc(g)}">${esc(g)}</button>`).join('')}</div></div>
    <div class="st-posts">${S.posts.map(p => `<figure data-grp="${esc(p[2])}" data-lb="${p[0]}" data-cap="${esc(p[1])}"><img loading="lazy" src="${img(p[0], 900)}" alt="${esc(p[1])}"><figcaption><i>${esc(p[2])}</i>${esc(p[1])}</figcaption></figure>`).join('')}</div></div>`;

  /* 5 demo */
  h += `<div id="st-demo" class="st-chap two"><div>${kop('demo')}<p>${esc(S.demo.intro)}</p></div>
    <ol class="st-steps">${S.demo.stappen.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol></div>`;

  /* 6 tiktok */
  const T = S.tiktok, vid = tt(T.link);
  const speler = T.video ? `<video src="${T.video}" controls playsinline preload="metadata"></video>`
    : vid ? `<iframe src="https://www.tiktok.com/embed/v2/${vid}" title="TikTok-video" loading="lazy" allow="encrypted-media; fullscreen" allowfullscreen></iframe>`
    : `<div class="st-ttph"><b>▶</b><span>Een dag op stage</span><em>Video komt binnenkort</em></div>`;
  h += `<div id="st-tiktok" class="st-chap st-ttwrap"><div class="st-phone">${speler}</div><div>${kop('tiktok')}<p>${esc(T.tekst)}</p><span class="st-school">Schoolopdracht</span></div></div>`;

  h += `<div class="st-chap"><span class="eyebrow">Wat ik leerde</span><h2 style="margin-bottom:28px">Wat ik meeneem uit deze stage</h2>
    <div class="mech">${S.leerde.map((l, i) => `<article><b>${i + 1}</b><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></article>`).join('')}</div></div>`;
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

  el.querySelector('.st-filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.st-filter button').forEach(x => x.classList.toggle('on', x == b));
    el.querySelectorAll('.st-posts figure').forEach(f => f.hidden = !(b.dataset.f == 'Alle' || f.dataset.grp == b.dataset.f)); };
  el.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = el.querySelector('#' + a.dataset.jump); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); });
};
