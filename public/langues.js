/* Espace presse Mimoria — sélecteur de langue à la volée.
 *
 * Langue choisie : ?lang=xx dans l'URL > choix mémorisé > langue du
 * navigateur > français. L'URL est réécrite avec ?lang=xx pour qu'un lien
 * copié s'ouvre dans la même langue (un lien par rédaction).
 *
 * Le corse (co) est marqué « à valider » tant que Maxime ne l'a pas relu.
 * Pour ajouter un PDF traduit : déposer dossier/mimoria-dossier-de-presse-xx.pdf
 * et compléter PDF ci-dessous.
 */
(function () {
  var LANGUES = ["fr", "co", "en", "it", "es", "de"];
  var NOMS = { fr: "Français", co: "Corsu", en: "English", it: "Italiano", es: "Español", de: "Deutsch" };
  // Nom de fichier des vidéos (le corse garde « corse » : liens déjà envoyés).
  var SLUG = { fr: "fr", co: "corse", en: "en", it: "it", es: "es", de: "de" };
  // PDF disponibles par langue ; les autres retombent sur le français.
  var PDF = {
    fr: "dossier/mimoria-dossier-de-presse.pdf",
    co: "dossier/mimoria-dossier-de-presse-co.pdf",
    it: "dossier/mimoria-dossier-de-presse-it.pdf",
    en: "dossier/mimoria-dossier-de-presse-en.pdf",
    es: "dossier/mimoria-dossier-de-presse-es.pdf",
    de: "dossier/mimoria-dossier-de-presse-de.pdf"
  };

  var T = {
    fr: {
      title: "Mimoria — Espace presse",
      desc: "Espace presse de Mimoria, jeu éducatif sur la langue, l'histoire et la culture corses. Dossier de presse, bandes-annonces et captures.",
      h2: "Espace presse", sortie: "Sortie le 8 décembre 2026",
      intro: "Mimoria est un jeu éducatif pour les 8-12 ans qui fait découvrir la langue, l'histoire et la culture corses, de la Préhistoire à aujourd'hui.",
      gpAlt: "Disponible sur Google Play", asAlt: "Télécharger dans l'App Store", steamAlt: "Bientôt sur Steam (début 2027)", keyartAlt: "Affiche de Mimoria",
      telecharger: "Télécharger", pdf: "Dossier de presse (PDF)", pdfInfo: "Version écran · 19 Mo", pdfInfoFr: "Version française · 19 Mo",
      captures: "Toutes les captures", capturesInfo: "37 images haute définition · ZIP 62 Mo",
      logosLien: "Logos, badges et affiches", logosLienInfo: "Fichiers individuels, plus bas",
      pc: "Version presse PC (Windows)", pcInfo: "Installateur · 294 Mo · s'active avec votre clé presse personnelle",
      bandes: "Bandes-annonces", dlMp4: "Télécharger (MP4, 31 Mo)", verticaux: "Format vertical pour les réseaux sociaux :",
      autres: "Les bandes-annonces dans les autres langues :",
      capturesTitre: "Captures du jeu", capturesNote: "Cliquez sur une capture pour l'ouvrir en haute définition.",
      logosTitre: "Logos, badges et affiches", contactTitre: "Contact et réseaux", siteWeb: "Site web", mail: "E-mail",
      l1: "Logo Mimoria", l2: "Logo LEIA", l3: "Badge Google Play", l4: "Badge App Store", l5: "Badge Steam (bientôt)", l6: "Badge PEGI 3",
      l7: "Illustration principale", l8: "Affiche de sortie (date, PEGI, stores)", ko: "Ko", mo: "Mo",
      essaiTitre: "Essayer le jeu", essaiIntro: "Jouez à la Préhistoire de Mimoria directement dans votre navigateur, sans rien installer.",
      essaiLancer: "▶ Lancer l'essai", essaiPleinEcran: "Plein écran", essaiOnglet: "Ouvrir dans un nouvel onglet",
      essaiQuitter: "✕ Quitter l'essai", essaiNote: "La partie d'essai n'est pas conservée et s'arrête à la fin de la Préhistoire. Premier chargement : environ 20 Mo.",
      copyright: "© LEIA · Mimoria est une marque déposée.",
      c: ["Le Corsicadex rempli", "Une rencontre de personnage", "Un défi de langue", "La carte des régions", "Le jeu de cartes",
          "L'arrivée dans une époque", "Une lecture historique", "Un trésor exhumé", "Le champ de fouille", "Le recrutement d'une équipe",
          "Une question de culture", "Trois étoiles sur trois", "La carte gagnée", "Le Corsicadex par catégories", "Le vocabulaire expliqué",
          "Une lecture agrandie", "La Dame de Bonifaziu", "La fiche d'identité", "La carte d'un défi de langue", "Une seconde tournure",
          "Une expédition en cours", "Un piège tendu", "L'Orcu", "Le micro écoute", "La réponse validée",
          "La Morra", "Une pochette ouverte", "La collection du Trema", "Un duelliste du Trema", "Le lion de Roccapina",
          "On se donne un nom", "La boutique du Trema", "Une lecture révélée", "Le champ de fouille, Préhistoire", "Le champ de fouille, Antiquité",
          "Le champ de fouille, Moyen Âge", "Les dix époques"]
    },
    // ⚠️ CO à valider (Maxime)
    co: {
      title: "Mimoria — Spaziu stampa",
      desc: "Spaziu stampa di Mimoria, ghjocu educativu nant'à a lingua, a storia è a cultura corse. Cartulare di stampa, filmetti di presentazione è catture.",
      h2: "Spaziu stampa", sortie: "Esce l'8 di dicembre di u 2026",
      intro: "Mimoria hè un ghjocu educativu per i zitelli da 8 à 12 anni chì face scopre a lingua, a storia è a cultura corse, da a Preistoria à oghje.",
      gpAlt: "Dispunibule nant'à Google Play", asAlt: "Scaricà nant'à l'App Store", steamAlt: "Prestu nant'à Steam (principiu di u 2027)", keyartAlt: "Affissu di Mimoria",
      telecharger: "Scaricà", pdf: "Cartulare di stampa (PDF)", pdfInfo: "Versione screnu · 14 Mo", pdfInfoFr: "Versione francese · 19 Mo",
      captures: "Tutte e fiure", capturesInfo: "37 fiure in alta definizione · ZIP 62 Mo",
      logosLien: "Loghi, badge è affissi", logosLienInfo: "Schedari individuali, più in ghjò",
      pc: "Versione Stampa PC (Windows)", pcInfo: "Installatore · 294 Mo · s'attiva cù a vostra chjave stampa persunale",
      bandes: "Filmetti di presentazione", dlMp4: "Scaricà (MP4, 31 Mo)", verticaux: "Furmatu verticale per e rete suciale :",
      autres: "I filmetti in l'altre lingue :",
      capturesTitre: "Catture di u ghjocu", capturesNote: "Cliccate nant'à una cattura per apre la in alta definizione.",
      logosTitre: "Loghi, badge è affissi", contactTitre: "Cuntattu è rete", siteWeb: "Situ web", mail: "E-mail",
      l1: "Logo Mimoria", l2: "Logo LEIA", l3: "Badge Google Play", l4: "Badge App Store", l5: "Badge Steam (prestu)", l6: "Badge PEGI 3",
      l7: "Illustrazione principale", l8: "Affissu di l'escita (data, PEGI, buttreghe)", ko: "Ko", mo: "Mo",
      essaiTitre: "Pruvà u ghjocu", essaiIntro: "Ghjucate à a Preistoria di Mimoria direttamente in u vostru navigatore, senza stallà nunda.",
      essaiLancer: "▶ Lancià a prova", essaiPleinEcran: "Screnu sanu", essaiOnglet: "Apre in un'unghjetta nova",
      essaiQuitter: "✕ Esce di a prova", essaiNote: "A partita di prova ùn hè micca cunservata è si ferma à a fine di a Preistoria. Primu caricamentu : circa 20 Mo.",
      copyright: "© LEIA · Mimoria hè una marca dipusitata.",
      c: ["U Corsicadex pienu", "Un incontru cù un persunaghju", "Una sfida di lingua", "A carta di i rughjoni", "U ghjocu di carte",
          "L'arrivata in un'epica", "Una lettura storica", "Un tesoru scavatu", "U campu di e vistiche", "L'arrulamentu d'una squadra",
          "Una dumanda di cultura", "Trè stelle nant'à trè", "A carta vinta", "U Corsicadex per categurie", "U vucabulariu spiegatu",
          "Una lettura ingrandita", "A Donna di Bunifaziu", "A scheda d'identità", "A carta d'una sfida di lingua", "Un'altra manera di dì",
          "Una spedizione in corsu", "Una trappula tesa", "L'Orcu", "U microfonu ascolta", "A risposta ghjusta",
          "A Morra", "Un pacchettu apertu", "A cullezzione di u Trema", "Un duellista di u Trema", "U Liò di Roccapina",
          "Si sceglie un nome", "A buttea di u Trema", "Una lettura palisata", "U campu di e vistiche, Preistoria", "U campu di e vistiche, Antichità",
          "U campu di e vistiche, Mediuevu", "E dece epiche"]
    },
    en: {
      title: "Mimoria — Press kit",
      desc: "Press kit for Mimoria, an educational game about the Corsican language, history and culture. Press dossier, trailers and screenshots.",
      h2: "Press kit", sortie: "Out on 8 December 2026",
      intro: "Mimoria is an educational game for 8 to 12-year-olds that introduces the Corsican language, history and culture, from Prehistory to the present day.",
      gpAlt: "Get it on Google Play", asAlt: "Download on the App Store", steamAlt: "Coming soon to Steam (early 2027)", keyartAlt: "Mimoria poster",
      telecharger: "Downloads", pdf: "Press dossier (PDF)", pdfInfo: "Screen version · 14 MB", pdfInfoFr: "French version · 19 MB",
      captures: "All screenshots", capturesInfo: "37 high-definition images · ZIP 62 MB",
      logosLien: "Logos, badges and posters", logosLienInfo: "Individual files, below",
      pc: "Press version for PC (Windows)", pcInfo: "Installer · 294 MB · activates with your personal press key",
      bandes: "Trailers", dlMp4: "Download (MP4, 31 MB)", verticaux: "Vertical format for social media:",
      autres: "Trailers in other languages:",
      capturesTitre: "Screenshots", capturesNote: "Click a screenshot to open it in high definition.",
      logosTitre: "Logos, badges and posters", contactTitre: "Contact and social media", siteWeb: "Website", mail: "Email",
      l1: "Mimoria logo", l2: "LEIA logo", l3: "Google Play badge", l4: "App Store badge", l5: "Steam badge (coming soon)", l6: "PEGI 3 badge",
      l7: "Key art", l8: "Release poster (date, PEGI, stores)", ko: "KB", mo: "MB",
      essaiTitre: "Try the game", essaiIntro: "Play Mimoria's Prehistory right in your browser, with nothing to install.",
      essaiLancer: "▶ Start the trial", essaiPleinEcran: "Full screen", essaiOnglet: "Open in a new tab",
      essaiQuitter: "✕ Quit the trial", essaiNote: "The trial game is not saved and ends with Prehistory. First load: about 20 MB.",
      copyright: "© LEIA · Mimoria is a registered trademark.",
      c: ["The completed Corsicadex", "Meeting a historical figure", "A language challenge", "The map of the regions", "The card game",
          "Arriving in a new era", "A history reading", "An unearthed treasure", "The dig site", "Recruiting a team",
          "A culture question", "Three stars out of three", "The card won", "The Corsicadex by category", "Vocabulary explained",
          "An enlarged reading", "The Lady of Bonifaziu", "The identity card", "A language challenge card", "An alternative phrasing",
          "An expedition under way", "A trap is set", "L'Orcu", "The microphone is listening", "The answer is accepted",
          "La Morra", "An opened card pack", "The Trema collection", "A Trema duellist", "The Lion of Roccapina",
          "Choosing a name", "The Trema shop", "A reading revealed", "The dig site, Prehistory", "The dig site, Antiquity",
          "The dig site, Middle Ages", "The ten eras"]
    },
    it: {
      title: "Mimoria — Area stampa",
      desc: "Area stampa di Mimoria, gioco educativo sulla lingua, la storia e la cultura corse. Cartella stampa, trailer e schermate.",
      h2: "Area stampa", sortie: "In uscita l'8 dicembre 2026",
      intro: "Mimoria è un gioco educativo per bambini dagli 8 ai 12 anni che fa scoprire la lingua, la storia e la cultura corse, dalla Preistoria a oggi.",
      gpAlt: "Disponibile su Google Play", asAlt: "Scarica su App Store", steamAlt: "Presto su Steam (inizio 2027)", keyartAlt: "Locandina di Mimoria",
      telecharger: "Download", pdf: "Cartella stampa (PDF)", pdfInfo: "Versione per schermo · 14 MB", pdfInfoFr: "Versione francese · 19 MB",
      captures: "Tutte le schermate", capturesInfo: "37 immagini ad alta definizione · ZIP 62 MB",
      logosLien: "Loghi, badge e locandine", logosLienInfo: "File singoli, più in basso",
      pc: "Versione stampa per PC (Windows)", pcInfo: "Programma di installazione · 294 MB · si attiva con la vostra chiave stampa personale",
      bandes: "Trailer", dlMp4: "Scarica (MP4, 31 MB)", verticaux: "Formato verticale per i social network:",
      autres: "I trailer nelle altre lingue:",
      capturesTitre: "Schermate del gioco", capturesNote: "Fate clic su una schermata per aprirla in alta definizione.",
      logosTitre: "Loghi, badge e locandine", contactTitre: "Contatti e social", siteWeb: "Sito web", mail: "E-mail",
      l1: "Logo Mimoria", l2: "Logo LEIA", l3: "Badge Google Play", l4: "Badge App Store", l5: "Badge Steam (presto)", l6: "Badge PEGI 3",
      l7: "Illustrazione principale", l8: "Locandina di uscita (data, PEGI, store)", ko: "KB", mo: "MB",
      essaiTitre: "Prova il gioco", essaiIntro: "Gioca alla Preistoria di Mimoria direttamente nel browser, senza installare nulla.",
      essaiLancer: "▶ Avvia la prova", essaiPleinEcran: "Schermo intero", essaiOnglet: "Apri in una nuova scheda",
      essaiQuitter: "✕ Esci dalla prova", essaiNote: "La partita di prova non viene salvata e termina con la Preistoria. Primo caricamento: circa 20 MB.",
      copyright: "© LEIA · Mimoria è un marchio registrato.",
      c: ["Il Corsicadex completo", "L'incontro con un personaggio", "Una sfida di lingua", "La mappa delle regioni", "Il gioco di carte",
          "L'arrivo in un'epoca", "Una lettura storica", "Un tesoro riportato alla luce", "Il campo di scavo", "Il reclutamento di una squadra",
          "Una domanda di cultura", "Tre stelle su tre", "La carta vinta", "Il Corsicadex per categorie", "Il vocabolario spiegato",
          "Una lettura ingrandita", "La Dama di Bonifaziu", "La carta d'identità", "La carta di una sfida di lingua", "Una seconda formulazione",
          "Una spedizione in corso", "Una trappola tesa", "L'Orcu", "Il microfono ascolta", "La risposta convalidata",
          "La Morra", "Una bustina aperta", "La collezione del Trema", "Un duellante del Trema", "Il leone di Roccapina",
          "Ci si dà un nome", "Il negozio del Trema", "Una lettura svelata", "Il campo di scavo, Preistoria", "Il campo di scavo, Antichità",
          "Il campo di scavo, Medioevo", "Le dieci epoche"]
    },
    es: {
      title: "Mimoria — Sala de prensa",
      desc: "Sala de prensa de Mimoria, juego educativo sobre la lengua, la historia y la cultura corsas. Dosier de prensa, tráileres y capturas.",
      h2: "Sala de prensa", sortie: "Lanzamiento el 8 de diciembre de 2026",
      intro: "Mimoria es un juego educativo para niños de 8 a 12 años que da a conocer la lengua, la historia y la cultura corsas, desde la Prehistoria hasta hoy.",
      gpAlt: "Disponible en Google Play", asAlt: "Descárgalo en el App Store", steamAlt: "Próximamente en Steam (principios de 2027)", keyartAlt: "Cartel de Mimoria",
      telecharger: "Descargas", pdf: "Dosier de prensa (PDF)", pdfInfo: "Versión para pantalla · 14 MB", pdfInfoFr: "Versión en francés · 19 MB",
      captures: "Todas las capturas", capturesInfo: "37 imágenes en alta definición · ZIP 62 MB",
      logosLien: "Logotipos, insignias y carteles", logosLienInfo: "Archivos individuales, más abajo",
      pc: "Versión de prensa para PC (Windows)", pcInfo: "Instalador · 294 MB · se activa con su clave de prensa personal",
      bandes: "Tráileres", dlMp4: "Descargar (MP4, 31 MB)", verticaux: "Formato vertical para redes sociales:",
      autres: "Los tráileres en otros idiomas:",
      capturesTitre: "Capturas del juego", capturesNote: "Haga clic en una captura para abrirla en alta definición.",
      logosTitre: "Logotipos, insignias y carteles", contactTitre: "Contacto y redes sociales", siteWeb: "Sitio web", mail: "Correo electrónico",
      l1: "Logotipo de Mimoria", l2: "Logotipo de LEIA", l3: "Insignia de Google Play", l4: "Insignia del App Store", l5: "Insignia de Steam (próximamente)", l6: "Insignia PEGI 3",
      l7: "Ilustración principal", l8: "Cartel de lanzamiento (fecha, PEGI, tiendas)", ko: "KB", mo: "MB",
      essaiTitre: "Prueba el juego", essaiIntro: "Juega a la Prehistoria de Mimoria directamente en tu navegador, sin instalar nada.",
      essaiLancer: "▶ Iniciar la prueba", essaiPleinEcran: "Pantalla completa", essaiOnglet: "Abrir en una pestaña nueva",
      essaiQuitter: "✕ Salir de la prueba", essaiNote: "La partida de prueba no se guarda y termina con la Prehistoria. Primera carga: unos 20 MB.",
      copyright: "© LEIA · Mimoria es una marca registrada.",
      c: ["El Corsicadex completo", "Un encuentro con un personaje", "Un desafío de lengua", "El mapa de las regiones", "El juego de cartas",
          "La llegada a una época", "Una lectura histórica", "Un tesoro desenterrado", "El yacimiento", "El reclutamiento de un equipo",
          "Una pregunta de cultura", "Tres estrellas de tres", "La carta ganada", "El Corsicadex por categorías", "El vocabulario explicado",
          "Una lectura ampliada", "La Dama de Bonifaziu", "La ficha de identidad", "La carta de un desafío de lengua", "Una segunda formulación",
          "Una expedición en curso", "Una trampa tendida", "L'Orcu", "El micrófono escucha", "La respuesta validada",
          "La Morra", "Un sobre abierto", "La colección del Trema", "Un duelista del Trema", "El león de Roccapina",
          "Uno se pone un nombre", "La tienda del Trema", "Una lectura revelada", "El yacimiento, Prehistoria", "El yacimiento, Antigüedad",
          "El yacimiento, Edad Media", "Las diez épocas"]
    },
    de: {
      title: "Mimoria — Pressebereich",
      desc: "Pressebereich von Mimoria, einem Lernspiel über die korsische Sprache, Geschichte und Kultur. Pressemappe, Trailer und Screenshots.",
      h2: "Pressebereich", sortie: "Erscheint am 8. Dezember 2026",
      intro: "Mimoria ist ein Lernspiel für 8- bis 12-Jährige, das die korsische Sprache, Geschichte und Kultur von der Vorgeschichte bis heute entdecken lässt.",
      gpAlt: "Jetzt bei Google Play", asAlt: "Laden im App Store", steamAlt: "Bald auf Steam (Anfang 2027)", keyartAlt: "Mimoria-Plakat",
      telecharger: "Downloads", pdf: "Pressemappe (PDF)", pdfInfo: "Bildschirmversion · 14 MB", pdfInfoFr: "Französische Fassung · 19 MB",
      captures: "Alle Screenshots", capturesInfo: "37 Bilder in hoher Auflösung · ZIP 62 MB",
      logosLien: "Logos, Badges und Plakate", logosLienInfo: "Einzeldateien, weiter unten",
      pc: "Presseversion für PC (Windows)", pcInfo: "Installationsprogramm · 294 MB · wird mit Ihrem persönlichen Presseschlüssel aktiviert",
      bandes: "Trailer", dlMp4: "Herunterladen (MP4, 31 MB)", verticaux: "Hochformat für soziale Netzwerke:",
      autres: "Die Trailer in anderen Sprachen:",
      capturesTitre: "Screenshots aus dem Spiel", capturesNote: "Klicken Sie auf einen Screenshot, um ihn in hoher Auflösung zu öffnen.",
      logosTitre: "Logos, Badges und Plakate", contactTitre: "Kontakt und soziale Netzwerke", siteWeb: "Website", mail: "E-Mail",
      l1: "Mimoria-Logo", l2: "LEIA-Logo", l3: "Google-Play-Badge", l4: "App-Store-Badge", l5: "Steam-Badge (bald)", l6: "PEGI-3-Badge",
      l7: "Key Art", l8: "Release-Plakat (Datum, PEGI, Stores)", ko: "KB", mo: "MB",
      essaiTitre: "Spiel ausprobieren", essaiIntro: "Spiele die Urgeschichte von Mimoria direkt im Browser – ganz ohne Installation.",
      essaiLancer: "▶ Testversion starten", essaiPleinEcran: "Vollbild", essaiOnglet: "In neuem Tab öffnen",
      essaiQuitter: "✕ Testversion beenden", essaiNote: "Die Testpartie wird nicht gespeichert und endet mit der Urgeschichte. Erster Ladevorgang: etwa 20 MB.",
      copyright: "© LEIA · Mimoria ist eine eingetragene Marke.",
      c: ["Der vollständige Corsicadex", "Begegnung mit einer Figur", "Eine Sprach-Herausforderung", "Die Karte der Regionen", "Das Kartenspiel",
          "Ankunft in einer Epoche", "Ein historischer Lesetext", "Ein ausgegrabener Schatz", "Die Ausgrabungsstätte", "Ein Team anwerben",
          "Eine Kulturfrage", "Drei von drei Sternen", "Die gewonnene Karte", "Der Corsicadex nach Kategorien", "Der Wortschatz erklärt",
          "Ein vergrößerter Lesetext", "Die Dame von Bonifaziu", "Der Steckbrief", "Die Karte einer Sprach-Herausforderung", "Eine zweite Formulierung",
          "Eine laufende Expedition", "Eine gestellte Falle", "L'Orcu", "Das Mikrofon hört zu", "Die bestätigte Antwort",
          "La Morra", "Ein geöffnetes Kartenpäckchen", "Die Trema-Sammlung", "Ein Trema-Duellant", "Der Löwe von Roccapina",
          "Man gibt sich einen Namen", "Der Trema-Laden", "Ein enthüllter Lesetext", "Die Ausgrabungsstätte, Vorgeschichte", "Die Ausgrabungsstätte, Antike",
          "Die Ausgrabungsstätte, Mittelalter", "Die zehn Epochen"]
    }
  };

  function choisir() {
    var p = new URLSearchParams(location.search).get("lang");
    if (p && T[p]) return p;
    try { var m = localStorage.getItem("mimoria-presse-lang"); if (m && T[m]) return m; } catch (e) {}
    var nav = (navigator.languages || [navigator.language || "fr"]);
    for (var i = 0; i < nav.length; i++) {
      var c = String(nav[i]).slice(0, 2).toLowerCase();
      if (T[c]) return c;
    }
    return "fr";
  }

  function appliquer(lang) {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    var md = document.querySelector('meta[name="description"]'); if (md) md.content = t.desc;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (/^c\d\d$/.test(k)) el.textContent = t.c[parseInt(k.slice(1), 10) - 1];
      else if (t[k] != null) el.textContent = t[k];
    });
    document.querySelectorAll("[data-alt]").forEach(function (el) {
      var k = el.getAttribute("data-alt");
      if (/^c\d\d$/.test(k)) el.alt = "Mimoria — " + t.c[parseInt(k.slice(1), 10) - 1];
      else if (t[k] != null) el.alt = t[k];
    });
    // PDF : celui de la langue s'il existe, sinon la version française.
    var a = document.getElementById("mp-pdf");
    a.href = PDF[lang] || PDF.fr;
    document.getElementById("mp-pdf-info").textContent = PDF[lang] ? t.pdfInfo : t.pdfInfoFr;
    // Vidéos de la langue choisie.
    var s = SLUG[lang];
    [["mp-v16", "mp-d16", "16x9"], ["mp-v9", "mp-d9", "9x16"]].forEach(function (v) {
      var url = "videos/mimoria-bande-annonce-" + s + "-" + v[2] + ".mp4";
      var vid = document.getElementById(v[0]);
      if (vid.getAttribute("src") !== url) { vid.pause(); vid.setAttribute("src", url); vid.load(); }
      document.getElementById(v[1]).href = url;
    });
    document.querySelectorAll(".mp-nom-langue").forEach(function (el) { el.textContent = NOMS[lang]; });
    // Les autres langues : liens de téléchargement directs.
    var ul = document.getElementById("mp-autres");
    ul.innerHTML = "";
    LANGUES.forEach(function (l) {
      if (l === lang) return;
      var li = document.createElement("li");
      var b = document.createElement("strong"); b.textContent = NOMS[l]; li.appendChild(b);
      ["16x9", "9x16"].forEach(function (f) {
        li.appendChild(document.createTextNode(" · "));
        var x = document.createElement("a");
        x.href = "videos/mimoria-bande-annonce-" + SLUG[l] + "-" + f + ".mp4";
        x.setAttribute("download", "");
        x.textContent = f.replace("x", ":") + " (MP4, 31 " + t.mo + ")";
        li.appendChild(x);
      });
      ul.appendChild(li);
    });
    document.querySelectorAll(".mp-langues button").forEach(function (b) {
      var actif = b.getAttribute("data-lang") === lang;
      b.classList.toggle("actif", actif);
      b.setAttribute("aria-pressed", actif ? "true" : "false");
    });
    try { localStorage.setItem("mimoria-presse-lang", lang); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set("lang", lang);
    history.replaceState(null, "", u.pathname + u.search + u.hash);
  }

  document.querySelectorAll(".mp-langues button").forEach(function (b) {
    b.addEventListener("click", function () { appliquer(b.getAttribute("data-lang")); });
  });
  appliquer(choisir());
})();
