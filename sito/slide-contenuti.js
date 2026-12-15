// Testi delle slide. Dopo una modifica, rigenerare il PDF (vedi LEGGIMI.txt).
window.SLIDE = (function () {
  const lista = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const testa = (occhiello, titolo) => `${/^Blocco/.test(occhiello) || !occhiello ? "" : `<div class="occhiello">${occhiello}</div>`}<h2>${titolo}</h2>`;
  const grande = (occhiello, titolo, testo, extra = "") =>
    `<div class="slide grande">${/^Blocco/.test(occhiello) || !occhiello ? "" : `<div class="occhiello">${occhiello}</div>`}<h2>${titolo}</h2>${testo ? `<p>${testo}</p>` : ""}${extra}</div>`;
  const punti = (occhiello, titolo, a, nota) =>
    `<div class="slide">${testa(occhiello, titolo)}${lista(a)}${nota ? `<div class="nota">${nota}</div>` : ""}</div>`;
  const due = (occhiello, titolo, t1, a1, t2, a2, nota) =>
    `<div class="slide">${testa(occhiello, titolo)}<div class="colonne"><div class="box"><h3>${t1}</h3>${lista(a1)}</div><div class="box"><h3>${t2}</h3>${lista(a2)}</div></div>${nota ? `<div class="nota">${nota}</div>` : ""}</div>`;

  const B1 = "Strumenti e regole";
  const B2 = "Verifica, fonti e responsabilità";
  const B3 = "Media e futuro dell’informazione";
  const CA = "La cassetta degli attrezzi AI del giornalista";

  return [
    `<div class="slide grande"><img src="img/logo-carrarolab.png" alt="CarraroLAB innovation design"><h2>IL GIORNALISTA ESTESO</h2><p><strong>Usare l’intelligenza artificiale senza perdere il controllo della notizia</strong></p><div class="box">Mercoledì 16 dicembre 2026, 14:00 – 18:00<br>Esperienza Europa – David Sassoli · Piazza Venezia 6, Roma</div></div>`,

    `<div class="slide">${testa("", "Programma")}<table>
<tr><td>14:00 – 14:30</td><td>Introduzione: l’AI nel lavoro giornalistico</td></tr>
<tr><td>14:30 – 14:45</td><td>Pausa</td></tr>
<tr><td>14:45 – 15:45</td><td>Strumenti e regole</td></tr>
<tr><td>15:45 – 16:45</td><td>Verifica, fonti e responsabilità</td></tr>
<tr><td>16:45 – 17:45</td><td>Media e futuro dell’informazione</td></tr>
<tr><td>17:45 – 18:00</td><td>Debrief e conclusioni</td></tr></table></div>`,


    grande("La domanda del pomeriggio", "Dove passa il confine tra usare uno strumento e delegargli il giudizio?", "", `<div class="box">Introduzione · Francesca Pierri con Alessio Jacona</div>`),

    `<div class="slide"><div class="occhiello">Pausa · Si riparte alle 14:45</div><h2>Prepariamoci al laboratorio</h2><div class="colonne qr"><div class="box"><h3>Collegati al wi-fi</h3><ul><li>Rete: <strong>[nome rete]</strong></li><li>Password: <strong>[password]</strong></li></ul><h3>Apri la pagina degli strumenti</h3><ul><li>Inquadra il QR code</li><li>Tutti gli strumenti e i video di oggi, in ordine</li></ul></div><div class="box qrbox"><img class="qr" src="img/qr-sito.svg" alt="QR code del sito"><p>il-giornalista-esteso.metareality.it</p></div></div></div>`,

    grande("Blocco 1", "Strumenti e regole", "", `<div class="box">Con Gualtiero e Roberto Carraro</div>`),

    `<div class="slide">${testa(B1, "AI literacy, responsabilità e trasparenza")}<div class="colonne tre"><div class="box"><h3>AI literacy</h3><p>L’AI Act chiede formazione e uso consapevole, agli editori e al singolo giornalista</p></div><div class="box"><h3>Responsabilità</h3><p>Il giornalista risponde di ciò che pubblica</p></div><div class="box"><h3>Trasparenza</h3><p>Quando e quanto dichiarare l’uso dell’AI</p></div></div><div class="nota">Ci sono applicazioni di IA che i giornalisti usano senza rendersene conto, ad esempio i motori di ricerca?</div></div>`,

    due(B1, "DecisiOnAI: decidere prima di adottare",
      "A cosa serve", ["Analizza le applicazioni di AI usate nel lavoro", "Identifica i rischi e le mitigazioni secondo AI Act e leggi italiane", "Aiuta a decidere non solo se adottare uno strumento, ma anche come"],
      "Il caso: le interviste impossibili", ["<a href=\"https://tg24.sky.it/tecnologia/2023/07/15/intervista-john-fitzgerald-kennedy-ia\" target=\"_blank\" rel=\"noopener\">Sarah Varetto intervista JFK (Sky TG24, 2023, prima dell’AI Act)</a>", "<a href=\"https://www.raiplay.it/video/2026/10/Unintervista-impossibile-Roberto-Inciocchi-e-Alan-Turing---Patu---La-passione-delle-idee--07102026-0432c911-fe17-4752-bb7b-53dca58d03f6.html\" target=\"_blank\" rel=\"noopener\">Roberto Inciocchi intervista Alan Turing (Patù, Rai 2, 2026)</a>"],
      "Strumento sviluppato da Carraro LAB"),

    punti(B1, "Esercitazione: DecisiOnAI", [
      "Apri <strong>decisionai.metareality.it</strong> dal telefono",
      "Scegli un’attività del tuo lavoro in cui usi o vorresti usare l’AI",
      "Descrivi in DecisiOnAI l’applicazione e il caso d’uso",
      "Avvia l’analisi e leggi rischi, mitigazioni e vantaggi",
      "Decidi se adottarla, e con quali avvertenze"
    ], "Ci sono strumenti di AI che usiamo senza accorgercene? Le norme sono adeguate?"),

    due(B1, "AI City: l’intelligenza artificiale in una città",
      "A cosa serve", ["Una città in realtà virtuale mostra l’AI nella società: casa, scuola, piazza, ufficio, fabbrica, ospedale", "Sostiene l’AI literacy (art. 4 AI Act)", "Il giornalista diventa divulgatore critico dell’AI"],
      "Esercitazione", ["Visita AI City dallo smartphone", "Prova il chatbot di navigazione", "Immagina un evento di divulgazione, online o in presenza"],
      "Qual è il ruolo del giornalista nella sfida dell’AI literacy?"),

    grande("Blocco 2", "Verifica, fonti e responsabilità", "", `<div class="box">Il caso New York Times contro OpenAI</div>`),

    due(B2, "Verifica di immagini e video",
      "Due approcci", ["<strong>Filigrane digitali</strong>: un segnale invisibile inserito da alcuni produttori di AI", "<strong>Modelli di rilevamento</strong>: cercano le tracce di generatori, volti sostituiti e voci clonate"],
      "SynthID Detector", ["Strumento gratuito di Google", "Cerca la filigrana SynthID in immagini, video e audio", "Alternative: InVID-WeVerify, Hive AI Detector, Sensity AI"],
      "Il risultato è un indizio, non un verdetto."),

    due(B2, "Il falso alle elezioni comunali",
      "Il caso", ["In redazione arrivano la foto di un candidato sindaco e il vocale di un assessore", "Nella foto c’è la filigrana di un generatore, nell’audio nulla", "L’assenza di filigrana non prova l’autenticità: servono smentite e riscontri"],
      "Esercitazione", ["Analizza le immagini di prova con SynthID Detector o Hive", "Quali sono generate, quali vere, quali ritoccate?"],
      "Una foto vera ritoccata con l’AI è ancora un documento affidabile?"),

    due(B2, "Fact checking",
      "Cosa fa l’AI", ["Monitora notizie, social e trasmissioni", "Isola le affermazioni verificabili", "Riconosce le falsità già smentite quando tornano con parole diverse"],
      "Full Fact AI", ["Sviluppata dall’organizzazione britannica Full Fact", "Trascrive audio e video in tempo reale", "Lavora in inglese, francese e arabo", "Alternative: Google Fact Check Explorer, Genspark, Manus"],
      "Il caso: una cifra sull’accoglienza, già smentita, ricompare in un’intervista televisiva."),

    punti(B2, "Esercitazione: Fact Check Explorer", [
      "Cerca su Google Fact Check Explorer le tre affermazioni mostrate in sala",
      "Annota chi le ha verificate e con quale esito",
      "Apri le fonti: esistono, sono pertinenti, confermano il verdetto?"
    ], "Un verdetto prodotto dall’AI, anche se corretto, può essere pubblicato come verifica giornalistica?"),

    due(B2, "Ricerca di fonti",
      "Perplexity", ["Motore di ricerca conversazionale con citazioni numerate", "Si può restringere a fonti accademiche o notizie", "Alternative: Symbolic AI, Elicit, Scite, Semantic Scholar"],
      "Il caso West Nile", ["Una cronista ricostruisce in poche ore un tema mai seguito", "Aprendo i bollettini scopre un dato riferito all’anno sbagliato", "Lo corregge e intervista un epidemiologo"],
      "Verifica sempre sulla fonte originale: dato, anno, provenienza."),

    punti(B2, "La checklist minima di verifica", [
      "Da dove viene il contenuto, e chi l’ha diffuso per primo?",
      "Il rilevatore dà un indizio, non un verdetto: incrocialo con fonte e contesto",
      "Ogni fonte citata dall’AI esiste davvero? Aprila e leggila",
      "Dati, date e nomi corrispondono alla fonte originale?",
      "La notizia è già stata verificata da altri?",
      "Hai sentito direttamente le persone coinvolte?",
      "Se hai usato l’AI, sai dichiararlo e risponderne?"
    ], "Quello che firmi lo firmi tu."),

    grande("Blocco 3", "Media e futuro dell’informazione", "", `<div class="box">Introduce Giovanni De Negri · Con Gualtiero e Roberto Carraro</div>`),

    due(B3, "Council: il dibattito a più voci",
      "A cosa serve", ["L’AI tende a dare ragione all’utente (<em>AI sycophancy</em>)", "Council simula il contrario: un confronto tra posizioni diverse", "Si passa ai voti, con le motivazioni"],
      "Il caso", ["Un consiglio comunale discute le “Human Media”, alternative ai social per gli under 13", "Budget proposto: 10.000 euro"],
      "L’AI polarizzerà le posizioni o aiuterà il pluralismo?"),

    due(B3, "AI-book: il libro che si estende",
      "Homo Extensus", ["Un libro con cui si può conversare, con indici adattivi", "L’autore non è sostituito ma esteso", "La lettura è personalizzata e coerente con le sue idee"],
      "Prova", ["Chiedi: che cos’è l’intelligenza estesa?", "Fatti spiegare Singularity e transumanesimo come a un bambino"],
      "Quali forme di intelligenza giornalistica può estendere l’AI?"),

    `<div class="slide">${testa("Da portare in redazione", CA)}<table>
<tr><td>Trascrivere</td><td>Otter.ai · Trint, Plaud, Sonix, Happy Scribe, noScribe</td></tr>
<tr><td>Intercettare</td><td>NewsWhip Spike, Dataminr · Factal, GDELT</td></tr>
<tr><td>Scrivere</td><td>ChatGPT · Claude, Gemini, QuillBot</td></tr>
<tr><td>Analizzare</td><td>Google Pinpoint · DocumentCloud, Aleph, NotebookLM</td></tr></table>
</div>`,

    due(CA, "Trascrizione di interviste",
      "Otter.ai", ["Trascrive dal vivo o da file audio e video", "Separa gli interlocutori", "Cerca nomi e temi, collega ogni frase all’audio"],
      "Attenzione", ["Riascolta ogni frase prima di metterla tra virgolette", "Controlla nomi, cifre e termini tecnici", "Per fonti sensibili: noScribe lavora senza connessione"]),

    due(CA, "Eventi in tempo reale",
      "NewsWhip Spike e Dataminr", ["Segnalano le notizie quando nascono", "Filtrano per tema e area geografica", "Stimano quali storie cresceranno"],
      "Attenzione", ["L’avviso va verificato con le fonti", "La diffusione non indica la rilevanza", "Contattare le fonti prima di pubblicare"]),

    due(CA, "Scrittura e revisione",
      "ChatGPT", ["Struttura gli appunti, propone titoli e sommari", "Segnala ripetizioni e frasi troppo lunghe", "Adatta il testo a social e newsletter"],
      "Attenzione", ["Nomi, cifre e citazioni non sono garantiti", "Controlla ogni informazione assente dalla fonte", "Titolo e stile restano del giornalista"]),

    due(CA, "Analisi dei documenti",
      "Google Pinpoint", ["Rende ricercabili PDF, scansioni, email, audio", "Estrae persone, organizzazioni, luoghi", "Gratuito, su richiesta di accesso; supporta l’italiano"],
      "Attenzione", ["Una ricorrenza va verificata", "Leggere i documenti su cui si firma", "Proteggi la fonte: valuta cosa caricare online"]),

    grande("", "Debrief e conclusioni", "", `<div class="box">Con tutti i relatori · modera Francesca Pierri</div>`),

    `<div class="slide grande"><img src="img/logo-carrarolab.png" alt="CarraroLAB innovation design"><h2>Grazie!</h2><div class="grazie"><img class="qr" src="img/qr-sito.svg" alt="QR code del sito"><div><p><strong>Strumenti, video e materiali</strong><br>restano disponibili nella pagina del QR code</p><div class="box">Prima di uscire, firmate al desk all’ingresso con l’orario</div></div></div></div>`
  ];
})();
