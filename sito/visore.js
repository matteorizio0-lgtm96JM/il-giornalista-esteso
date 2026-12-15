// Visualizzatore: la presentazione del corso più i file aggiunti nella cartella slide/.
(function () {
  const $ = id => document.getElementById(id);
  const palco = $("palco");
  const mazzi = [{ titolo: "Il giornalista esteso", file: "il-giornalista-esteso.pdf", interne: true }]
    .concat(window.ELENCO_SLIDE || []);
  let n = 0, mazzo = mazzi[0];

  function adatta() {
    const s = palco.querySelector(".slide");
    if (s) s.style.transform = `scale(${palco.clientWidth / 1280})`;
  }
  function mostra(i) {
    n = Math.max(0, Math.min(SLIDE.length - 1, i));
    palco.innerHTML = SLIDE[n];
    $("conta").textContent = `${n + 1} / ${SLIDE.length}`;
    adatta();
  }
  function scegli(i) {
    mazzo = mazzi[i];
    const url = "slide/" + encodeURIComponent(mazzo.file) + (mazzo.interne ? "?v=202612151512" : "");
    const pdf = /\.pdf$/i.test(mazzo.file);
    $("scarica").href = url;
    $("scarica").textContent = pdf ? "Scarica il PDF" : "Scarica il file";
    $("frecce").hidden = !mazzo.interne;
    [...$("scelta").children].forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    if (mazzo.interne) return mostra(0);
    // I telefoni spesso non mostrano un PDF dentro la pagina: lì si apre a tutto schermo.
    if (pdf && matchMedia("(pointer:fine)").matches) palco.innerHTML = `<iframe src="${url}" title="Slide"></iframe>`;
    else palco.innerHTML = `<div style="display:grid;place-items:center;height:100%;text-align:center;padding:16px">${pdf
      ? `<a class="tasto" href="${url}" target="_blank">Apri le slide</a>`
      : "Questo formato non si può vedere nella pagina: scaricalo."}</div>`;
  }

  if (mazzi.length > 1) mazzi.forEach((m, i) => {
    const b = document.createElement("button");
    b.textContent = m.titolo;
    b.onclick = () => scegli(i);
    $("scelta").append(b);
  });
  $("prima").onclick = () => mostra(n - 1);
  $("dopo").onclick = () => mostra(n + 1);
  $("intero").onclick = () => document.fullscreenElement ? document.exitFullscreen() : $("visore").requestFullscreen();
  if (!$("visore").requestFullscreen) $("intero").hidden = true;
  document.addEventListener("keydown", e => {
    if (!mazzo.interne) return;
    if (e.key === "ArrowRight") mostra(n + 1);
    if (e.key === "ArrowLeft") mostra(n - 1);
  });
  let x = null;
  palco.addEventListener("touchstart", e => x = e.touches[0].clientX, { passive: true });
  palco.addEventListener("touchend", e => {
    const d = e.changedTouches[0].clientX - x;
    if (mazzo.interne && Math.abs(d) > 40) mostra(n + (d < 0 ? 1 : -1));
  });
  new ResizeObserver(adatta).observe(palco);
  scegli(0);
})();
