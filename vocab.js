// FranzRunna – vocab.js
// Vokabular aus dem Vokabelheft + bisherige Lernliste (Unités 1-3)

const VOCAB_DB = {

  // ── 1. ÊTRE ─────────────────────────────────────────────────
  etre: {
    name: 'être – sein', anchorLabel: 'Person',
    pairs: [
      { anchor:'je',          correct:'suis',   pool:['es','est','sommes','êtes','sont'],      eselsbruecke:'🎵 suis klingt wie süß – ICH bin halt süß! Je suis = ich bin.' },
      { anchor:'tu',          correct:'es',     pool:['suis','est','sommes','êtes','sont'],     eselsbruecke:'👉 Du bist ES! Kürzestes Wort. Tu es = du bist.' },
      { anchor:'il / elle',   correct:'est',    pool:['suis','es','sommes','êtes','sont'],      eselsbruecke:'💡 est klingt wie ist – il EST = er IST. Fast geschenkt!' },
      { anchor:'nous',        correct:'sommes', pool:['suis','es','est','êtes','sont'],         eselsbruecke:'☀️ SOMmerfest – wir SOMMES alle eingeladen!' },
      { anchor:'vous',        correct:'êtes',   pool:['suis','es','est','sommes','sont'],       eselsbruecke:'😄 êtes klingt wie Ätes – ihr ät zu viel! Vous êtes = ihr seid.' },
      { anchor:'ils / elles', correct:'sont',   pool:['suis','es','est','sommes','êtes'],       eselsbruecke:'🏖️ sont klingt wie Sand – sie sind wie Sand am Meer.' },
    ]
  },

  // ── 2. -ER VERBEN ───────────────────────────────────────────
  erVerbs: {
    name: '-er Verben (Endungen)', anchorLabel: 'Personalpronomen',
    pairs: [
      { anchor:'je',          correct:'-e',   pool:['-es','-ons','-ez','-ent'], eselsbruecke:'✂️ Je → einfach -e! passer → je passe. Das -r fällt weg.' },
      { anchor:'tu',          correct:'-es',  pool:['-e','-ons','-ez','-ent'],  eselsbruecke:'⭐ tu → -es! tu aimes, tu habites.' },
      { anchor:'il / elle',   correct:'-e',   pool:['-es','-ons','-ez','-ent'], eselsbruecke:'🪞 Gleich wie je! il habite, elle écoute – beide -e.' },
      { anchor:'nous',        correct:'-ons', pool:['-e','-es','-ez','-ent'],   eselsbruecke:'🤝 nous → -ons! nous rentrons ensemble.' },
      { anchor:'vous',        correct:'-ez',  pool:['-e','-es','-ons','-ent'],  eselsbruecke:'😎 vous → -ez! vous parlez français?' },
      { anchor:'ils / elles', correct:'-ent', pool:['-e','-es','-ons','-ez'],   eselsbruecke:'🌊 ils/elles → -ent! ils écoutent de la musique.' },
    ]
  },

  // ── 3. ZAHLEN ───────────────────────────────────────────────
  zahlen: {
    name: 'Zahlen 0–20', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'0 – null',     correct:'zéro',    pool:['un','deux','trois','cinq'],            eselsbruecke:'0️⃣ zéro klingt wie Zero – NULL ist ZERO. Einfach!' },
      { anchor:'1 – eins',     correct:'un',      pool:['zéro','deux','trois','quatre'],        eselsbruecke:'☝️ un – EIN Finger, EIN Wort.' },
      { anchor:'2 – zwei',     correct:'deux',    pool:['un','trois','quatre','dix'],           eselsbruecke:'🎲 deux klingt wie dö – ZWEI Dös (bayerisch).' },
      { anchor:'3 – drei',     correct:'trois',   pool:['deux','quatre','cinq','six'],          eselsbruecke:'🔱 trois = trwaa – DREI Krähen: trwaa trwaa trwaa!' },
      { anchor:'4 – vier',     correct:'quatre',  pool:['trois','cinq','six','sept'],           eselsbruecke:'🐱 quatre klingt wie Kater – VIER Pfoten hat ein Kater.' },
      { anchor:'5 – fünf',     correct:'cinq',    pool:['quatre','six','sept','huit'],          eselsbruecke:'5️⃣ cinq = sänk – FÜNFmal thank you = sänk sänk sänk sänk sänk!' },
      { anchor:'6 – sechs',    correct:'six',     pool:['cinq','sept','huit','neuf'],           eselsbruecke:'🎯 six = sis – SECHS Schüsse, SIS-mal.' },
      { anchor:'7 – sieben',   correct:'sept',    pool:['six','huit','neuf','dix'],             eselsbruecke:'🍂 sept – im SEPTembre fallen SIEBEN Blätter.' },
      { anchor:'8 – acht',     correct:'huit',    pool:['sept','neuf','dix','onze'],            eselsbruecke:'8️⃣ huit = wüit – ruft man wenn man ACHT fallen lässt.' },
      { anchor:'9 – neun',     correct:'neuf',    pool:['huit','dix','onze','douze'],           eselsbruecke:'🆕 neuf heißt auch NEU – NEUN ist immer NEU.' },
      { anchor:'10 – zehn',    correct:'dix',     pool:['neuf','onze','douze','vingt'],         eselsbruecke:'💿 dix = dis – ZEHN DJs legen auf.' },
      { anchor:'11 – elf',     correct:'onze',    pool:['dix','douze','treize','quinze'],       eselsbruecke:'⚽ onze – ein Fußballteam hat ELF Spieler!' },
      { anchor:'12 – zwölf',   correct:'douze',   pool:['onze','treize','quinze','seize'],      eselsbruecke:'🕛 douze = duus – ZWÖLF Stunden, dann ist dein Akku duus.' },
      { anchor:'15 – fünfzehn',correct:'quinze',  pool:['douze','seize','dix-sept','vingt'],    eselsbruecke:'🏉 quinze – Rugby hat FÜNFZEHN Spieler pro Team!' },
      { anchor:'20 – zwanzig', correct:'vingt',   pool:['quinze','seize','dix-neuf','treize'],  eselsbruecke:'🍷 vingt = van – ZWANZIG Weinflaschen passen in einen Van.' },
    ]
  },

  // ── 4. BEGRÜSSUNG & SMALLTALK ───────────────────────────────
  begruessing: {
    name: 'Begrüßung & Smalltalk', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'Hallo / Guten Tag',  correct:'Salut / Bonjour',  pool:['Au revoir','Ça va','À demain','Bienvenue','Bof'],         eselsbruecke:'👋 Bonjour = BON (gut) + JOUR (Tag) – Guten TAG!' },
      { anchor:'Auf Wiedersehen',    correct:'Au revoir',        pool:['Salut','Ça va','À demain','À plus','Bienvenue'],          eselsbruecke:'👋 Au revoir = bis zum WIEDERsehen – re-voir = wieder sehen.' },
      { anchor:'bis später',         correct:'À plus',           pool:['Au revoir','À demain','Salut','Ça va','Bof'],             eselsbruecke:'➕ À plus = bis PLUS – plus kommt noch mehr Zeit mit dir!' },
      { anchor:'bis morgen',         correct:'À demain',         pool:['Au revoir','À plus','Salut','Ça va','Bienvenue'],        eselsbruecke:'📅 demain = morgen – DE-MAIN: morgen gibts was DE-licious zum MAINgang!' },
      { anchor:'Wie gehts?',         correct:'Ça va ?',          pool:['Salut','Au revoir','Bof','Bienvenue','super'],            eselsbruecke:'🤷 Ça va klingt wie "Sa wa" – SA wie geht WA? Ça va?' },
      { anchor:'Es geht (ganz gut)', correct:'Ça va',            pool:['Bof','super','Salut','Au revoir','Bienvenue'],            eselsbruecke:'😊 Ça va (als Antwort) = passt so. SA geht WA-s.' },
      { anchor:'naja',               correct:'Bof',              pool:['super','Ça va','sympa','cool','bien'],                   eselsbruecke:'😐 Bof = das deutsche "naja". Kurz, desinteressiert: bof.' },
      { anchor:'Willkommen',         correct:'Bienvenue',        pool:['Salut','Bonjour','Au revoir','merci','sympa'],            eselsbruecke:'🎉 bien = gut, venue = gekommen – WILLKOMMEN = gut gekommen!' },
    ]
  },

  // ── 5. SICH VORSTELLEN ──────────────────────────────────────
  vorstellen: {
    name: 'Sich vorstellen', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'Ich heiße',          correct:"Je m'appelle",     pool:["Tu t'appelles","J'ai ans","J'habite à","je parle","Et toi"],    eselsbruecke:'📛 appelle = rufen – ich rufe mich selbst... ICH HEISSE.' },
      { anchor:'Wie heißt du?',      correct:"Tu t'appelles comment ?", pool:["Tu as quel âge ?","Tu habites où ?","Ça va ?","C'est qui ?","Tu parles quelles langues ?"], eselsbruecke:'❓ comment = wie – tu t\'appelles COMMENT = wie heißt du?' },
      { anchor:'Wie alt bist du?',   correct:'Tu as quel âge ?', pool:["Tu t'appelles comment ?","Tu habites où ?","Tu parles quelles langues ?","Ça va ?","C'est qui ?"], eselsbruecke:'🎂 âge = Alter – quel ÂGE = welches ALTER bist du?' },
      { anchor:'Ich bin ... Jahre alt.', correct:"J'ai ... ans", pool:["Je m'appelle","J'habite à","je parle un peu","Il y a","je voudrais"], eselsbruecke:'🔢 ans = Jahre – ich HABE viele ANS(Jahre). Nicht sein, haben!' },
      { anchor:'Wo wohnst du?',      correct:'Tu habites où ?',  pool:["Tu as quel âge ?","Tu t'appelles comment ?","Tu parles quelles langues ?","C'est qui ?","Ça va ?"], eselsbruecke:'🏠 où = wo – tu habites OÙ = du wohnst WO?' },
      { anchor:'Ich wohne in ... (Stadt)', correct:"J'habite à ...", pool:["J'habite en ...","Je m'appelle","J'ai ans","je parle","je voudrais"], eselsbruecke:'🗺️ à für Städte – J\'habite À Paris (Stadt), en France (Land).' },
      { anchor:'und du?',            correct:'Et toi',           pool:["merci","d'accord","s'il te plaît","oui","non"],             eselsbruecke:'↩️ Et toi = und DU – kurz, direkt. Et = und, toi = du (betont).' },
    ]
  },

  // ── 6. PERSONEN & KLASSE ────────────────────────────────────
  personen: {
    name: 'Personen & Klasse', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'der Junge',      correct:'le garçon',    pool:['la fille',"l'ami","l'amie",'la classe','le fan'],              eselsbruecke:'👦 garçon = der Junge – Kellner heißen auch garçon!' },
      { anchor:'das Mädchen',    correct:'la fille',     pool:['le garçon',"l'ami",'la classe','la langue','Madame'],          eselsbruecke:'👧 fille = Tochter/Mädchen – FILLE wie FILLY, ein junges Pferd.' },
      { anchor:'der Freund',     correct:"l'ami",        pool:['la fille','le garçon','la classe',"l'amie",'le fan'],           eselsbruecke:'🤝 ami = Freund – AMI klingt wie "my" – my friend!' },
      { anchor:'die Freundin',   correct:"l'amie",       pool:["l'ami",'la fille','le garçon','la classe','la langue'],         eselsbruecke:'💛 amie = Freundin (f) – ami + e = weiblich.' },
      { anchor:'die Klasse',     correct:'la classe',    pool:['le garçon','la fille',"l'ami",'le collège','la langue'],        eselsbruecke:'🏫 classe = Klasse – fast identisch!' },
      { anchor:'die Schule',     correct:'le collège',   pool:['la classe','la rue','le parc','la gare','la piscine'],          eselsbruecke:'🏫 collège = Mittelstufe – klingt wie College, aber ohne Uni!' },
      { anchor:'Frau (Anrede)',  correct:'Madame / Mme', pool:['Monsieur / M.','la fille','la classe','la langue','la fan'],   eselsbruecke:'👩 Madame = MA DAME – meine Dame!' },
      { anchor:'Herr (Anrede)',  correct:'Monsieur / M.',pool:['Madame / Mme','le garçon','la classe','le fan','le collège'],  eselsbruecke:'👨 Monsieur = mein Herr – MON SIEUR = mein Herr.' },
    ]
  },

  // ── 7. ORTE IN DER STADT ────────────────────────────────────
  orte: {
    name: 'Orte in der Stadt', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'die Straße',      correct:'la rue',           pool:['le quartier','la maison','le parc','la gare','le café'],         eselsbruecke:'🛣️ rue klingt wie ruh – auf der STRASSE ist keine Ruhe.' },
      { anchor:'das Viertel',     correct:'le quartier',      pool:['la rue','le parc','la gare','la maison','le magasin'],           eselsbruecke:'🏘️ quartier = Viertel – wie Quarter (Viertel)!' },
      { anchor:'das Haus',        correct:'la maison',        pool:['la rue','le quartier','le café','la piscine','le restaurant'],   eselsbruecke:'🏠 maison klingt wie "mäsong" – mein Haus ist meine MAISON.' },
      { anchor:'der Supermarkt',  correct:'le supermarché',   pool:['le magasin','le marché','le café','le restaurant','le centre commercial'], eselsbruecke:'🛒 supermarché = Supermarkt – fast wie Deutsch!' },
      { anchor:'das Kino',        correct:'le cinéma',        pool:['le théâtre','le musée','le café','le restaurant','la piscine'], eselsbruecke:'🎬 cinéma = Kino – das Wort kommt aus dem Französischen!' },
      { anchor:'das Schwimmbad',  correct:'la piscine',       pool:['le parc','la maison','le café','la rue','le cinéma'],           eselsbruecke:'🏊 piscine klingt wie "pissine" – ins SCHWIMMBAD pissen? Non!' },
      { anchor:'die Bäckerei',    correct:'la boulangerie',   pool:['le café','le restaurant','le magasin','le supermarché','le marché'], eselsbruecke:'🥖 boulanger kommt von boule (Kugel) – runde Brote!' },
      { anchor:'der Bahnhof',     correct:'la gare',          pool:['le métro','la rue','le parc','le pont','la maison'],            eselsbruecke:'🚂 gare klingt wie gar nicht – der Zug kommt gar nicht pünktlich.' },
      { anchor:'der Park',        correct:'le parc',          pool:['la rue','la gare','le quartier','la piscine','la maison'],      eselsbruecke:'🌳 parc = Park – fast identisch!' },
      { anchor:'das Geschäft',    correct:'le magasin',       pool:['le supermarché','le café','la boulangerie','le marché','le centre commercial'], eselsbruecke:'🏪 magasin klingt wie "Magazin" – ein Laden voller Dinge zum Kaufen.' },
      { anchor:'das Café',        correct:'le café',          pool:['le restaurant','la boulangerie','le magasin','la piscine','le cinéma'], eselsbruecke:'☕ café = Café – identisch! Und heißt auch Kaffee.' },
      { anchor:'die U-Bahn',      correct:'le métro',         pool:['le bus','la gare','la rue','le pont','le quartier'],           eselsbruecke:'🚇 métro = Metro/U-Bahn – kennt man aus Paris!' },
    ]
  },

  // ── 8. HOBBYS & FREIZEIT ────────────────────────────────────
  hobbys: {
    name: 'Hobbys & Freizeit', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'Musik',             correct:'la musique',      pool:['le sport','la danse','les jeux vidéo','la série','le club'],  eselsbruecke:'🎵 musique = Musik – fast wie Deutsch!' },
      { anchor:'Musik hören',       correct:'écouter de la musique', pool:['regarder qn','chercher','aimer','habiter','rentrer'], eselsbruecke:'👂 écouter = zuhören – écouter de la musique = Musik hören.' },
      { anchor:'Sport',             correct:'le sport',        pool:['la musique','la danse','le basket','les jeux vidéo','le drone'], eselsbruecke:'⚽ sport = Sport – identisch!' },
      { anchor:'Basketball',        correct:'le basket',       pool:['le sport','la danse','la musique','le club','le drone'],     eselsbruecke:'🏀 basket = Basketball – kurze Form, kennt man!' },
      { anchor:'der Tanz / Tanzen', correct:'la danse',        pool:['le sport','la musique','le basket','le club','la série'],    eselsbruecke:'💃 danse = Tanz – DANCE kommt vom Französischen!' },
      { anchor:'die Videospiele',   correct:'les jeux vidéo',  pool:['la série','le drone','la musique','le sport','le club'],     eselsbruecke:'🎮 jeux vidéo = Videospiele – jeu = Spiel (wie Jeu de paume).' },
      { anchor:'die Serie',         correct:'la série',        pool:['un épisode','les jeux vidéo','la danse','la musique','le cinéma'], eselsbruecke:'📺 série = Serie – fast wie Deutsch!' },
      { anchor:'die Drohne',        correct:'le drone',        pool:['le sport','le club','la série','les jeux vidéo','la danse'], eselsbruecke:'🚁 drone = Drohne – identisch!' },
    ]
  },

  // ── 9. KLEINE WÖRTER & GRAMMATIK ────────────────────────────
  smallWords: {
    name: 'Kleine Wörter', anchorLabel: 'Deutsch',
    pairs: [
      { anchor:'mit',           correct:'avec',        pool:['dans','pour','de','mais','ou','alors','aussi'],     eselsbruecke:'🤜 avec klingt wie a-weck – ich geh MIT dir a-avec-weck!' },
      { anchor:'in / im',       correct:'dans',        pool:['avec','pour','de','mais','ou','alors','à'],         eselsbruecke:'📦 dans klingt wie drin – dans la boîte = in der Schachtel.' },
      { anchor:'für',           correct:'pour',        pool:['avec','dans','de','mais','ou','alors','aussi'],     eselsbruecke:'🎁 pour klingt wie "pur" – ein Geschenk PUR = FÜR dich.' },
      { anchor:'aus / von',     correct:'de',          pool:['avec','dans','pour','mais','ou','alors','à'],       eselsbruecke:'🎬 de kennt man! De Niro, de Gaulle... alles von.' },
      { anchor:'aber',          correct:'mais',        pool:['avec','dans','pour','de','ou','alors','aussi'],     eselsbruecke:'🌽 mais klingt wie Mais! ABA-ABER = MAIS.' },
      { anchor:'oder',          correct:'ou',          pool:['avec','dans','pour','de','mais','alors','aussi'],   eselsbruecke:'❓ ou – ein einziges O. Du ODER ich?' },
      { anchor:'also',          correct:'alors',       pool:['avec','dans','pour','de','mais','ou','aussi'],      eselsbruecke:'🎭 alors = a-lors – Also dann... a-LORS geht die Party los!' },
      { anchor:'auch',          correct:'aussi',       pool:['avec','dans','pour','de','mais','ou','alors'],      eselsbruecke:'➕ aussi klingt wie "ossi" – der Ossi ist AUCH dabei!' },
      { anchor:'außerdem',      correct:'en plus',     pool:['aussi','alors','après','bien sûr','comme','pour'],  eselsbruecke:'➕ en plus = noch mehr dazu – AUSSERDEM noch was drauf.' },
      { anchor:'zuerst',        correct:"d'abord",     pool:['après','alors','aussi','en plus','bien sûr','ou'],  eselsbruecke:'1️⃣ d\'abord klingt wie "d\'abord" – ZUERST kommt BORD (Rand).' },
      { anchor:'danach',        correct:'après',       pool:["d'abord",'alors','aussi','en plus','bien sûr','ou'], eselsbruecke:'⏭️ après klingt wie "aprä" – DANACH kommt das APRÈS-Ski!' },
      { anchor:'natürlich',     correct:'bien sûr',    pool:['aussi','alors','après','en plus','comme','ou'],     eselsbruecke:'✅ bien sûr = gut sicher – wenn man sich NATÜRLICH sicher ist.' },
      { anchor:'zu Fuß',        correct:'à pied',      pool:['en bus','dans','avec','pour','de','aussi'],         eselsbruecke:'🦶 pied klingt wie Pedal – Pedale treten = zu Fuß gehen.' },
      { anchor:'mit dem Bus',   correct:'en bus',      pool:['à pied','dans','avec','pour','de','aussi'],         eselsbruecke:'🚌 en bus = mit dem Bus – en = mit (Verkehrsmittel).' },
    ]
  },

};
