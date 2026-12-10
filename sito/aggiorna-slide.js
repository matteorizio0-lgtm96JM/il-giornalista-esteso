// Legge la cartella slide/ e aggiorna l'elenco mostrato nel sito.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "slide");
const elenco = fs.readdirSync(dir)
  .filter(f => /\.(pdf|pptx?|key|odp)$/i.test(f) && f !== "il-giornalista-esteso.pdf")
  .sort((a, b) => a.localeCompare(b, "it", { numeric: true }))
  .map(file => ({ file, titolo: file.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() }));
fs.writeFileSync(path.join(dir, "elenco.js"), "window.ELENCO_SLIDE = " + JSON.stringify(elenco, null, 2) + ";\n");
console.log(elenco.length ? "Slide aggiunte al sito:\n- " + elenco.map(e => e.titolo).join("\n- ") : "Nessun file aggiuntivo nella cartella slide.");
