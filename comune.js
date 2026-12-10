// Rete di nodi come nella locandina (sempre uguale a ogni apertura) e menù su telefono.
(function () {
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const p = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 8; x++) p.push([x * 190 - 30 + r() * 140, y * 190 - 30 + r() * 140]);
  let linee = "", nodi = "";
  p.forEach((a, i) => {
    p.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 260 && r() < 0.6)
        linee += `M${a[0] | 0} ${a[1] | 0}L${b[0] | 0} ${b[1] | 0}`;
    });
    if (r() < 0.7) nodi += `<circle cx="${a[0] | 0}" cy="${a[1] | 0}" r="${(4 + r() * 14) | 0}" fill="#bfe6ff" opacity=".22"/>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><path d="${linee}" stroke="#5fe0ee" stroke-width="1.6" opacity=".28" fill="none"/>${nodi}</svg>`;
  document.documentElement.style.setProperty("--rete", `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);

  const b = document.getElementById("apri-menu");
  if (!b) return;
  const nav = document.querySelector("nav");
  const chiudi = () => { nav.classList.remove("aperto"); b.setAttribute("aria-expanded", "false"); };
  b.onclick = () => b.setAttribute("aria-expanded", nav.classList.toggle("aperto"));
  nav.onclick = chiudi;
  document.addEventListener("keydown", e => e.key === "Escape" && chiudi());
})();
