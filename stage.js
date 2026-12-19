/* =====================================================================
   STAGE BIJ NORMEC PRAXIS = MIJN EINDSTAGERAPPORT
   "Jouw stage in beeld: activiteit, impact en groei"
   Alle inhoud staat in window.STAGE hieronder. Tekst aanpassen = hier aanpassen.
   - **woord** in een tekst wordt vet.
   - Foto's: een pad in deze site (bv. "img/stage/foto.jpg") of een bestandsnaam uit Wix Media.
   - Bronnen: mijn wekelijkse stagelogboeken (week 1 tot 6, 13/11 tot 18/12/2026).
   ===================================================================== */
window.STAGE = {
  logo: "https://normecgroup.com/dist/images/logos/logo-primary.svg",
  hero: "img/stage/victor-bureau.jpg",
  titel: "Mijn stage in beeld",
  ondertitel: "Eindstagerapport · activiteit, impact en groei",
  kort: "Zes weken bij Normec Praxis in Izegem, rond het nieuwe certificatenportaal CertProof: een lemlist-campagne, nieuwsbrieven, LinkedIn-posts, demo's bij bedrijven en twee AI-skills voor het team.",
  auteur: "Victor Van Wonterghem · Idea & Innovation Management, Howest",
  datum: "December 2026",

  feiten: [
    ["Stageplaats", "Normec Praxis, Izegem"],
    ["Periode", "13/11 tot 18/12/2026"],
    ["Gewerkt", "205,5 uur op 26 dagen"],
    ["Stagebegeleider", "Niek Marijsse"],
    ["Stagecoach Howest", "Ann Deraedt"]
  ],

  /* Samenvatting: de stage in 30 seconden */
  kern: [
    ["6", "demo's van CertProof zelf gegeven, waarvan 3 volledig alleen"],
    ["2", "klanten kopen het portaal aan na mijn demo"],
    ["7", "demo-afspraken uit mijn eerste twee nieuwsbrieven"],
    ["±600", "inschrijvingen gecontroleerd, nu met een AI-skill"],
    ["2", "AI-skills gebouwd en overgedragen aan het team"]
  ],

  bedrijf: [
    "Normec Praxis hoort bij de internationale Normec-groep en geeft praktijkgerichte veiligheidsopleidingen: heftruck, hoogwerker, VCA, EHBO en veel meer, op eigen locaties en bij bedrijven zelf. Ik liep stage op het kantoor in Izegem, bij het team van sales, marketing en planning.",
    "Tijdens mijn stage lanceerde het bedrijf **CertProof**, een digitaal portaal waarin bedrijven alle attesten van hun medewerkers op één plek opvolgen. Dat nieuwe product werd de rode draad van mijn stage."
  ],
  probleem: {
    titel: "Het probleem dat CertProof oplost",
    vraag: "Stel dat een inspecteur morgen het attest van een van je heftruckchauffeurs wil zien. Heb je het binnen de minuut?",
    zonder: ["Attesten zitten bij verschillende opleiders", "Medische attesten staan ergens anders", "Eén collega houdt een Excel-lijst bij", "Een verlopen certificaat valt pas op als iemand ernaar vraagt"],
    met: ["Alle attesten op één plek, ook van andere opleiders", "Een mail voordat een attest vervalt", "De medewerker toont zijn attest op zijn smartphone", "Bij een audit exporteer je alles naar Excel of zip"]
  },
  team: [
    ["Niek Marijsse", "Stagebegeleider, mijn vast aanspreekpunt en de persoon die mijn werk goedkeurde"],
    ["Jan", "Mijn mentor in de eerste weken, tot hij het bedrijf verliet op 26/11"],
    ["Phaedra", "Collega met wie ik demo's opvolgde, HKS belde en een offerte maakte"],
    ["IT", "Jorne, voor de mailbox, de warmup en technische vragen bij demo's"],
    ["Marketing", "Brit en Jill, die mijn nieuwsbrieven en posts nalazen en verstuurden"],
    ["Jolien en Isabel", "Collega's voor wie ik inschrijvingen in MyPraxis controleerde. Jolien is beheerder van het Claude-account"]
  ],

  /* ---------- A. ACTIVITEIT ---------- */
  rol: "Mijn takenpakket ging over nieuwsbrieven, social media, een draaidag en prospectie. Vanaf week 2 werkte ik vooral aan het verkoopproject CertProof, in overleg met Niek en Jan. In week 4 tot 6 kwam daar automatiseren met AI bij.",
  wiedeedwat: [
    ["Lemlist-campagne", "Persona's uitgewerkt, alle mails in een A- en B-versie geschreven, contactlijsten opgekuist, een automatische belstap via Aircall toegevoegd.", "Jorne regelde het eigen maildomein en de warmup. Niek gaf feedback en keurde goed. De lancering gebeurt na mijn stage."],
    ["Nieuwsbrieven", "Nieuwsbrieven en een Q&A-mail geschreven, contactlijsten per doelgroep gemaakt, testmails nagekeken, een stappenplan voor verzending.", "Marketing (Brit en Jill) controleerde en verstuurde via Copernica. Jorne voegt demovideo's toe."],
    ["LinkedIn-posts", "Posts ontworpen in Canva, teksten geschreven, als beheerder ingepland op de pagina van Normec Praxis.", "Marketing deed de laatste aanpassingen voor de eerste post."],
    ["Demo's", "Een demo-gids gemaakt, 6 demo's gegeven, bedrijven in het portaal gezet, beheerders aangemaakt en verslagen geschreven.", "Collega's van sales en IT beantwoordden technische vragen in opvolgmeetings."],
    ["AI-skills", "Het idee, het bouwen, testen en verbeteren, de handleidingen en het organisatieaccount voor het team.", "Niek gaf toestemming. Jolien is beheerder en legt het verder uit aan de collega's."]
  ],

  /* Kanban uit mijn logboek: [te doen, bezig, geblokkeerd, klaar] per week */
  kanban: [[15, 0, 0, 2], [8, 4, 0, 6], [4, 9, 1, 5], [2, 12, 0, 5], [2, 7, 0, 12], [1, 1, 0, 20]],

  /* Uren per week (uit de dagregistratie), per soort werk */
  urenReeks: [
    ["CertProof-verkoop", "#e0fd2c"],
    ["Nieuwsbrieven", "#3aa1b0"],
    ["AI-automatisatie", "#f2a65a"],
    ["Ondersteunende taken", "#a2d2d7"],
    ["Opstart en afronding", "#8a7fd6"]
  ],
  urenWeek: [
    [0, 0, 0, 0, 8],
    [34, 0, 0, 3, 3],
    [26.5, 4.5, 0, 8, 1],
    [10, 7, 16, 7, 0],
    [22, 14, 0, 1, 3],
    [4.5, 8.5, 17.5, 0, 7]
  ],
  /* Nacalculatie: [hoofdtaak, gepland in takenpakket, echt gepresteerd] */
  plan: [
    ["Verkoopproject CertProof (nieuw)", 0, 96],
    ["AI-automatisatie (nieuw)", 0, 33.5],
    ["Nieuwsbrief", 44, 34],
    ["Ondersteunende taken", 16, 18],
    ["Opstart", 8, 12],
    ["Afronding en overdracht", 8, 10],
    ["Prospectie door bellen", 64, 1],
    ["Social media-overleg", 28, 0],
    ["Draaidag (filmdag bij een klant)", 24, 1]
  ],

  weken: [
    { w: 1, d: "13/11", s: "Aandacht nodig", t: "Een late start en een boek",
      deed: ["Eerste dag op vrijdag 13/11, kennismaking met het team en Niek.", "Uitleg over het nieuwe certificatenportaal CertProof.", "Het boek Slim Prospecteren volledig gelezen (6 uur)."],
      anders: "Door een storing bij Microsoft was starten op maandag makkelijker. Ik was er al en bleef. Zo werd mijn eerste dag een dag van inlezen in plaats van nieuwsbrieven." },
    { w: 2, d: "20/11", s: "Aandacht nodig", t: "Alles draait om CertProof",
      deed: ["Lemlist-campagne opgesteld voor drie persona's met A/B-versies per mail.", "Zes LinkedIn-posts in Canva, als beheerder ingepland.", "Infosessies en demo's van collega's meegevolgd.", "Feedbackmeeting met Frank Billen van School of Sales over onze campagne."],
      anders: "Mijn takenpakket veranderde bijna volledig: 33 van de 40 uur gingen naar CertProof. Nieuwsbrief, open trainingen en social media-overleg vielen weg." },
    { w: 3, d: "27/11", s: "Aandacht nodig", t: "Herschrijven en zelf demo's geven",
      deed: ["Mails van de campagne herschreven volgens probleem en oplossing, met een duidelijke oproep.", "Webinar-inschrijvers gebeld met eigen belscripts, demo's ingepland.", "Een demo-gids gemaakt en mijn eerste eigen demo gegeven.", "Met AI een Excel met alle opleidingsmogelijkheden in 2027 voor een klant."],
      anders: "Mijn mentor Jan vertrok op 26/11. De nieuwsbrief kwam terug, nu voor CertProof. De mailcampagne kon nog niet starten: de mailbox moest eerst opwarmen." },
    { w: 4, d: "04/12", s: "Aandacht nodig", t: "Van handwerk naar automatisatie",
      deed: ["De betaalstatus van ongeveer 600 inschrijvingen gecontroleerd.", "Een automatisatie met AI gebouwd die die controle overneemt, met een promptbestand voor collega's.", "Eerste offerte in Teamleader Focus en een eigen demo.", "Spamprobleem van de campagne opgelost met een eigen domein."],
      anders: "Een nieuwe taak, niet gepland: de betaalstatus. Dat was zoveel handwerk dat ik het idee kreeg om het te automatiseren. De draaidag ging niet door: de klant wou geen filmploeg." },
    { w: 5, d: "11/12", s: "Aandacht nodig", t: "Demo's die klanten opleveren",
      deed: ["Drie demo's, waarvan twee volledig alleen. Beide klanten kopen het portaal aan.", "Twee extra nieuwsbrieven voor nieuwe doelgroepen, omdat de eerste twee 7 demo-afspraken opleverden.", "Een Q&A-mail voor alle inschrijvers van de webinar.", "Start van de overdracht met een mappenstructuur."],
      anders: "Er kwamen opnieuw nieuwe taken bij. Zelf demo's geven liep goed: ik voelde me zeker genoeg om ze alleen te doen." },
    { w: 6, d: "18/12", s: "Op schema", t: "Afronden en overdragen",
      deed: ["Een Claude-organisatieaccount opgezet voor het team, met Jolien als beheerder.", "Twee AI-skills overgedragen met demonstratie en handleidingen.", "Lemlist-campagne, nieuwsbrieven, posts en het demo-overzicht overgedragen.", "Een demo aan een groot logistiek bedrijf.", "Afsluiting met het team: Niek was tevreden."],
      anders: "Het bedrijf besliste dat elke klant vanaf 1 januari drie maanden CertProof gratis krijgt. Ik maakte daarom nog een algemene nieuwsbrief. Een stroomonderbreking kostte me een voormiddag, dus werkte ik langer op donderdag en vrijdag." }
  ],

  /* Werkvoorbeelden */
  boek: {
    foto: "img/stage/slim-prospecteren.jpg",
    titel: "Slim Prospecteren",
    auteur: "Jorik Van den Bosch",
    tekst: [
      "Mijn stage begon niet achter een computer, maar met een boek. Op mijn eerste dag las ik Slim Prospecteren van Jorik Van den Bosch volledig uit: een no-nonsense gids om structureel nieuwe B2B-klanten te vinden.",
      "Het stond niet in mijn takenpakket, maar het werd de basis voor de CertProof-campagne: de aanpak per persona en de mails komen uit dit boek."
    ],
    lessen: []
  },

  campagne: {
    intro: "Met de aanpak uit het boek stelde ik in lemlist een campagne op om bedrijven te benaderen die CertProof nog niet kennen, met een eigen aanpak per persona. De campagne is volledig opgesteld en overgedragen, maar werd tijdens mijn stage nog niet gelanceerd: de mailbox moest eerst opwarmen. Collega's lanceren ze na de kerstvakantie.",
    cijfers: [["3", "persona's"], ["A/B", "versies per mail"], ["1", "automatische belstap via Aircall"], ["25,5 u", "werk aan de campagne"]],
    personas: [
      ["Preventieadviseur", "Uitgewerkt op 16 en 17/11"],
      ["HR", "Uitgewerkt op 16 tot 19/11"],
      ["Bedrijfsleider", "Uitgewerkt op 19/11"]
    ],
    stappen: [
      { dag: "Mail 1", kanaal: "E-mail", titel: "Probleem en oplossing", a: "Herschreven volgens probleem en oplossing, met een duidelijke oproep: via Lemcal een Teams-gesprek van 15 minuten boeken.", b: "Dezelfde opbouw, met als oproep: de website bezoeken." },
      { dag: "Mail 2", kanaal: "E-mail", titel: "Per sector", a: "Per sector in twee versies. Deze versie bevat use cases van klanten, zodra die goedgekeurd zijn.", b: "De algemene versie, zolang de use cases niet goedgekeurd zijn." },
      { dag: "Belstap", kanaal: "Telefoon", titel: "Aircall", a: "Aircall gekoppeld aan lemlist: een automatische belstap via het callcenter in de campagne.", b: "" }
    ],
    verloop: [
      ["16 tot 19/11", "Opgesteld", "Drie persona's in lemlist, met een A- en B-versie per mail. Contacten geïmporteerd op basis van zoekwoorden."],
      ["20/11", "Gesprek met School of Sales", "Frank Billen gaf feedback op onze campagne: verbeterpunten in de mails en in de doelgroep. Die verwerkte ik meteen."],
      ["24/11", "Mails herschreven", "Na feedback van Niek herschreef ik de mails volgens probleem en oplossing, met een duidelijke oproep."],
      ["25/11", "Belstap toegevoegd", "Aircall gekoppeld aan lemlist."],
      ["1 tot 4/12", "Mails kwamen in de spam", "Met Jorne overgestapt naar een eigen betalend domein en de foutmeldingen opgelost."],
      ["8/12", "Mailbox opwarmen", "Warmup-score 67/100: de campagne kan pas na de kerstvakantie starten."],
      ["18/12", "Overgedragen", "Afgewerkt en overgedragen aan Niek en Jorne, voor lancering na de kerstvakantie."]
    ]
  },

  nieuwsbrief: {
    tekst: [
      "Naast koude leads zijn er de contacten die Normec Praxis al kent: klanten en mensen die zich inschreven voor het CertProof-webinar. Voor hen schreef ik nieuwsbrieven, elk in de taal van één doelgroep, met telkens dezelfde knop: plan een demo van 15 minuten.",
      "De eerste twee, voor HR en preventieadviseurs, leverden **7 demo-afspraken** op. Omdat de lemlist-campagne pas na de kerstvakantie kan starten, maakte ik ook nieuwsbrieven voor nieuwe doelgroepen: zaakvoerders, en ploegchefs en werfleiders."
    ],
    reeks: [
      ["HR en preventieadviseurs", "Verstuurd", "7 demo-afspraken"],
      ["Zaakvoerders", "Klaar voor januari", ""],
      ["Ploegchefs en werfleiders", "Klaar voor januari", ""],
      ["Algemeen: 3 maanden gratis", "Klaar voor januari", "Na de beslissing van 17/12"],
      ["Q&A van het webinar", "Klaar voor januari", "Meest gestelde vragen"]
    ],
    brieven: [
      ["img/stage/nb-Bedrijfsleiders.jpg", "Zaakvoerders", "Is uw team in orde met zijn attesten? Probeer CertProof 3 maanden gratis", "451"],
      ["img/stage/nb-Ploegchefs_werfleiders.jpg", "Ploegchefs en werfleiders", "Wie mag wat op de werkvloer? Probeer CertProof 3 maanden gratis", "131"],
      ["img/stage/nb-Webinar.jpg", "Webinardeelnemers", "Hoe ziet CertProof eruit voor uw bedrijf?", "42"]
    ],
    werkwijze: [
      ["Lijsten verzamelen", "Contacten uit het klantenbestand en de webinarinschrijvingen samenbrengen in Excel."],
      ["Filteren en opkuisen", "Filteren op functie, branche en bron. Dubbels, uitgeschreven en foute adressen eruit."],
      ["Klaarzetten als CSV", "Per doelgroep een importbestand voor Copernica, met voornaam voor een persoonlijke aanhef."],
      ["Feedback verwerken", "Marketing in Nederland vroeg om alle knoppen en iconen naar de demo-afspraak te laten leiden."],
      ["Testen en versturen", "Eerst een testmail om aanhef en demoknop na te kijken, daarna versturen."]
    ],
    school: "Contactlijsten filteren en segmenteren in Excel en CSV leerde ik in Idea & Innovation Management. Hier paste ik het toe op echte lijsten, voor een echte campagne."
  },

  posts: [
    ["3e3147_381866e92c424f089df4b0cb66b92249~mv2.png", "Nog 3 lijsten? Of 1 overzicht.", "Preventieadviseur"],
    ["3e3147_6089483e1fad40bcb0f5638e45d76a15~mv2.png", "Mag Koen morgen de hoogwerker op?", "Preventieadviseur"],
    ["3e3147_d04b0377413143139aa565c7f3a55037~mv2.png", "Minder najagen. Meer preventie.", "Preventieadviseur"],
    ["3e3147_dde3cf675e554d4fb63f378da8a8ec44~mv2.png", "Jouw to-do lijst, maar korter.", "HR"],
    ["3e3147_c76a99d610124206b374558ac6c91d50~mv2.png", "Minder vragen aan HR.", "HR"],
    ["3e3147_91df1a39c08047798da768c470f2031c~mv2.png", "Jouw eigen team, al klaar in de demo.", "HR"]
  ],
  postsTekst: "Eerst maakte ik zes algemene posts over de functies van CertProof, daarna reeksen per persona in de huisstijl van Normec Praxis. Op LinkedIn bleek de beeldkwaliteit tegen te vallen, dus herwerkte ik alles. Ik werd beheerder van de bedrijfspagina en plande de posts zelf in, met een stappenplan voor mijn collega's. Bij de overdracht kreeg marketing een gedeelde Canva-map met alle posts en teksten voor de campagne van 2027.",

  demo: {
    intro: "Een demo is waar alles samenkomt. Eerst keek ik mee bij collega's. Daarna schreef ik een demo-gids met aanpak, script, prijzen en veelgestelde vragen. Op 26/11 gaf ik mijn eerste eigen demo, aan een zusterbedrijf in Nederland. Op 10/12 gaf ik twee demo's volledig zelfstandig, inclusief de opvolging.",
    ladder: [
      ["16/11", "Meekijken", "Infosessies en verkoopgesprekken van collega's beluisterd."],
      ["25/11", "Demo-gids", "Aanpak, demoscript, prijzen en vragen op papier."],
      ["26/11", "Eerste eigen demo", "14 minuten, aan een zusterbedrijf in Nederland."],
      ["3/12", "Demo met een collega", "Twee demo's, waarvan ik er één zelf gaf."],
      ["10/12", "Volledig zelfstandig", "Twee demo's van een halfuur, met opvolging en verslag. Beide klanten kopen het portaal aan."],
      ["14/12", "Een groot logistiek bedrijf", "Concrete vragen, ze zien de meerwaarde en wachten op budget."]
    ],
    stappen: [["Afspraak", "Via de nieuwsbrief, Lemcal of na een telefoontje naar webinar-inschrijvers."], ["Demo", "Online in Teams, ongeveer 15 minuten tot een halfuur."], ["Opvolging", "Bedrijf toevoegen aan het portaal, beheerders aanmaken, terugkoppeling inplannen, verslag schrijven."]]
  },

  ai: {
    intro: "Op 30/11 vroeg Jolien me om de betaalstatus van inschrijvingen in MyPraxis, het interne portaal, te controleren aan de hand van de facturen in Teamleader Focus. Het ging om ongeveer 600 inschrijvingen. Dat bleek veel handwerk, en daardoor kreeg ik het idee om het te automatiseren.",
    voor: ["Twee systemen naast elkaar open", "Elke inschrijving apart opzoeken in Teamleader", "Status met de hand aanpassen in MyPraxis", "Ongeveer 6 uur voor 600 inschrijvingen", "Eén vergissing en iemand staat op betaald zonder te betalen"],
    na: ["Twee exports opladen en de skill starten", "Claude in Chrome werkt de drie lijsten na elkaar af", "Alleen aanpassen als het 100% zeker is", "Twijfelgevallen komen met de reden in een Excel", "Een handleiding, zodat elke collega het kan"],
    skills: [
      { naam: "/mypraxis-betaalstatus", titel: "Betaalstatus controleren", tekst: "Zet de betaalstatus van inschrijvingen juist aan de hand van de facturen in Teamleader. Werkt drie lijsten af: niet gekend, niet betaald en een extra controle van betaald.", regels: ["Wijzigt alleen bij 100% zekerheid", "In de lijst Betaald wordt nooit iets gewijzigd, alleen gemeld", "Na elke lijst een Excel"] },
      { naam: "/mypraxis-resultaten-open-aanbod", titel: "Aanwezigheid en resultaat", tekst: "Neemt over wat de trainer in de training invulde (aanwezig, geslaagd) naar de individuele inschrijvingen in het open aanbod, en controleert wat al ingevuld is.", regels: ["Raakt nooit verplaatste, on hold of geannuleerde inschrijvingen aan", "Overschrijft nooit een status die al ingevuld is", "Kan ook alleen een voorstel maken"] }
    ],
    stappen: [
      ["1/12", "Idee en toestemming", "Ik vroeg toestemming om de controle te automatiseren en deed een eerste test."],
      ["2/12", "Bouwen", "Een automatisatie die via MyPraxis en Teamleader zelf de status controleert, met een promptbestand voor collega's."],
      ["3/12", "Afwegen", "Met Jorne besproken of een koppeling via de API beter was. Conclusie: duurder en trager dan automatiseren met AI."],
      ["15/12", "Klaar voor overdracht", "Handleiding, werkwijze en een document over de accounts."],
      ["16 en 17/12", "Een account voor het team", "Een Claude-organisatieaccount met Jolien als beheerder en 4 medewerkers, met context over Normec Praxis."],
      ["18/12", "Overgedragen", "Beide skills stap voor stap gedemonstreerd en geïnstalleerd. Jolien legt het verder uit aan de collega's."]
    ]
  },

  extra: [
    ["Opleidingsaanbod 2027 voor een klant", "Een Excel met alle opleidingsmogelijkheden in 2027 op de eigen locaties, in het Nederlands, Frans en Engels. Alleen voor heftruck al 116 mogelijkheden. Met AI las ik de webshop uit. Het nam meer dan een halve dag in, zonder AI veel langer."],
    ["Jaarplanning voor een retailklant", "Trainingen per locatie verdeeld over periodes en trainers, met AI."],
    ["Een prijsvraag van een klant", "Een klant vond concurrenten goedkoper. Ik legde het verschil uit: kwaliteit en één partner voor opleidingen en portaal. De collega stuurde het door om een vervolgmeeting te plannen."],
    ["Een offerte in Teamleader", "Een offerte met meerdere opleidingen opgemaakt, samen nagekeken en verstuurd."]
  ],

  overdracht: [
    ["Lemlist-campagne", "Niek en Jorne"],
    ["Nieuwsbrieven en Q&A", "Jill, Brit, Niek en Jorne"],
    ["LinkedIn-posts en Canva-map", "Marketing"],
    ["Plan voor 2027 en overzicht van de demo's", "Marketing"],
    ["Twee AI-skills met handleidingen", "Jolien en het team"]
  ],

  tiktok: {
    tekst: "Voor school maakte ik een korte TikTok-video over hoe een dag op mijn stage eruitziet: van de eerste koffie tot de laatste demo.",
    video: "img/stage/stagedag.mp4",
    poster: "img/stage/stagedag-poster.jpg",
    link: ""
  },

  ervaring: {
    titel: "Mijn takenpakket gooide om in week 2",
    tekst: [
      "Ik startte met een takenpakket van 192 uur: wekelijkse nieuwsbrieven over open trainingen, social media via Canva, een draaidag bij een klant en bedrijven in de logistiek opbellen. In week 2 gaven Niek en Jan mij taken rond CertProof, omdat het nieuwe portaal de prioriteit van het bedrijf werd. Die week ging 33 van de 40 uur naar CertProof.",
      "Daarna bleef het schuiven. Mijn mentor Jan vertrok op 26/11. De draaidag viel weg: de klant in Lichtervelde wou geen filmploeg op de EHBO-training, en de andere draaidagen waren voor mij niet haalbaar. Er kwamen taken bij die niet gepland waren, zoals de betaalstatus, die leidde tot twee AI-skills voor het team.",
      "Uit mijn logboek van week 6: “Mijn startinschatting klopte slecht, omdat CertProof en AI-automatisatie pas tijdens de stage mijn hoofdtaken werden.”"
    ],
    cijfer: "70%",
    cijferTekst: "van mijn uren ging naar taken die niet in mijn oorspronkelijke takenpakket stonden"
  },

  /* ---------- B. IMPACT ---------- */
  impact: [
    { t: "Demo's die klanten opleveren", r: "In totaal gaf ik 6 demo's zelf, waarvan drie volledig zelfstandig met opvolging en verslag. **Twee klanten kopen het portaal aan.** Een groot logistiek bedrijf ziet de meerwaarde, maar wacht op een nieuwe aanwerving en budget.", b: "Bedrijven toegevoegd aan het portaal, beheerders aangemaakt, verslag geschreven (10/12)", s: "Gerealiseerd" },
    { t: "Nieuwsbrieven die afspraken opleveren", r: "De nieuwsbrieven voor HR en preventieadviseurs leverden **7 demo-afspraken** op. Daarom startte ik nieuwsbrieven voor nieuwe persona's: ploegchefs en werfleiders, en zaakvoerders.", b: "Eerste demo-afspraken via de nieuwsbrief opgevolgd (3/12)", s: "Gerealiseerd" },
    { t: "Een controle met AI", r: "Ik controleerde de betaalstatus van **ongeveer 600 inschrijvingen** in MyPraxis aan de hand van Teamleader. Daarna bouwde ik een automatisatie die dit overneemt, met een handleiding zodat collega's het ook kunnen.", b: "Geïnstalleerd bij collega's (3/12), overgedragen met handleiding (15 tot 18/12)", s: "Gerealiseerd" },
    { t: "Een Claude-account voor het team", r: "Een organisatieaccount met Jolien als beheerder en **4 medewerkers**, met context over Normec Praxis. Twee skills overgezet, gedemonstreerd en gedocumenteerd.", b: "Tweede skill geïnstalleerd op de computer van Jolien (18/12)", s: "Gerealiseerd" },
    { t: "Een campagne klaar voor lancering", r: "Een lemlist-campagne voor drie persona's, met een eigen maildomein tegen spam en een automatische belstap. Ze is nog niet gelanceerd.", b: "Overgedragen aan Niek en Jorne (18/12)", s: "Verwacht effect" },
    { t: "Alles klaar voor 2027", r: "LinkedIn-posts, nieuwsbrieven, een plan voor 2027 en een overzicht van de demo's, gebundeld in een mappenstructuur met stappenplannen.", b: "Canva-map gedeeld en overgedragen aan marketing (17 en 18/12)", s: "Verwacht effect" }
  ],
  drie: {
    gerealiseerd: ["6 demo's zelf gegeven", "2 klanten kopen CertProof aan", "7 demo-afspraken uit de nieuwsbrieven voor HR en preventie", "Betaalstatus van ongeveer 600 inschrijvingen gecontroleerd", "2 skills overgedragen aan het team", "1 offerte in Teamleader", "LinkedIn-posts online en ingepland"],
    verwacht: ["De lemlist-campagne wordt na de kerstvakantie gelanceerd door collega's", "De nieuwsbrieven staan klaar voor na de kerstvakantie; marketing beslist welke nieuwsbrieven per persona nog vertrekken", "Vanaf 1 januari krijgt elke klant drie maanden CertProof; de algemene nieuwsbrief legt uit hoe ze inloggen", "Jolien legt de skills verder uit aan de collega's"],
    aanbevolen: ["De demo voor het importeren van externe certificaten vanuit een eigen Excel afwerken (70% klaar)", "Mail 2 met use cases versturen zodra die goedgekeurd zijn", "De demovideo's en de contactlijst van Jorne toevoegen aan de nieuwsbrieven"]
  },
  waarde: "CertProof was nieuw en werd tijdens mijn stage de prioriteit van het bedrijf. Ik werkte mee aan elk deel van de verkoop: een campagne, nieuwsbrieven, posts en demo's. Met de automatisatie en het Claude-account kan het team ook na mijn stage verder.",

  /* ---------- C. GROEI ---------- */
  motivatie: [],
  reflectie: [
    "“Zelf demo's geven loopt nu goed: ik voel me zeker genoeg om ze alleen te doen.” (logboek week 5)",
    "“Ik merk dat AI mij veel tijd bespaart bij planningen.” (logboek week 4)",
    "“Wat ik leerde over plannen: ik schatte telkens te weinig tijd voor het afwerken na feedback (mails, posts, nieuwsbrieven), en in een bedrijf verschuiven prioriteiten snel. Wekelijks bijsturen met een eerlijke schatting werkte beter dan vasthouden aan mijn eerste planning.” (logboek week 6)"
  ],
  groei: [
    ["Kennis", "B2B-prospectie uit Slim Prospecteren, het portaal CertProof, en wat er nodig is om een mailcampagne te lanceren: een eigen domein en een warmup. Tools: lemlist, Lemcal, Aircall, Copernica, Teamleader Focus, MyPraxis en Canva.", "Spamprobleem opgelost met een eigen domein (1 tot 4/12)"],
    ["Vaardigheden", "Mails en nieuwsbrieven per persona schrijven, contactlijsten opkuisen, zelf demo's geven en opvolgen, en controles automatiseren met AI.", "Twee demo's volledig zelfstandig, met verslag (10/12)"],
    ["Samenwerking", "Werken met marketing in België en Nederland, IT, sales en planning, en hun feedback verwerken.", "Feedback van marketing in Nederland op de nieuwsbrieven (27/11)"],
    ["Initiatief", "Zelf het idee om de controle van de betaalstatus met AI te automatiseren, toestemming gevraagd en gekregen. Een extra persona voorgesteld aan Niek.", "Idee en eerste test (1/12)"],
    ["Zelfstandigheid", "Van meekijken bij demo's in week 2 naar demo's die ik volledig zelfstandig gaf en opvolgde in week 5.", "Eerste eigen demo (26/11)"],
    ["Professioneel handelen", "Elke week een logboek met status en bijsturing, toestemming vragen voor ik automatiseer, en een overdracht met stappenplannen en handleidingen.", "Overdracht afgerond (14 tot 18/12)"]
  ],
  starr: [
    { t: "Mails scherper maken voor de lancering",
      S: "In week 2 stelde ik de lemlist-campagne op voor drie persona's, met een A- en B-versie per mail. Ze was nog niet verstuurd.",
      T: "De mails moesten zo sterk mogelijk zijn voor de campagne zou starten.",
      A: "In een gesprek met Frank Billen van School of Sales kregen we verbeterpunten voor de mails en de doelgroep. Ik verwerkte die feedback. Daarna herschreef ik de mails na feedback van Niek volgens probleem en oplossing, met een duidelijke oproep: via Lemcal een Teams-gesprek van 15 minuten boeken (A) of de website bezoeken (B).",
      R: "De campagne is afgewerkt en overgedragen aan Niek en Jorne, met mail 2 per sector in twee versies. Ze wordt na de kerstvakantie gelanceerd.",
      Rf: "De campagne vroeg meer tijd dan gepland (25,5 uur), door meerdere feedbackrondes." },
    { t: "Van handwerk naar een skill",
      S: "Op 30/11 vroeg Jolien mij om de betaalstatus van inschrijvingen in MyPraxis te controleren aan de hand van Teamleader: ongeveer 600 contacten.",
      T: "Elke inschrijving juist zetten. Een fout betekent dat iemand op betaald staat die niet betaald heeft.",
      A: "Ik deed de controle eerst met de hand. Daarna vroeg ik toestemming om het met AI te automatiseren, bouwde een automatisatie met een promptbestand, en besprak met Jorne of een koppeling via de API beter was: die was duurder en trager.",
      R: "De automatisatie is overgedragen met handleiding. Samen met Niek zette ik een Claude-organisatieaccount op voor het team, en ik droeg twee skills over aan Jolien.",
      Rf: "Uit mijn logboek: het moet heel betrouwbaar zijn, want een fout betekent dat iemand op betaald staat die niet betaald heeft." },
    { t: "Nieuwsbrieven terwijl de campagne wacht",
      S: "Begin december kwamen de mails van de campagne in de spam. Na de overstap naar een eigen domein stond de warmup op 67/100 (8/12).",
      T: "De lemlist-campagne kon pas na de kerstvakantie starten.",
      A: "De eerste twee nieuwsbrieven, voor HR en preventie, leverden 7 demo-afspraken op. Daarom startte ik twee nieuwe nieuwsbrieven voor ploegchefs en werfleiders, en zaakvoerders. Toen het bedrijf besliste dat elke klant drie maanden CertProof krijgt, maakte ik ook een algemene nieuwsbrief.",
      R: "Alle nieuwsbrieven zijn overgedragen aan Jill, Brit, Niek en Jorne.",
      Rf: "Ik pakte de nieuwe persona's aan via nieuwsbrieven in plaats van via lemlist (logboek week 5)." }
  ],
  feedback: [
    ["Frank Billen, School of Sales (20/11)", "Verbeterpunten in de mails en in de doelgroep van de campagne.", "Feedback verwerkt in de mails en de doelgroep."],
    ["Niek (24/11)", "De mails moesten meer reactie uitlokken.", "Herschreven volgens probleem en oplossing, met een duidelijke oproep."],
    ["Brit, marketing (24/11)", "Kleine aanpassingen aan de eerste geplande LinkedIn-post.", "Aangepast en online gezet."],
    ["Marketing in Nederland (27/11)", "Feedback op de nieuwsbrieven.", "Contactlijsten bezorgd, afzender afgestemd met Niek, alle knoppen en iconen naar de demo-afspraak."],
    ["Niek, afsluiting (18/12)", "Tevreden over mijn stage.", "Alles afgerond en overgedragen."]
  ],
  fout: {
    titel: "Mijn valkuil: te weinig tijd voor het afwerken",
    tekst: "Ik schatte telkens te weinig tijd voor het afwerken na feedback. De nieuwsbrieven vroegen 34 uur in plaats van 24. De lemlist-campagne (25,5 uur) en de posts (18 uur) waren complexer door meerdere feedbackrondes. De Excel-demo raakte niet af (70%), omdat de overdracht en de skills voorgingen.",
    les: "Wekelijks bijsturen met een eerlijke schatting werkte beter dan vasthouden aan mijn eerste planning. (logboek week 6)"
  },
  sterk: [],
  werkpunt: [],
  meenemen: [],

  /* ---------- afsluiting ---------- */
  links: [
    ["Normec Praxis", "https://normecgroup.com/companies/normec-praxis"],
    ["Normec Praxis op LinkedIn", "https://www.linkedin.com/company/normecpraxis"],
    ["CertProof", "https://www.certproof.be/nl/"],
    ["CertProof voor bedrijven", "https://company.certproof.be/nl"]
  ],
  /* Stagementoren: ["Naam", "Functie", "LinkedIn-link (mag leeg)"] */
  mentoren: [
    ["Niek Marijsse", "Stagebegeleider bij Normec Praxis", ""],
    ["Ann Deraedt", "Stagecoach bij Howest", ""]
  ],

  /* Downloadbare versie van dit rapport (PDF in de site) */
  rapport: "img/stage/eindstagerapport-victor-van-wonterghem.pdf",
  formulierMail: "vanwonterghemvictor@gmail.com"
};

/* ---------- weergave van de stagepagina ---------- */
window.renderRapport = function (el, H) {
  const S = window.STAGE, esc = H.esc, img = H.img, C = S.campagne;
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const P = a => a.map(t => `<p>${md(t)}</p>`).join('');
  const num = n => String(n).replace('.', ',');
  const deel = (l, t, s) => `<div class="sr-part" id="deel-${l.toLowerCase()}"><b>${l}</b><div><span>Deel ${l}</span><h2>${esc(t)}</h2><p>${esc(s)}</p></div></div>`;
  const kop = (nr, t, eye, licht) => `<span class="eyebrow"${licht ? ' style="color:var(--lime)"' : ''}>${esc(nr)}${eye ? ' · ' + esc(eye) : ''}</span><h2>${esc(t)}</h2>`;

  /* HERO */
  let h = `<div class="phead st-hero"><div class="wrap st-herogrid">
    <div><a class="crumb" href="#portfolio">← Terug naar portfolio</a><span class="eyebrow" style="color:var(--lime);display:flex">${esc(S.ondertitel)}</span><h1>${esc(S.titel)}</h1><p>${esc(S.kort)}</p>
    <p class="sr-by">${esc(S.auteur)} · ${esc(S.datum)}</p><p class="sr-printonly sr-url">Online versie: vanwonterghemvictor.github.io/portfolio/#project/stage-normec-praxis</p>
    <div class="sr-jump"><a href="#" data-jump="deel-a"><b>A</b>Activiteit</a><a href="#" data-jump="deel-b"><b>B</b>Impact</a><a href="#" data-jump="deel-c"><b>C</b>Groei</a></div></div>
    <div class="st-photo">${S.hero ? `<img src="${img(S.hero, 1000)}" alt="Victor aan het werk bij Normec Praxis" data-lb="${S.hero}" data-cap="Aan het werk bij Normec Praxis">` : ''}<div class="st-logo"><img src="${S.logo}" alt="Normec"><b>Praxis</b></div></div>
  </div></div>`;
  h += `<div class="band" style="padding-top:0"><div class="wrap"><div class="facts">${S.feiten.map(f => `<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div>`;

  /* SAMENVATTING */
  h += `<div class="st-chap sr-kern"><span class="eyebrow">In 30 seconden</span><h2>Wat zes weken stage opleverden</h2>
    <div class="sr-kgrid">${S.kern.map(k => `<div><b data-count="${esc(k[0])}">${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div></div>`;

  /* BEDRIJF */
  h += `<div class="two st-chap"><div><span class="eyebrow">De stageplaats</span><h2>Veiligheid in de praktijk</h2>${P(S.bedrijf)}</div>
    <div class="st-quote"><span>De vraag waar het om draait</span><p>${esc(S.probleem.vraag)}</p></div></div>`;
  h += `<div class="versus" style="margin-top:56px"><span class="eyebrow" style="color:var(--lime)">CertProof</span><h2>${esc(S.probleem.titel)}</h2>
    <div class="switch" role="tablist" id="st-sw"><button class="on" data-k="zonder">Zonder CertProof</button><button data-k="met">Met CertProof</button></div>
    <ul class="st-list" id="st-list"></ul></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Mijn team</span><h2 style="margin-bottom:22px">Met wie ik werkte</h2>
    <div class="sr-team">${S.team.map(t => `<div><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join('')}</div></div>`;

  /* ===== A. ACTIVITEIT ===== */
  h += deel('A', 'Activiteit', 'Wat heb ik gedaan en hoe heb ik gewerkt?');
  h += `<div class="st-chap two" style="align-items:start"><div>${kop('A1', 'Mijn rol')}<p class="sr-lead">${esc(S.rol)}</p></div>
    <div class="sr-who"><div class="sr-whohead"><span>Opdracht</span><span>Wat ik zelf deed</span><span>Wat anderen deden</span></div>${S.wiedeedwat.map(r => `<div class="sr-whorow"><b>${esc(r[0])}</b><p>${esc(r[1])}</p><p>${esc(r[2])}</p></div>`).join('')}</div></div>`;

  /* A2 planning */
  const tot = S.urenWeek.reduce((a, w) => a + w.reduce((x, y) => x + y, 0), 0);
  h += `<div class="st-chap">${kop('A2', 'Hoe ik plande en opvolgde')}<p style="max-width:760px">Ik hield elke week een logboek bij in Excel: een Kanban-werkbord met mijn taken, een dagregistratie van mijn uren en een weekstatus met reflectie. Elke vrijdag keek ik wat anders liep en stuurde ik mijn planning bij.</p>
    <div class="sr-kanban"><div class="sr-kbtop"><b>Mijn werkbord</b><div class="switch sr-wk" id="sr-kbw">${S.kanban.map((_, i) => `<button class="${i == 5 ? 'on' : ''}" data-i="${i}">W${i + 1}</button>`).join('')}</div></div>
    <div class="sr-kbcols" id="sr-kb"></div></div>
    <div class="versus sr-chart" style="margin-top:28px"><div class="sr-chead"><div><span class="eyebrow" style="color:var(--lime)">Dagregistratie</span><h3>Mijn uren per week</h3><p>${num(tot)} uur in totaal. Week 1 telde één dag, omdat ik pas op vrijdag startte.</p></div><button class="sr-tbl" data-t="sr-t1">Toon als tabel</button></div>
    <div class="sr-legend">${S.urenReeks.map(r => `<span><i style="background:${r[1]}"></i>${esc(r[0])}</span>`).join('')}</div>
    <div class="sr-bars">${S.urenWeek.map((w, i) => { const s = w.reduce((x, y) => x + y, 0); return `<div class="sr-col"><em>${num(s)} u</em><div class="sr-stack" style="height:${s / 40 * 100}%">${w.map((v, j) => v ? `<i style="flex:${v};background:${S.urenReeks[j][1]}" data-tip="Week ${i + 1} · ${esc(S.urenReeks[j][0])}: ${num(v)} u"></i>` : '').join('')}</div><span>Week ${i + 1}</span></div>`; }).join('')}</div>
    <table class="sr-table" id="sr-t1" hidden><thead><tr><th>Week</th>${S.urenReeks.map(r => `<th>${esc(r[0])}</th>`).join('')}<th>Totaal</th></tr></thead><tbody>${S.urenWeek.map((w, i) => `<tr><td>Week ${i + 1}</td>${w.map(v => `<td>${num(v)}</td>`).join('')}<td>${num(w.reduce((x, y) => x + y, 0))}</td></tr>`).join('')}</tbody></table></div>`;
  const pmax = Math.max(...S.plan.map(p => Math.max(p[1], p[2])));
  h += `<div class="versus sr-chart" style="margin-top:18px"><div class="sr-chead"><div><span class="eyebrow" style="color:var(--lime)">Nacalculatie</span><h3>Gepland tegenover echt gepresteerd</h3><p>Mijn takenpakket rekende met 192 uur, ik presteerde er 205,5. Belangrijker: de verdeling klopte bijna nergens meer.</p></div><button class="sr-tbl" data-t="sr-t2">Toon als tabel</button></div>
    <div class="sr-legend"><span><i style="background:#5d7f86"></i>Gepland</span><span><i style="background:var(--lime)"></i>Gepresteerd</span></div>
    <div class="sr-plan">${S.plan.map(p => `<div class="sr-prow"><b>${esc(p[0])}</b><div><i class="g" style="width:${p[1] / pmax * 100}%" data-tip="${esc(p[0])}: ${num(p[1])} u gepland"></i><em>${num(p[1])}</em></div><div><i class="r" style="width:${p[2] / pmax * 100}%" data-tip="${esc(p[0])}: ${num(p[2])} u gepresteerd"></i><em>${num(p[2])}</em></div></div>`).join('')}</div>
    <table class="sr-table" id="sr-t2" hidden><thead><tr><th>Hoofdtaak</th><th>Gepland (u)</th><th>Gepresteerd (u)</th></tr></thead><tbody>${S.plan.map(p => `<tr><td>${esc(p[0])}</td><td>${num(p[1])}</td><td>${num(p[2])}</td></tr>`).join('')}</tbody></table></div>`;

  /* A3 week per week */
  h += `<div class="st-chap">${kop('A3', 'Week per week')}<ol class="sr-weeks" id="sr-weeks">${S.weken.map((w, i) => `<li><button class="${i ? '' : 'on'}" data-i="${i}"><b>${w.w}</b><span>${esc(w.t)}</span><em class="${w.s == 'Op schema' ? 'ok' : ''}">${esc(w.s)}</em></button></li>`).join('')}</ol>
    <div class="sr-wcards">${S.weken.map((w, i) => `<article class="sr-wcard${i ? '' : ' on'}" data-i="${i}"><div class="sr-whead"><span>Week ${w.w} · vrijdag ${esc(w.d)}</span><h3>${esc(w.t)}</h3><em class="${w.s == 'Op schema' ? 'ok' : ''}">${esc(w.s)}</em></div>
      <div class="sr-wbody"><div><h4>Wat ik realiseerde</h4><ul>${w.deed.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="sr-anders"><h4>Wat anders liep</h4><p>${esc(w.anders)}</p></div></div></article>`).join('')}</div></div>`;

  /* A4 werkvoorbeelden */
  h += `<div class="st-chap" id="st-werk">${kop('A4', 'Mijn werk, met voorbeelden')}<p style="max-width:760px">Van het boek op mijn eerste dag tot de overdracht op mijn laatste. Klik door de voorbeelden.</p>
    <ol class="st-time">${[['boek', 'Het boek'], ['lemlist', 'Lemlist'], ['nieuwsbrief', 'Nieuwsbrieven'], ['posts', 'LinkedIn'], ['demo', "Demo's"], ['ai', 'AI-skills'], ['overdracht', 'Overdracht']].map((k, i) => `<li><a href="#" data-jump="st-${k[0]}"><b>${i + 1}</b><span>${esc(k[1])}</span></a></li>`).join('')}</ol></div>`;

  const Bk = S.boek;
  h += `<div id="st-boek" class="st-chap"><div class="st-book"><figure data-lb="${Bk.foto}" data-cap="${esc(Bk.titel)} – ${esc(Bk.auteur)}"><img loading="lazy" src="${img(Bk.foto, 900)}" alt="Het boek ${esc(Bk.titel)}"></figure>
    <div>${kop('Voorbeeld 1', 'Het begon met een boek', 'Dag 1')}${P(Bk.tekst)}</div></div>
    ${Bk.lessen.length ? `<h3 style="margin:40px 0 18px">Wat ik uit het boek toepaste</h3><div class="mech">${Bk.lessen.map((l, i) => `<article><b>${i + 1}</b><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></article>`).join('')}</div>` : ''}</div>`;

  h += `<div id="st-lemlist" class="versus st-chap">${kop('Voorbeeld 2', 'Koude leadgeneratie met lemlist', 'Week 2 tot 6', 1)}<p style="color:#cfe3e6;margin-top:14px;max-width:760px">${esc(C.intro)}</p>
    <div class="st-num">${C.cijfers.map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>
    <h3 style="color:#fff;margin:34px 0 14px">Drie persona's, drie boodschappen</h3>
    <div class="st-pers">${C.personas.map(p => `<article><b>${esc(p[0])}</b><p>${esc(p[1])}</p></article>`).join('')}</div>
    <h3 style="color:#fff;margin:34px 0 0">De reeks, stap voor stap</h3>
    <div class="switch" role="tablist" id="st-ab" style="margin-top:16px"><button class="on" data-v="a">Versie A</button><button data-v="b">Versie B</button></div>
    <ol class="st-flow">${C.stappen.map((s, i) => `<li><button class="${i ? '' : 'on'}" data-i="${i}"><span>${esc(s.dag)} · ${esc(s.kanaal)}</span><b>${esc(s.titel)}</b></button></li>`).join('')}</ol>
    <div class="st-mail" id="st-mail"></div>
    <h3 style="color:#fff;margin:38px 0 16px">Hoe de campagne evolueerde</h3>
    <ol class="sr-evo">${C.verloop.map(v => `<li><span>${esc(v[0])}</span><b>${esc(v[1])}</b><p>${esc(v[2])}</p></li>`).join('')}</ol></div>`;

  const N = S.nieuwsbrief;
  h += `<div id="st-nieuwsbrief" class="st-chap">${kop('Voorbeeld 3', 'Nieuwsbrieven voor bestaande klanten', 'Week 3 tot 6')}<div class="two" style="align-items:start;margin-top:8px"><div>${P(N.tekst)}
    <ul class="sr-nbl">${N.reeks.map(r => `<li><b>${esc(r[0])}</b><span class="${r[1] == 'Verstuurd' ? 'ok' : ''}">${esc(r[1])}</span>${r[2] ? `<em>${esc(r[2])}</em>` : ''}</li>`).join('')}</ul>
    <h3 style="margin:28px 0 0">Drie voorbeelden</h3>
    <div class="tabs st-nbtabs" role="tablist" style="margin-top:14px">${N.brieven.map((n, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${esc(n[1])}</button>`).join('')}</div>
    <div class="st-nbinfo" id="st-nbinfo"></div></div>
    <figure class="st-nbshot" id="st-nbshot"></figure></div>
    <h3 style="margin:48px 0 18px">Hoe ik een nieuwsbrief opstelde</h3>
    <ol class="st-proc">${N.werkwijze.map((w, i) => `<li><b>${i + 1}</b><h4>${esc(w[0])}</h4><p>${esc(w[1])}</p></li>`).join('')}</ol>
    <p class="st-schoolnote"><span class="st-school">Geleerd in Idea &amp; Innovation Management</span> ${esc(N.school)}</p>
    <p style="font-size:13.5px;color:var(--soft)">Om privacyredenen staan er geen contactgegevens op deze pagina. De voorbeelden gebruiken een fictieve aanhef.</p></div>`;

  const groepen = ['Alle', ...new Set(S.posts.map(p => p[2]))];
  h += `<div id="st-posts" class="st-chap"><div class="head"><div>${kop('Voorbeeld 4', 'LinkedIn-posts in Canva', 'Week 2 tot 6')}<p style="margin-top:10px;max-width:640px">${esc(S.postsTekst)}</p></div><div class="tabs st-filter">${groepen.map((g, i) => `<button class="${i ? '' : 'on'}" data-f="${esc(g)}">${esc(g)}</button>`).join('')}</div></div>
    <p class="sr-printonly">De LinkedIn-posts zelf bekijk je in de online versie van dit rapport.</p><div class="st-posts">${S.posts.map(p => `<figure data-grp="${esc(p[2])}" data-lb="${p[0]}" data-cap="${esc(p[1])}"><img loading="lazy" src="${img(p[0], 900)}" alt="${esc(p[1])}"><figcaption><i>${esc(p[2])}</i>${esc(p[1])}</figcaption></figure>`).join('')}</div></div>`;

  h += `<div id="st-demo" class="st-chap">${kop('Voorbeeld 5', "Demo's bij bedrijven", 'Week 2 tot 6')}<p style="max-width:780px">${esc(S.demo.intro)}</p>
    <ol class="sr-ladder">${S.demo.ladder.map((l, i) => `<li style="--i:${i}"><span>${esc(l[0])}</span><b>${esc(l[1])}</b><p>${esc(l[2])}</p></li>`).join('')}</ol>
    <h3 style="margin:36px 0 16px">Zo verloopt een demo</h3><ol class="st-steps sr-steps3">${S.demo.stappen.map((s, i) => `<li><b>${i + 1}</b><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol></div>`;

  const A = S.ai;
  h += `<div id="st-ai" class="st-chap sr-ai">${kop('Voorbeeld 6', 'Van 600 keer klikken naar één opdracht', 'Week 4 tot 6', 1)}<p class="sr-lead2">${esc(A.intro)}</p>
    <div class="switch" id="sr-vn"><button class="on" data-k="voor">Vroeger</button><button data-k="na">Nu, met de skill</button></div>
    <ul class="st-list" id="sr-vnl"></ul>
    <h3 style="color:#fff;margin:40px 0 16px">Twee skills voor MyPraxis, overgedragen aan het team</h3>
    <div class="sr-skills">${A.skills.map(s => `<article><code>${esc(s.naam)}</code><h3>${esc(s.titel)}</h3><p>${esc(s.tekst)}</p><ul>${s.regels.map(r => `<li>${esc(r)}</li>`).join('')}</ul></article>`).join('')}</div>
    <h3 style="color:#fff;margin:40px 0 16px">Van idee tot overdracht</h3>
    <ol class="sr-evo">${A.stappen.map(v => `<li><span>${esc(v[0])}</span><b>${esc(v[1])}</b><p>${esc(v[2])}</p></li>`).join('')}</ol>
    <p class="sr-note">Om veiligheidsredenen toon ik hier geen schermen van het interne portaal of klantgegevens.</p></div>`;

  h += `<div id="st-overdracht" class="st-chap two" style="align-items:start"><div>${kop('Voorbeeld 7', 'Alles overgedragen', 'Week 5 en 6')}<p>Het bedrijf ging na mijn laatste week in collectief verlof. Alles moest dus zo klaarstaan dat mijn collega's in januari zonder mij verder kunnen. Ik bundelde de campagne in een mappenstructuur, met stappenplannen, een plan voor 2027 en een overzicht van de demo's.</p>
    <h3 style="margin:28px 0 14px">Ook gedaan, tussendoor</h3><div class="sr-extra">${S.extra.map(e => `<div><b>${esc(e[0])}</b><p>${esc(e[1])}</p></div>`).join('')}</div></div>
    <ul class="sr-hand">${S.overdracht.map(o => `<li><b>${esc(o[0])}</b><span>naar ${esc(o[1])}</span></li>`).join('')}</ul></div>`;

  const T = S.tiktok;
  const speler = T.video ? `<video src="${T.video}" ${T.poster ? `poster="${T.poster}"` : ''} controls playsinline preload="none"></video>` : `<div class="st-ttph"><b>▶</b><span>Een dag op stage</span></div>`;
  h += `<div id="st-tiktok" class="st-chap st-ttwrap"><div class="st-phone">${speler}</div><div>${kop('In beeld', 'Een dag op stage, in één video')}<p>${esc(T.tekst)}</p><span class="st-school">Schoolopdracht</span></div></div>`;

  /* A5 unieke ervaring */
  const E = S.ervaring;
  h += `<div class="st-chap st-exp sr-exp"><div><span class="eyebrow" style="color:var(--lime)">A5 · Een unieke ervaring</span><h2>${esc(E.titel)}</h2>${P(E.tekst)}</div><div class="sr-big"><b>${esc(E.cijfer)}</b><span>${esc(E.cijferTekst)}</span></div></div>`;

  /* ===== B. IMPACT ===== */
  h += deel('B', 'Impact', 'Wat heeft mijn werk opgeleverd?');
  h += `<div class="st-chap">${kop('B1', 'Resultaat per bijdrage, met bewijs')}<div class="sr-impact">${S.impact.map(i => `<article><em class="${i.s == 'Gerealiseerd' ? 'ok' : ''}">${esc(i.s)}</em><h3>${esc(i.t)}</h3><p>${md(i.r)}</p><span><b>Bewijs:</b> ${esc(i.b)}</span></article>`).join('')}</div></div>`;
  const D = S.drie;
  h += `<div class="st-chap">${kop('B2', 'Wat er al is, wat nog komt en wat ik aanraad')}<div class="sr-three">
    <article><h3><i>✓</i>Gerealiseerd</h3><ul>${D.gerealiseerd.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
    <article><h3><i>→</i>Verwacht effect</h3><ul>${D.verwacht.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
    <article><h3><i>!</i>Aanbevelingen</h3><ul>${D.aanbevolen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article></div></div>`;
  h += `<div class="st-chap st-quote sr-waarde"><span>B3 · Waarom mijn inzet waardevol was</span><p>${esc(S.waarde)}</p></div>`;

  /* ===== C. GROEI ===== */
  h += deel('C', 'Groei', 'Wat heb ik geleerd?');
  h += S.motivatie.length ? `<div class="st-chap"><div class="st-mr"><article><span class="eyebrow">C1 · Vooraf</span><h2>Mijn motivatie</h2>${P(S.motivatie)}</article>
    <article><span class="eyebrow">Achteraf</span><h2>Mijn reflectie</h2>${P(S.reflectie)}</article></div></div>` : `<div class="st-chap"><div class="st-mr" style="grid-template-columns:1fr"><article><span class="eyebrow">C1 · Reflectie uit mijn logboeken</span><h2>Wat ik zelf noteerde</h2>${P(S.reflectie)}</article></div></div>`;
  h += `<div class="st-chap">${kop('C2', 'Mijn groei, per competentie')}<div class="sr-groei">${S.groei.map((g, i) => `<article><b>${i + 1}</b><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p><span>Voorbeeld: ${esc(g[2])}</span></article>`).join('')}</div></div>`;
  h += `<div class="st-chap">${kop('C3', 'Drie situaties, in STARR')}<div class="sr-starr">${S.starr.map((s, i) => `<details${i ? '' : ' open'}><summary><b>${i + 1}</b>${esc(s.t)}<i>+</i></summary><dl>${[['S', 'Situatie', s.S], ['T', 'Taak', s.T], ['A', 'Actie', s.A], ['R', 'Resultaat', s.R], ['R', 'Reflectie', s.Rf]].map(x => `<div><dt><b>${x[0]}</b>${x[1]}</dt><dd>${esc(x[2])}</dd></div>`).join('')}</dl></details>`).join('')}</div></div>`;
  h += `<div class="st-chap">${kop('C4', 'Feedback die ik kreeg en wat ik ermee deed')}<div class="sr-fb"><div class="sr-fbh sr-fb3"><span>Van wie</span><span>Feedback</span><span>Wat ik deed</span></div>${S.feedback.map(f => `<div class="sr-fbr sr-fb3">${f.map((x, j) => `<p${j ? '' : ' class="w"'}>${esc(x)}</p>`).join('')}</div>`).join('')}</div></div>`;
  h += `<div class="st-chap sr-fout"><span class="eyebrow">C5 · Een uitdaging</span><h2>${esc(S.fout.titel)}</h2><div class="two" style="align-items:start"><p>${esc(S.fout.tekst)}</p><p class="sr-les"><b>Wat ik nu anders doe</b>${esc(S.fout.les)}</p></div></div>`;
  if (S.sterk.length) h += `<div class="st-chap">${kop('C6', 'Wat ik meeneem')}<div class="sr-three sr-take">
    <article><h3>Mijn sterktes</h3><ul>${S.sterk.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
    <article><h3>Mijn werkpunten</h3><ul>${S.werkpunt.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
    <article><h3>Naar volgende projecten</h3><ul>${S.meenemen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article></div></div>`;

  /* afsluiting */
  h += `<div class="st-chap"><span class="eyebrow">Meer weten</span><h2 style="margin-bottom:22px">Het bedrijf en mijn begeleiders</h2><div class="st-links">${S.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} <span>↗</span></a>`).join('')}${S.mentoren.map(m => m[2] ? `<a class="mentor" href="${m[2]}" target="_blank" rel="noopener"><i>in</i><b>${esc(m[0])}</b><em>${esc(m[1])}</em></a>` : `<div class="mentor"><i>${esc(m[0][0])}</i><b>${esc(m[0])}</b><em>${esc(m[1])}</em></div>`).join('')}</div></div>`;

  h += `<div class="st-chap st-cta" id="st-cta"><div><span class="eyebrow" style="color:var(--lime)">Eindstagerapport</span><h2>Wil je dit rapport bewaren?</h2><p>Download deze pagina als PDF. Laat even weten wie je bent, dan krijg je meteen toegang.</p></div>
    <form id="st-form" novalidate><label>Naam<input name="naam" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label>
    <label>Bedrijf of school<input name="organisatie" autocomplete="organization"></label><label class="chk"><input type="checkbox" name="toestemming" required> Victor mag mij contacteren over dit rapport.</label>
    <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"><button class="btn lime" type="submit">Download het rapport</button><p class="st-msg" id="st-msg" role="status"></p></form></div>`;
  h += `<p class="sr-sign">${esc(S.auteur)} · Stage bij Normec Praxis, 13 november tot 18 december 2026 · Rapport van ${esc(S.datum.toLowerCase())}</p>`;
  h += `<div class="cta" style="margin-top:40px"><a class="btn" href="#portfolio">← Alle projecten</a><a class="btn lime" href="#contact">Vragen over mijn stage?</a></div></div></div>`;
  h += `<nav class="sr-dock" id="sr-dock" aria-label="Delen van het rapport"><a href="#" data-jump="deel-a" data-d="a"><b>A</b>Activiteit</a><a href="#" data-jump="deel-b" data-d="b"><b>B</b>Impact</a><a href="#" data-jump="deel-c" data-d="c"><b>C</b>Groei</a></nav><div class="sr-tip" id="sr-tip" role="tooltip"></div>`;
  el.innerHTML = h;

  /* ---------- interactie ---------- */
  const $$ = (s, r = el) => [...r.querySelectorAll(s)];
  const tog = (sw, list, data) => { const set = k => { $$('button', sw).forEach(b => b.classList.toggle('on', b.dataset.k == k)); list.className = 'st-list ' + (k == 'na' ? 'met' : k == 'voor' ? 'zonder' : k); list.innerHTML = data[k].map(x => `<li>${esc(x)}</li>`).join(''); }; sw.onclick = e => { const b = e.target.closest('button'); if (b) set(b.dataset.k); }; set(sw.querySelector('button').dataset.k); };
  tog(el.querySelector('#st-sw'), el.querySelector('#st-list'), S.probleem);
  tog(el.querySelector('#sr-vn'), el.querySelector('#sr-vnl'), A);

  const kb = el.querySelector('#sr-kb'), kcols = ['Te doen', 'Bezig', 'Geblokkeerd', 'Klaar'];
  const setK = i => { $$('#sr-kbw button').forEach(b => b.classList.toggle('on', +b.dataset.i == i)); const k = S.kanban[i];
    kb.innerHTML = kcols.map((c, j) => `<div class="c${j}"><span>${c}<b>${k[j]}</b></span><div>${Array.from({ length: k[j] }, () => '<i></i>').join('')}</div></div>`).join(''); };
  el.querySelector('#sr-kbw').onclick = e => { const b = e.target.closest('button'); if (b) setK(+b.dataset.i); }; setK(5);

  $$('.sr-tbl').forEach(b => b.onclick = () => { const t = el.querySelector('#' + b.dataset.t); t.hidden = !t.hidden; b.textContent = t.hidden ? 'Toon als tabel' : 'Verberg tabel'; });
  const tip = el.querySelector('#sr-tip');
  el.addEventListener('mousemove', e => { const t = e.target.closest('[data-tip]'); if (!t) { tip.classList.remove('on'); return; } tip.textContent = t.dataset.tip; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('on'); });
  el.addEventListener('mouseleave', () => tip.classList.remove('on'));

  el.querySelector('#sr-weeks').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = b.dataset.i;
    $$('#sr-weeks button').forEach(x => x.classList.toggle('on', x == b)); $$('.sr-wcard').forEach(c => c.classList.toggle('on', c.dataset.i == i)); };

  let v = 'a', cur = 0; const mail = el.querySelector('#st-mail'), flow = el.querySelector('.st-flow'), vs = $$('#st-ab button');
  const setM = () => { const s = C.stappen[cur]; $$('button', flow).forEach(b => b.classList.toggle('on', +b.dataset.i == cur)); vs.forEach(b => b.classList.toggle('on', b.dataset.v == v));
    const t = (v == 'b' && s.b) ? s.b : s.a; mail.innerHTML = `<span>${esc(s.dag)} · ${esc(s.kanaal)}${s.b ? ` · versie ${v.toUpperCase()}` : ''}</span><h3>${esc(s.titel)}</h3><p>${esc(t)}</p>`; };
  flow.onclick = e => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; setM(); } };
  vs.forEach(b => b.onclick = () => { v = b.dataset.v; setM(); }); setM();

  const nbI = el.querySelector('#st-nbinfo'), nbS = el.querySelector('#st-nbshot'), setN = i => { const n = N.brieven[i];
    $$('.st-nbtabs button').forEach(b => b.classList.toggle('on', +b.dataset.i == i));
    nbI.innerHTML = `<span>Onderwerp</span><b>${esc(n[2])}</b><em>${esc(n[3])} contacten</em>`;
    nbS.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${esc(n[1])}</span></div><img src="${n[0]}" alt="Nieuwsbrief voor ${esc(n[1])}" data-lb="${n[0]}" data-cap="Nieuwsbrief: ${esc(n[1])}">`; };
  el.querySelector('.st-nbtabs').onclick = e => { const b = e.target.closest('button'); if (b) setN(+b.dataset.i); }; setN(0);

  el.querySelector('.st-filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.st-filter button').forEach(x => x.classList.toggle('on', x == b));
    $$('.st-posts figure').forEach(f => f.hidden = !(b.dataset.f == 'Alle' || f.dataset.grp == b.dataset.f)); };

  const form = el.querySelector('#st-form'), msg = el.querySelector('#st-msg');
  form.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(form));
    if (!d.naam || !/^\S+@\S+\.\S+$/.test(d.email || '') || !d.toestemming) { msg.textContent = 'Vul je naam en een geldig e-mailadres in, en vink het vakje aan.'; return; }
    const btn = form.querySelector('button'); btn.disabled = true; msg.textContent = 'Even geduld…';
    try { await fetch('https://formsubmit.co/ajax/' + S.formulierMail, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ naam: d.naam, email: d.email, organisatie: d.organisatie || '', _subject: 'Interesse in je eindstagerapport', _template: 'table', _honey: d._honey || '' }) }); } catch (_) {}
    form.innerHTML = S.rapport ? `<h3>Bedankt, ${esc(d.naam)}!</h3><p>Je download staat klaar.</p><a class="btn lime" href="${S.rapport}" download target="_blank" rel="noopener">Download het rapport (PDF)</a>`
      : `<h3>Bedankt, ${esc(d.naam)}!</h3><p>Mijn eindstagerapport wordt nog afgewerkt. Je krijgt het van mij zodra het klaar is.</p>`; };

  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = el.querySelector('#' + a.dataset.jump); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); });

  /* dock met de drie delen: zichtbaar na de hero, actief deel volgt het scrollen */
  const dock = el.querySelector('#sr-dock'), parts = ['a', 'b', 'c'].map(k => el.querySelector('#deel-' + k)), end = el.querySelector('#st-cta');
  const onScroll = () => { if (!el.classList.contains('show') && !el.closest('.show')) return; const y = innerHeight * .4;
    const act = parts.reduce((a, p, i) => p.getBoundingClientRect().top < y ? i : a, -1);
    dock.classList.toggle('on', act >= 0 && end.getBoundingClientRect().top > innerHeight * .6);
    $$('a', dock).forEach((a, i) => a.classList.toggle('on', i == act)); };
  if (window._srScroll) removeEventListener('scroll', window._srScroll);
  window._srScroll = onScroll; addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* print/PDF: alle weken en STARR-situaties open */
  addEventListener('beforeprint', () => { $$('.sr-starr details').forEach(d => d.open = true); });
};

/* ---------- website: overzichtelijke stagepagina; volledig rapport = PDF (of ?rapport=1) ---------- */
window.STAGE.werk = [
  ["Het boek", "Dag 1", "Op mijn eerste dag las ik Slim Prospecteren van Jorik Van den Bosch. De aanpak per persona en de mails van de campagne komen uit dit boek."],
  ["Lemlist-campagne", "Week 2 tot 6", "Een campagne opgesteld voor drie persona's, met A/B-versies per mail en een belstap via Aircall. Overgedragen aan Niek en Jorne, lancering na de kerstvakantie."],
  ["Nieuwsbrieven", "Week 3 tot 6", "De nieuwsbrieven voor HR en preventie leverden 7 demo-afspraken op. Daarna volgden nieuwsbrieven voor zaakvoerders, ploegchefs en werfleiders, een algemene en een Q&A."],
  ["LinkedIn-posts", "Week 2 tot 6", "Posts in Canva, algemeen en per persona, in de huisstijl van Normec Praxis. Als beheerder ingepland op de bedrijfspagina."],
  ["Demo's", "Week 2 tot 6", "Eerst meegekeken, dan een demo-gids gemaakt. Ik gaf 6 demo's zelf, waarvan drie volledig zelfstandig. Twee klanten kopen het portaal aan."],
  ["AI-skills voor MyPraxis", "Week 4 tot 6", "De betaalstatus van ongeveer 600 inschrijvingen gecontroleerd en daarna geautomatiseerd. Twee skills en een Claude-account voor het team opgezet en overgedragen."],
  ["Overdracht", "Week 5 en 6", "Campagne, nieuwsbrieven, posts, een plan voor 2027 en een overzicht van de demo's gebundeld in een mappenstructuur met stappenplannen."]
];
window.renderStage = function (el, H) {
  if (/[?&]rapport=1/.test(location.search)) return window.renderRapport(el, H);
  const S = window.STAGE, esc = H.esc, img = H.img, N = S.nieuwsbrief, A = S.ai;
  const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  let h = `<div class="phead st-hero"><div class="wrap st-herogrid">
    <div><a class="crumb" href="#portfolio">← Terug naar portfolio</a><span class="eyebrow" style="color:var(--lime);display:flex">Stage · 13 november tot 18 december 2026</span><h1>Stage bij Normec Praxis</h1><p>${esc(S.kort)}</p>
    <div class="tags"><span>Stage</span><span>CertProof</span><span>Sales en marketing</span><span>AI</span></div>
    <div class="sr-jump"><a href="#" data-jump="st-cta"><b>↓</b>Download het volledige stagerapport</a></div></div>
    <div class="st-photo">${S.hero ? `<img src="${img(S.hero, 1000)}" alt="Victor aan het werk bij Normec Praxis" data-lb="${S.hero}" data-cap="Aan het werk bij Normec Praxis">` : ''}<div class="st-logo"><img src="${S.logo}" alt="Normec"><b>Praxis</b></div></div>
  </div></div>`;
  h += `<div class="band" style="padding-top:0"><div class="wrap"><div class="facts">${S.feiten.map(f => `<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div>`;
  h += `<div class="st-chap sr-kern"><span class="eyebrow">In het kort</span><h2>Wat mijn stage opleverde</h2><div class="sr-kgrid">${S.kern.map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div></div>`;
  h += `<div class="two st-chap"><div><span class="eyebrow">Het bedrijf</span><h2>Veiligheid in de praktijk</h2>${S.bedrijf.map(t => `<p>${md(t)}</p>`).join('')}</div>
    <div class="st-quote"><span>De vraag waar CertProof om draait</span><p>${esc(S.probleem.vraag)}</p></div></div>`;
  h += `<div class="versus" style="margin-top:56px"><span class="eyebrow" style="color:var(--lime)">CertProof</span><h2>${esc(S.probleem.titel)}</h2>
    <div class="switch" id="st-sw"><button class="on" data-k="zonder">Zonder CertProof</button><button data-k="met">Met CertProof</button></div><ul class="st-list" id="st-list"></ul></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Wat ik deed</span><h2 style="margin-bottom:24px">Mijn stage in zeven onderdelen</h2>
    <div class="sw-grid">${S.werk.map((w, i) => `<article><b>${i + 1}</b><em>${esc(w[1])}</em><h3>${esc(w[0])}</h3><p>${esc(w[2])}</p></article>`).join('')}</div></div>`;
  h += `<div class="st-chap"><span class="eyebrow">In beeld</span><h2>Nieuwsbrieven</h2><div class="two" style="align-items:start;margin-top:8px"><div><p>${md(N.tekst[1])}</p>
    <div class="tabs st-nbtabs" role="tablist" style="margin-top:20px">${N.brieven.map((n, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${esc(n[1])}</button>`).join('')}</div>
    <div class="st-nbinfo" id="st-nbinfo"></div></div><figure class="st-nbshot" id="st-nbshot"></figure></div></div>`;
  h += `<div class="st-chap"><div class="head"><div><span class="eyebrow">In beeld</span><h2>LinkedIn-posts in Canva</h2></div></div>
    <div class="st-posts">${S.posts.map(p => `<figure data-lb="${p[0]}" data-cap="${esc(p[1])}"><img loading="lazy" src="${img(p[0], 900)}" alt="${esc(p[1])}"><figcaption><i>${esc(p[2])}</i>${esc(p[1])}</figcaption></figure>`).join('')}</div></div>`;
  h += `<div class="st-chap sr-ai"><span class="eyebrow" style="color:var(--lime)">Automatiseren met AI</span><h2>Twee skills voor MyPraxis</h2><p class="sr-lead2">${esc(A.intro)}</p>
    <div class="sr-skills" style="margin-top:24px">${A.skills.map(k => `<article><code>${esc(k.naam)}</code><h3>${esc(k.titel)}</h3><p>${esc(k.tekst)}</p><ul>${k.regels.map(r => `<li>${esc(r)}</li>`).join('')}</ul></article>`).join('')}</div>
    <p class="sr-lead2" style="margin-top:22px">Samen met Niek zette ik een Claude-organisatieaccount op voor het team, met Jolien als beheerder en 4 medewerkers. Op mijn laatste dag droeg ik beide skills over, met een demonstratie en handleidingen.</p></div>`;
  const T = S.tiktok;
  h += `<div class="st-chap st-ttwrap"><div class="st-phone"><video src="${T.video}" poster="${T.poster}" controls playsinline preload="none"></video></div><div><span class="eyebrow">In beeld</span><h2>Een dag op stage, in één video</h2><p>${esc(T.tekst)}</p><span class="st-school">Schoolopdracht</span></div></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Wat ik leerde</span><h2 style="margin-bottom:22px">Uit mijn logboeken</h2><div class="sw-quotes">${S.reflectie.map(t => `<blockquote>${esc(t)}</blockquote>`).join('')}</div></div>`;
  h += `<div class="st-chap"><span class="eyebrow">Meer weten</span><h2 style="margin-bottom:22px">Het bedrijf en mijn begeleiders</h2><div class="st-links">${S.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} <span>↗</span></a>`).join('')}${S.mentoren.map(m => m[2] ? `<a class="mentor" href="${m[2]}" target="_blank" rel="noopener"><i>in</i><b>${esc(m[0])}</b><em>${esc(m[1])}</em></a>` : `<div class="mentor"><i>${esc(m[0][0])}</i><b>${esc(m[0])}</b><em>${esc(m[1])}</em></div>`).join('')}</div></div>`;
  h += `<div class="st-chap st-cta" id="st-cta"><div><span class="eyebrow" style="color:var(--lime)">Eindstagerapport</span><h2>Lees het volledige rapport</h2><p>Mijn uitgebreide stagerapport: activiteit, impact en groei, met planning, uren, voorbeelden en reflectie. Laat even weten wie je bent, dan krijg je meteen de PDF.</p></div>
    <form id="st-form" novalidate><label>Naam<input name="naam" required autocomplete="name"></label><label>E-mail<input name="email" type="email" required autocomplete="email"></label>
    <label>Bedrijf of school<input name="organisatie" autocomplete="organization"></label><label class="chk"><input type="checkbox" name="toestemming" required> Victor mag mij contacteren over dit rapport.</label>
    <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off"><button class="btn lime" type="submit">Download het rapport</button><p class="st-msg" id="st-msg" role="status"></p></form></div>`;
  h += `<div class="cta" style="margin-top:56px"><a class="btn" href="#portfolio">← Alle projecten</a><a class="btn lime" href="#contact">Vragen over mijn stage?</a></div></div></div>`;
  el.innerHTML = h;
  const $$ = s => [...el.querySelectorAll(s)];
  const sw = el.querySelector('#st-sw'), list = el.querySelector('#st-list'), setP = k => { $$('#st-sw button').forEach(b => b.classList.toggle('on', b.dataset.k == k)); list.className = 'st-list ' + k; list.innerHTML = S.probleem[k].map(x => `<li>${esc(x)}</li>`).join(''); };
  sw.onclick = e => { const b = e.target.closest('button'); if (b) setP(b.dataset.k); }; setP('zonder');
  const nbI = el.querySelector('#st-nbinfo'), nbS = el.querySelector('#st-nbshot'), setN = i => { const n = N.brieven[i]; $$('.st-nbtabs button').forEach(b => b.classList.toggle('on', +b.dataset.i == i));
    nbI.innerHTML = `<span>Onderwerp</span><b>${esc(n[2])}</b><em>${esc(n[3])} contacten</em>`;
    nbS.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${esc(n[1])}</span></div><img src="${n[0]}" alt="Nieuwsbrief voor ${esc(n[1])}" data-lb="${n[0]}" data-cap="Nieuwsbrief: ${esc(n[1])}">`; };
  el.querySelector('.st-nbtabs').onclick = e => { const b = e.target.closest('button'); if (b) setN(+b.dataset.i); }; setN(0);
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = el.querySelector('#' + a.dataset.jump); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); });
  const form = el.querySelector('#st-form'), msg = el.querySelector('#st-msg');
  form.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(form));
    if (!d.naam || !/^\S+@\S+\.\S+$/.test(d.email || '') || !d.toestemming) { msg.textContent = 'Vul je naam en een geldig e-mailadres in, en vink het vakje aan.'; return; }
    form.querySelector('button').disabled = true; msg.textContent = 'Even geduld…';
    try { await fetch('https://formsubmit.co/ajax/' + S.formulierMail, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ naam: d.naam, email: d.email, organisatie: d.organisatie || '', _subject: 'Interesse in je eindstagerapport', _template: 'table', _honey: d._honey || '' }) }); } catch (_) {}
    form.innerHTML = `<h3>Bedankt, ${esc(d.naam)}!</h3><p>Je download staat klaar.</p><a class="btn lime" href="${S.rapport}" download target="_blank" rel="noopener">Download het rapport (PDF)</a>`; };
  if (window._srScroll) { removeEventListener('scroll', window._srScroll); window._srScroll = null; }
};
