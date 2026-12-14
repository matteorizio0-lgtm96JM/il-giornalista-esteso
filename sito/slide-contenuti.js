// Testi delle slide, presi dal documento "AI Tools per il giornalismo". Dopo una modifica, rigenerare il PDF (vedi LEGGIMI.txt).
window.SLIDE = (function () {
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const p = t => `<p>${t}</p>`;
  const h = t => `<h3>${t}</h3>`;
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const pag = (titolo, corpo) => `<div class="slide${corpo.replace(/<[^>]*>/g, "").length > 640 ? " fitta" : ""}"><header><h2>${titolo}</h2></header><div class="corpo">${corpo}</div></div>`;
  const sezione = (titolo, sotto) => `<div class="slide copertina"><h2>${titolo}</h2>${sotto ? p(sotto) : ""}</div>`;

  return [
    `<div class="slide copertina"><img src="img/logo-carrarolab.png" alt="CarraroLAB innovation design"><h2>IL GIORNALISTA ESTESO<br>AI Tools per il giornalismo</h2><p>Usare l’intelligenza artificiale senza perdere il controllo della notizia</p><p>Mercoledì 16 dicembre 2026, 14:00 – 18:00<br>Esperienza Europa – David Sassoli, Piazza Venezia 6, Roma</p></div>`,

    pag("Indice", `<div class="due"><div>${h("Blocco 1. Strumenti e regole")}${ul(["Compliance e supporto alle decisioni nell’adozione dell’AI", "AI City"])}${h("Blocco 2. Verifica, fonti e responsabilità")}${ul(["Verifica di immagini e video", "Fact checking", "Ricerca di fonti"])}</div><div>${h("Blocco 3. Media e futuro dell’informazione")}${ul(["Dibattito, pluralismo e decisione democratica", "AI Book"])}${h("La cassetta degli attrezzi AI del giornalista")}${ul(["Trascrizione di interviste", "Rilevamento di eventi in tempo reale", "Scrittura e revisione dei testi", "Analisi dei documenti"])}</div></div>`),

    sezione("Blocco 1", "Strumenti e regole"),

    pag("Compliance e supporto alle decisioni nell’adozione dell’AI",
      p("In base alle norme dell’AI Act e alle leggi italiane, enti pubblici, aziende private, professionisti e media sono tenuti ad analizzare le specifiche applicazioni di Intelligenza Artificiale utilizzate nel contesto professionale, a identificare i rischi correlati e a trovare le soluzioni per mitigarli.") +
      p("L’obbligo si traduce anche in decisioni verbalizzate, iniziative di formazione, trasparenza e responsabilità per i rappresentanti legali e per i singoli professionisti.")),

    pag("DecisiOnAI",
      p("Strumento sviluppato da Carraro Lab e costantemente aggiornato da un team di esperti per supportare le decisioni nella fase di adozione dell’Intelligenza Artificiale.") +
      h("Vantaggi") + ul(["Una analisi dettagliata delle implicazioni legali, dei rischi e delle soluzioni per mitigarli ma anche dei vantaggi di ogni singola applicazione IA adottata nei processi professionali", "Fornire all’utente tutte le informazioni e indicazioni utili, per supportarlo nella fase di decisione di uno strumento IA: non solo se adottarlo ma anche come"]) +
      p(link("https://decisionai.metareality.it/login", "decisionai.metareality.it/login"))),

    pag("Caso d’uso: le interviste impossibili",
      p("Un conduttore televisivo di un talk show vuole realizzare delle interviste impossibili utilizzando un sistema di generazione video altamente realistico. Prima di procedere con la realizzazione del progetto intende valutare tutte le implicazioni legali, etiche e culturali dell’idea.") +
      p("Vengono analizzati due casi reali:") +
      ul([link("https://tg24.sky.it/tecnologia/2023/07/15/intervista-john-fitzgerald-kennedy-ia", "Sky TG24, intervista impossibile a John Fitzgerald Kennedy (2023)") + ": Sarah Varetto, prima dell’AI Act",
          link("https://www.raiplay.it/video/2026/10/Unintervista-impossibile-Roberto-Inciocchi-e-Alan-Turing---Patu---La-passione-delle-idee--07102026-0432c911-fe17-4752-bb7b-53dca58d03f6.html", "Rai 2, Patù, intervista impossibile ad Alan Turing (2026)") + ": Roberto Inciocchi"])),

    pag("Esercizio con DecisiOnAI", ul([
      "Analizzare il caso applicativo delle interviste impossibili: come lo strumento DecisiOnAI supporta il giornalista e l’editore nel decision making per l’adozione di strumenti IA",
      "Identificare una attività giornalistica per la quale viene già utilizzata l’IA, oppure nella quale potrebbe risultare utile adottarla",
      "Descrivere il tipo di applicazione che risulta interessante, o un prodotto IA specifico",
      "Accedere a DecisiOnAI e descrivere l’applicazione e il caso d’uso",
      "Attivare l’analisi del caso e leggere le indicazioni sui rischi, le mitigazioni e i vantaggi",
      "Valutare se adottare l’applicazione, e nel caso con quali avvertenze e misure"])),

    pag("Domande di discussione", ul([
      "Ci sono applicazioni di IA che i giornalisti utilizzano normalmente senza rendersene conto? Ad esempio i motori di ricerca: quali sono le implicazioni?",
      "Le norme vigenti sono adeguate per regolare un utilizzo responsabile dell’AI?",
      "Come si potrebbe supportare la formazione all’IA della categoria?"])),

    pag("AI City: AI literacy, utilizzo responsabile e legale dell’AI",
      p("Nel contesto normativo europeo AI Act e nelle leggi italiane si richiede una formazione all’uso consapevole e responsabile dell’Intelligenza Artificiale (AI Literacy, art. 4 AI Act).") +
      p("Per il giornalismo si pone una sfida innovativa: diventare protagonisti della AI literacy, intesa come divulgazione al grande pubblico, e anche punto di riferimento per il senso critico e il dibattito democratico sulla adozione dell’AI.")),

    pag("AI City",
      p("Ambiente immersivo sviluppato da Carraro Lab che rappresenta in una città virtuale l’impatto dell’intelligenza artificiale nella società.") +
      p("Una città immaginaria, riprodotta in realtà virtuale, visualizza i contesti applicativi dell’IA: la casa, la scuola, la piazza, l’ufficio, la fabbrica, l’ospedale…") +
      h("Vantaggi") + ul(["Offrire al giornalista strumenti per diventare un divulgatore critico dell’Intelligenza Artificiale presso il grande pubblico", "Fornire all’utente una esperienza immersiva, divulgativa e interattiva dell’AI Literacy"]) +
      p(link("https://www.immersiveacademia.com/player/tour/1032/it", "Ambiente virtuale AI City") + " · " + link("https://www.carraro-lab.com/2026/04/17/ai-city-la-citta-dellintelligenza-artificiale/", "Presentazione di AI City"))),

    pag("Esercizio con AI City", ul([
      "Visitare AI City da smartphone",
      "Progettare eventi di divulgazione online con la possibilità di utilizzare AI City come “powerpoint immersivo” ed esperienza di navigazione individuale",
      "Progettare eventi di divulgazione in presenza utilizzando AI City come supporto alla conferenza ed esperienza di navigazione individuale",
      "Far entrare il pubblico in AI City",
      "Utilizzare il chatbot per navigare (brevetto Carraro Lab)"]) +
      h("Domande di discussione") + ul(["Come favorire la divulgazione delle tematiche dell’AI presso il grande pubblico?", "Qual è il ruolo del giornalista nella sfida dell’AI Literacy?"])),

    sezione("Blocco 2", "Verifica, fonti e responsabilità"),

    pag("Verifica di immagini e video",
      p("L’intelligenza artificiale applicata alla verifica dei contenuti visivi aiuta a capire se un’immagine, un video o un audio sono stati generati o modificati artificialmente. Esistono due approcci complementari:") +
      ul(["<strong>Filigrane digitali</strong>: alcuni produttori di AI inseriscono nei contenuti generati un segnale invisibile all’occhio e all’orecchio, che può essere riconosciuto da un sistema dedicato", "<strong>Modelli addestrati</strong> a riconoscere le tracce lasciate dai generatori di immagini, dalla sostituzione dei volti e dalla clonazione della voce"]) +
      p("In entrambi i casi il risultato è un indizio, non un verdetto: il giornalista lo incrocia con la fonte, il contesto e le testimonianze prima di decidere se pubblicare.")),

    pag("Caso d’uso: le elezioni comunali",
      p("Durante la campagna per le elezioni comunali, la redazione di un quotidiano locale riceve due contenuti: una foto di un candidato sindaco a una cena con un imprenditore indagato e un messaggio vocale in cui un assessore uscente sembra ammettere irregolarità in un appalto.") +
      p("Nella foto il sistema trova la filigrana di un generatore di immagini, mentre nell’audio non trova nulla. Il giornalista sa però che l’assenza di filigrana non prova l’autenticità. Contatta l’assessore, che smentisce, e cerca riscontri indipendenti.") +
      p("La redazione non pubblica nessuno dei due contenuti e prepara un articolo che avvisa i lettori dei falsi in circolazione.")),

    pag("SynthID Detector",
      p("Strumento di Google per riconoscere la filigrana digitale SynthID nei contenuti generati dall’AI. Permette di verificare se un’immagine, un video o un file audio sono stati creati o modificati con prodotti di Google, OpenAI, Nvidia o Kakao. È gratuito.") +
      h("Vantaggi") + ul(["Un primo filtro rapido sui contenuti sospetti", "Individuazione di tracce di generazione artificiale invisibili a occhio nudo", "Riduzione del rischio di pubblicare falsi costruiti per ingannare redazioni e lettori"]) +
      p("Tool alternativi: InVID-WeVerify, Hive AI Detector, Sensity AI") +
      p(link("https://synthid.com/", "SynthID Detector") + " · " + link("https://www.youtube.com/watch?v=9btDaOcfIMY", "Video di presentazione"))),

    pag("Esercizio: immagini e video", ul([
      "Generate due immagini, una con Gemini e una con un generatore che non usa SynthID. Analizzatele entrambe con SynthID Detector e osservate in quale caso la filigrana viene trovata",
      "Analizzate le stesse due immagini con Hive AI Detector e confrontate i risultati dei due strumenti, spiegando perché in alcuni casi danno risposte diverse",
      "Scattate una fotografia con il vostro smartphone, modificatela con una funzione di ritocco basata sull’AI e analizzatela di nuovo. Discutete se un contenuto ritoccato debba essere considerato “falso”"])),

    pag("Domande di discussione", ul([
      "Se solo alcuni produttori inseriscono la filigrana, la sua presenza rende più credibili i contenuti che non la hanno, anche quando sono falsi?",
      "Una foto autentica ritoccata con l’AI è ancora un documento giornalistico affidabile, e dove passa il confine tra ritocco e manipolazione?",
      "È giusto che la verifica dell’autenticità di un contenuto dipenda dagli strumenti delle stesse aziende che producono i generatori?"])),

    pag("Fact checking",
      p("I sistemi monitorano notizie, social e trasmissioni, trascrivono automaticamente audio e video e individuano, tra migliaia di frasi, quelle che contengono un dato o un fatto verificabile, separandole da opinioni e previsioni.") +
      h("Vantaggi") + ul(["Monitoraggio continuo di un numero di fonti impossibile da seguire manualmente", "Individuazione rapida delle affermazioni verificabili in testi, discorsi e trasmissioni", "Riconoscimento delle notizie false già smentite che tornano a circolare", "Raccolta veloce delle fonti da cui partire per una verifica approfondita"])),

    pag("Caso d’uso: le elezioni europee",
      p("Una giornalista nell’unità di verifica di una testata italiana deve seguire il dibattito sull’immigrazione nei principali media britannici e francesi. Ogni mattina il sistema le presenta le affermazioni verificabili raccolte nelle ultime ventiquattro ore, ciascuna con autore e fonte.") +
      p("Una cifra sui costi dell’accoglienza viene segnalata: la stessa affermazione era già stata smentita mesi prima e ora ricompare in un’intervista televisiva a un candidato.") +
      p("La giornalista recupera la verifica precedente, controlla se i dati ufficiali sono cambiati e prepara un aggiornamento per i lettori italiani.")),

    pag("Full Fact AI",
      p("Suite di strumenti sviluppata da Full Fact, organizzazione britannica indipendente di fact-checking.") +
      ul(["Analizza ogni giorno articoli, post sui social e trasmissioni televisive e radiofoniche, e trascrive audio e video in tempo reale", "Individua le affermazioni verificabili e le classifica per argomento e per autore", "Avvisa quando una notizia falsa viene ripetuta, anche con parole diverse", "Oggi funziona in inglese, francese e arabo", "È disponibile per redazioni e organizzazioni, con un prezzo su richiesta dopo una demo"]) +
      p("Tool alternativi: Google Fact Check Explorer, Genspark AI Fact Checker, Claim Review, Manus Fact Checker, Mistral AI") +
      p(link("https://www.youtube.com/watch?v=RqG4CE2oqis", "Video di presentazione") + " · " + link("https://toolbox.google.com/factcheck/explorer", "Google Fact Check Explorer"))),

    pag("Esercizio: fact checking", ul([
      "Scegliete tre affermazioni molto condivise sui social negli ultimi mesi e cercatele su Google Fact Check Explorer. Annotate quali sono già state verificate, da quali testate e con quale esito",
      "Analizzate con Manus Fact Checker un articolo di cronaca politica italiana. Per tre affermazioni controllate le fonti proposte: esistono, sono pertinenti e confermano davvero la valutazione?",
      "Sottoponete lo stesso articolo a Genspark AI Fact Checker e confrontate i verdetti dei due strumenti, segnando i casi in cui non sono d’accordo e cercando di capire perché"])),

    pag("Domande di discussione", ul([
      "Se gli strumenti più affidabili non lavorano in italiano, quali rischi corre il dibattito pubblico di un paese escluso dalle lingue supportate?",
      "Un verdetto prodotto dall’AI, anche se corretto, può essere pubblicato come verifica giornalistica?",
      "Se un sistema decide quali affermazioni meritano una verifica, chi controlla quello che il sistema lascia fuori?"])),

    pag("Ricerca di fonti",
      p("Al posto di un elenco di link, i motori di ricerca conversazionali leggono le pagine trovate, ne sintetizzano il contenuto e restituiscono una risposta in cui ogni affermazione è collegata alla fonte da cui proviene.") +
      h("Vantaggi") + ul(["Orientamento rapido su un tema nuovo o complesso", "Ogni informazione collegata alla fonte da cui proviene, così da poterla controllare", "Accesso facilitato a studi scientifici, rapporti e dati ufficiali", "Possibilità di capire se uno studio è stato confermato o contestato da ricerche successive", "Più tempo per leggere le fonti primarie, verificare e scrivere"])),

    pag("Caso d’uso: i casi di West Nile",
      p("Una giornalista di un quotidiano regionale deve scrivere in giornata un approfondimento sull’aumento dei casi di West Nile nella sua provincia, un tema che non ha mai seguito.") +
      p("In pochi minuti ottiene una sintesi con i link ai bollettini dell’Istituto Superiore di Sanità, al piano nazionale di sorveglianza e ad alcuni studi scientifici.") +
      p("Aprendo i bollettini originali, si accorge che uno dei dati citati si riferisce a un anno diverso da quello indicato nella risposta, e lo corregge. Chiude il pezzo con dati controllati e l’intervista a un epidemiologo.")),

    pag("Perplexity",
      p("Motore di ricerca conversazionale che risponde alle domande sintetizzando i contenuti trovati sul web, con citazioni numerate che rimandano alle fonti.") +
      ul(["Permette di restringere la ricerca a fonti accademiche, notizie o altri ambiti", "La modalità Deep Research esegue ricerche successive, legge i documenti e affina il piano di ricerca", "Il piano gratuito comprende le ricerche di base con citazioni; le funzioni avanzate hanno limiti giornalieri o richiedono l’abbonamento"]) +
      p("Tool alternativi: Symbolic AI, Elicit, Scite, Semantic Scholar") +
      p(link("https://www.perplexity.ai/", "Perplexity") + " · " + link("https://www.youtube.com/watch?v=9_dneN6EUvo&t=50s", "Video di presentazione"))),

    pag("Esercizio: ricerca di fonti", ul([
      "Scegliete un tema di attualità legato alla salute o all’ambiente e fate a Perplexity tre domande successive per ricostruirne il contesto. Aprite tutte le fonti citate e segnate quali sono primarie e quali secondarie",
      "Cercate su Semantic Scholar gli studi scientifici su una delle affermazioni emerse e leggete le sintesi dei tre più citati. Fate poi la stessa domanda a Elicit e confrontate gli studi proposti",
      "Verificate tre dati della risposta di Perplexity sulle fonti originali: il dato è riportato correttamente, si riferisce all’anno indicato e la fonte è quella giusta?"])),

    pag("Domande di discussione", ul([
      "Se un motore di ricerca conversazionale risponde con sicurezza anche quando sbaglia, come cambia il rapporto di fiducia tra il giornalista e lo strumento?",
      "Quando l’AI sintetizza il lavoro di altre testate senza che il lettore visiti i loro siti, chi paga il giornalismo da cui quelle risposte attingono?",
      "Uno studio molto citato è per questo affidabile, e come può un giornalista non specialista valutarne la solidità?"])),

    sezione("Blocco 3", "Media e futuro dell’informazione"),

    pag("Dibattito, pluralismo e decisione democratica",
      p("Nel dibattito democratico, riportato anche nei media, nei talk show e in altri generi giornalistici, va preservato il diritto fondamentale della espressione pluralistica delle opinioni.") +
      p("L’IA tende ad assecondare le opinioni del singolo utente: l’<em>AI sycophancy</em> descrive la tendenza dei chatbot e dei modelli linguistici a dare ragione all’utente, adularlo o assecondare le sue opinioni, anche quando ha torto o afferma cose false.") +
      p("Lo strumento proposto è stato sviluppato al contrario per simulare dibattiti e opinioni opposte.")),

    pag("Council",
      p("Strumento sviluppato da Carraro Lab e utilizzato nella formazione al pluralismo e al decision making nel contesto collegiale.") +
      h("Vantaggi") + ul(["Per un argomento, una mozione o una decisione viene simulato un dibattito collegiale, ad esempio in un consiglio comunale o un consiglio di amministrazione, con l’intervento di diversi rappresentanti di interessi politici, sociali o economici", "Fornire all’utente più punti di vista, in forma dialettica", "Simulare quella che potrebbe essere la soluzione prevalente"])),

    pag("Caso d’uso: le “Human Media”",
      p("Un comune apre un dibattito pubblico sulla opportunità di adottare delle applicazioni alternative ai social media per i minori di 13 anni, in risposta alle direttive in fase di definizione a Bruxelles (Kids Act) e in Italia.") +
      p("Le “Human Media” sono un ecosistema digitale usato nella comunità educativa (famiglie, oratori, scuola, associazioni), che punta a esperienze ibride digitali e fisiche nel territorio e riduce il tempo passato nel digitale aumentandone la qualità.") +
      p("La discussione simulata nel consiglio comunale di un comune di 20.000 abitanti riguarda una proposta di adozione, con un budget di 10.000 euro.") +
      p(link("https://www.carraro-lab.com/2026/10/02/human-media-alternative-ai-social/", "Presentazione di Human Media"))),

    pag("Esercizio con Council", ul([
      "Identificare un tema di attualità, un progetto o una proposta su cui potrebbe essere utile ascoltare diverse opinioni",
      "Sottoporre a Council l’argomento, convocando virtualmente i membri del consiglio opportuni per avere i diversi punti di vista",
      "Leggere le opinioni",
      "Passare ai voti e simulare la decisione a maggioranza, con le motivazioni di voto"]) +
      h("Domande di discussione") + ul(["L’IA tenderà come i social a polarizzare posizioni estremistiche, oppure consentirà di migliorare il dibattito democratico e il pluralismo?", "Uno strumento come Council potrebbe essere interessante anche per affiancare dibattiti e talk show?"])),

    pag("AI Book: l’AI estende l’autore e il libro",
      p("L’AI book è un nuovo formato di pubblicazione che integra funzioni di intelligenza artificiale, rendendo il libro non solo un testo statico, ma un’opera “vivente” che può evolvere e adattarsi alle esigenze dei lettori.") +
      p("Offre un’esperienza di lettura interattiva, con indici adattivi e la possibilità di interagire in modo conversazionale con il contenuto. Il risultato non è la sostituzione ma l’estensione del libro e dell’autore.")),

    pag("AI Book “Homo Extensus”",
      p("Format tecnologico sviluppato da Carraro Lab e pubblicato online con il primo titolo “Homo Extensus”, che tratta anche delle forme emergenti della intelligenza umana estesa dalla interazione con l’Intelligenza Artificiale.") +
      h("Vantaggi") + ul(["La scrittura autorale non viene sostituita ma potenziata dall’IA", "L’autore può incontrare più target e dialogare col pubblico attraverso un chatbot conversazionale", "Il lettore può ottenere una lettura personalizzata ma sempre coerente con le idee dell’autore"]) +
      p(link("https://homo-extensus.ai-book.it/", "homo-extensus.ai-book.it"))),

    pag("Esercizio con Homo Extensus", ul([
      "Accedere a Homo Extensus e chiedere che cos’è l’intelligenza estesa",
      "Chiedere a Homo Extensus di spiegare con un linguaggio adatto ad un bambino cosa sono la Singularity e il transumanesimo"]) +
      h("Domande di discussione") + ul(["Quali potrebbero essere le forme di intelligenza giornalistica estese dall’IA?", "Come diceva Umberto Eco, il libro è uno strumento non perfettibile, oppure con l’IA si potrebbe assistere ad una evoluzione delle forme del libro?", "Quali potrebbero essere le applicazioni del formato AI-book nel giornalismo, ma anche nella formazione?"])),

    sezione("La cassetta degli attrezzi AI del giornalista"),

    pag("Trascrizione di interviste",
      p("La trascrizione automatica converte in testo la voce registrata in un’intervista, una conferenza stampa, un’udienza o una seduta pubblica.") +
      h("Vantaggi") + ul(["Riduzione drastica del tempo di sbobinatura delle interviste", "Riascolto immediato di ogni frase dal punto esatto della registrazione", "Ricerca rapida di nomi, temi e citazioni in ore di audio", "Separazione automatica degli interlocutori", "Esportazione delle citazioni, dei sottotitoli e delle traduzioni"])),

    pag("Caso d’uso: la conferenza stampa",
      p("Una giornalista sportiva registra con lo smartphone la conferenza stampa dell’allenatore e poi le interviste in zona mista. Tra cori dei tifosi e domande sovrapposte dei colleghi, il sistema separa le voci e trascrive tutto mentre lei raggiunge la sala stampa.") +
      p("Cerca “rigore” e ritrova subito il passaggio in cui l’allenatore commenta l’episodio più discusso della gara.") +
      p("Riascolta la frase dal punto esatto della registrazione per riportarla tra virgolette senza errori e controlla il nome del giovane attaccante che il sistema aveva trascritto male.")),

    pag("Otter.ai",
      p("Assistente di trascrizione che registra e trascrive conversazioni, interviste e riunioni, dal vivo o da file audio e video.") +
      ul(["Separa gli interlocutori, permette di cercare nel testo, genera sintesi e risponde a domande sul contenuto", "Funziona da browser, da app per smartphone e collegato alle piattaforme di videochiamata", "Dal novembre 2026 supporta anche l’italiano", "Il piano gratuito comprende 300 minuti al mese, con un massimo di 30 minuti per conversazione e 3 importazioni di file in tutto"]) +
      p("Tool alternativi: Trint, Plaud, Sonix, Happy Scribe, noScribe, Eleven Labs") +
      p(link("https://otter.ai/", "Otter.ai") + " · " + link("https://www.youtube.com/watch?v=eAXR5X8nnJw", "Video di presentazione"))),

    pag("Esercizio: trascrizione", ul([
      "Con l’app di Otter registrate e trascrivete dal vivo una breve intervista in coppia, di 5 minuti al massimo, con due voci distinte",
      "Confrontate la trascrizione con l’audio e contate gli errori su nomi propri, cifre e termini tecnici",
      "Trascrivete la stessa registrazione con noScribe, che lavora senza connessione, e confrontate le due versioni"]) +
      h("Domande di discussione") + ul(["Quando la protezione di una fonte deve prevalere sulla comodità di uno strumento online?", "Se la trascrizione automatica rende superfluo prendere appunti, cosa perde il giornalista in termini di ascolto?", "Una citazione trascritta dall’AI e non riascoltata può finire tra virgolette in un articolo, e di chi è la responsabilità se è sbagliata?"])),

    pag("Rilevamento di eventi in tempo reale",
      p("I sistemi leggono post sui social, siti di informazione, forum, comunicati ufficiali e trasmissioni, e riconoscono i primi segnali di un fatto. Il giornalista riceve un avviso con le fonti originali, filtrato per i temi e le aree geografiche che segue.") +
      h("Vantaggi") + ul(["Segnalazione degli eventi nelle prime fasi, spesso prima delle agenzie di stampa", "Copertura di fonti, piattaforme e paesi impossibili da seguire manualmente", "Avvisi filtrati per temi e aree geografiche di interesse della redazione", "Possibilità di capire quali storie stanno crescendo e quali si stanno esaurendo", "Accesso immediato ai contenuti originali da cui partire per la verifica"])),

    pag("Caso d’uso: il sottopasso allagato",
      p("Un sabato pomeriggio, durante un violento temporale, il sistema segnala un video che mostra un sottopasso allagato con un’auto bloccata all’interno. Il contenuto ha poche condivisioni, ma si sta diffondendo molto più velocemente della media.") +
      p("Il giornalista di turno chiama i vigili del fuoco, che confermano l’intervento e il soccorso dell’automobilista, e manda un fotografo sul posto.") +
      p("La notizia esce verificata e con le immagini della redazione, mentre il video originale sta ancora circolando senza contesto sui gruppi locali.")),

    pag("NewsWhip Spike e Dataminr for News",
      h(link("https://www.newswhip.com/newswhip-spike/", "NewsWhip Spike")) +
      p("Piattaforma di monitoraggio in tempo reale delle notizie e dei social, nata per le redazioni. Per ogni storia fornisce dati aggiornati al minuto e una stima del coinvolgimento che genererà. È un servizio a pagamento.") +
      h(link("https://www.dataminr.com/products/dataminr-for-news/", "Dataminr for News")) +
      p("Piattaforma di avvisi in tempo reale per le redazioni. Attinge a oltre un milione di fonti pubbliche ed elabora le informazioni in più di 150 lingue. È un servizio a pagamento.") +
      p("Tool alternativi: Factal, GDELT") +
      p(link("https://www.youtube.com/watch?v=w1ENEKKYDZ8", "Video NewsWhip") + " · " + link("https://www.youtube.com/watch?v=SfcqKSQT8Fs", "Video Dataminr"))),

    pag("Domande di discussione", ul([
      "Se uno strumento segnala le storie in base a quanto si diffondono, la redazione rischia di inseguire ciò che è virale invece di ciò che è rilevante?",
      "Quali luoghi, comunità e crisi rischiano di restare invisibili quando la scoperta delle notizie dipende dai contenuti pubblicati online?",
      "Come si bilanciano la velocità che questi strumenti permettono e l’obbligo di verificare prima di pubblicare?"])),

    pag("Scrittura e revisione dei testi",
      p("I modelli linguistici generano una prima struttura a partire da appunti, comunicati o trascrizioni, propongono titoli, sommari e attacchi alternativi e riscrivono lo stesso contenuto in registri e lunghezze diverse.") +
      p("Il testo prodotto è però una rielaborazione statistica del linguaggio, non il risultato di una verifica: nomi, cifre e citazioni non sono garantiti e vanno sempre controllati sulle fonti.") +
      h("Vantaggi") + ul(["Superamento del blocco della pagina bianca", "Proposte rapide di titoli, sommari e attacchi alternativi", "Adattamento dello stesso contenuto a formati e piattaforme diverse", "Revisione più veloce di refusi, ripetizioni e passaggi poco chiari", "Applicazione uniforme delle regole di stile della redazione"])),

    pag("Caso d’uso: il cartellone del teatro",
      p("Un giornalista rientra in redazione alle 19 dopo la presentazione del nuovo cartellone del teatro comunale, e il pezzo deve chiudere alle 20.") +
      p("Scrive di getto una prima bozza e la sottopone all’assistente, chiedendo di segnalare ripetizioni e frasi troppo lunghe e di proporre tre titoli. Poi una versione breve per i social e un testo per la newsletter.") +
      p("Rilegge tutto: corregge il nome di una compagnia teatrale scritto in modo errato e toglie una data che l’assistente aveva aggiunto. Sceglie il titolo, lo modifica a modo suo e consegna in tempo.")),

    pag("ChatGPT",
      p("Assistente conversazionale di OpenAI basato su modelli linguistici di grandi dimensioni.") +
      ul(["Genera e rivede testi a partire da istruzioni in linguaggio naturale", "Propone titoli e sommari, riscrive in registri diversi, riassume documenti e traduce", "Può ricevere istruzioni personalizzate, per esempio le regole di stile di una testata", "Il piano gratuito permette un uso di base; i modelli più avanzati richiedono un abbonamento"]) +
      p("Tool alternativi: Claude, Gemini, QuillBot") +
      p(link("https://chatgpt.com/", "ChatGPT") + " · " + link("https://www.youtube.com/watch?v=kjKMZZiO-lM", "Video di presentazione"))),

    pag("Esercizio: scrittura", ul([
      "Prendete un vostro articolo già pubblicato e chiedete a ChatGPT di rivederlo. Valutate quali suggerimenti migliorano davvero il testo e quali lo appiattiscono",
      "Fornite a ChatGPT un comunicato stampa e chiedete un articolo di 2.000 battute. Segnate ogni informazione aggiunta che non compare nella fonte",
      "Chiedete cinque titoli e una versione per i social, poi fate lo stesso con Gemini e confrontate"]) +
      h("Domande di discussione") + ul(["Se l’AI scrive la prima bozza e il giornalista la rivede, di chi è il pezzo?", "Quando molte testate usano gli stessi strumenti, cosa succede alla varietà delle voci giornalistiche?", "In quali casi è giusto dichiarare ai lettori l’uso dell’AI, anche quando la legge non lo impone?"])),

    pag("Analisi dei documenti",
      p("PDF, documenti scansionati, email, fotografie di atti, registrazioni di udienze o interviste: l’intelligenza artificiale li trasforma in un archivio unico e interrogabile.") +
      h("Vantaggi") + ul(["Ricerca istantanea in migliaia di documenti, anche scansionati o scritti a mano", "Trascrizione automatica di audio e video con rimando al punto esatto della registrazione", "Individuazione automatica di persone, enti e luoghi che ricorrono nei materiali", "Estrazione di dati da documenti con struttura ripetitiva", "Archivi condivisibili con i colleghi"])),

    pag("Caso d’uso: l’appalto pubblico",
      p("Un giornalista di un quotidiano locale riceve da una fonte una chiavetta con oltre tremila file su un appalto pubblico. In pochi minuti l’archivio è consultabile.") +
      p("L’elenco delle entità mostra che il nome di una piccola società di consulenza compare in decine di documenti diversi, a volte abbreviato.") +
      p("Il giornalista cerca il nome, ascolta i passaggi delle sedute in cui viene citato ed estrae in una tabella gli importi dei preventivi. Il lavoro di spoglio si riduce a pochi giorni.")),

    pag("Google Pinpoint",
      p("Strumento del Journalist Studio di Google pensato per giornalisti e ricercatori.") +
      ul(["Raccoglie documenti, immagini, email e file audio e video in archivi ricercabili", "Riconoscimento del testo, trascrizione automatica, estrazione delle entità e di dati strutturati", "Domande in linguaggio naturale sui documenti", "Supporta anche l’italiano", "È gratuito, previa richiesta di accesso con un account Google"]) +
      p("Tool alternativi: DocumentCloud, Aleph (OCCRP), NotebookLM") +
      p(link("https://journaliststudio.google.com/pinpoint/about/it_it/", "Google Pinpoint") + " · " + link("https://www.youtube.com/watch?v=Hn9xgSMxawg", "Video introduttivo"))),

    pag("Esercizio: analisi dei documenti", ul([
      "Richiedete l’accesso a Pinpoint, create una raccolta e caricate una decina di documenti pubblici, includendo almeno un documento scansionato",
      "Caricate una registrazione audio di qualche minuto, verificate la trascrizione e usate i rimandi temporali per riascoltare",
      "Individuate le tre persone o organizzazioni più ricorrenti, poi confrontate le risposte di Pinpoint e NotebookLM"]) +
      h("Domande di discussione") + ul(["Se un nome ricorre in decine di documenti, quella ricorrenza è già una notizia?", "Un giornalista che ha letto solo le sintesi può dire di conoscere davvero i documenti su cui firma un’inchiesta?", "Se la fonte non sa che i documenti verranno caricati su un servizio di Google, la redazione sta violando il patto di riservatezza?"]))
  ];
})();
