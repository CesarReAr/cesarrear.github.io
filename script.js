const d = PORTFOLIO;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Hero
const iniciales = d.nombre.split(" ").map((p) => p[0]).join("");
$("logo").textContent = iniciales + ".";
$("nombre").textContent = d.nombre;
$("rol").textContent = d.rol;
$("intro").textContent = d.intro;
$("disponible").textContent = d.disponible ? "Abierto a nuevas oportunidades" : d.ubicacion;
document.title = `${d.nombre} · Portfolio`;

// Foto (si no carga, salen las iniciales)
const ponerIniciales = () => ($("foto").innerHTML = `<span class="iniciales">${esc(iniciales)}</span>`);
if (d.foto) {
  const img = new Image();
  img.alt = d.nombre;
  img.onerror = ponerIniciales;
  img.src = d.foto;
  $("foto").appendChild(img);
} else {
  ponerIniciales();
}

// Sobre mí
$("sobre-texto").innerHTML = d.sobreMi.map((p) => `<p>${esc(p)}</p>`).join("");
$("cifras").innerHTML = d.cifras
  .map((c) => `<div class="cifra"><strong>${esc(c.valor)}</strong><span>${esc(c.texto)}</span></div>`)
  .join("");

// Experiencia
$("timeline").innerHTML = d.experiencia
  .map(
    (e) => `<li>
      <div class="periodo">${esc(e.periodo)}</div>
      <div>
        <h3>${esc(e.puesto)}</h3>
        <div class="empresa">${esc(e.empresa)}</div>
        <p>${esc(e.descripcion)}</p>
      </div>
    </li>`
  )
  .join("");

$("formacion").innerHTML = (d.formacion || []).map((f) => `<li>${esc(f)}</li>`).join("");

// Proyectos
$("proyectos-grid").innerHTML = d.proyectos
  .map(
    (p, i) => `<article class="card" data-categoria="${esc(p.categoria || "")}">
      <div class="cabecera">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        ${p.estado ? `<span class="estado">${esc(p.estado)}</span>` : ""}
      </div>
      ${p.imagen ? `<img class="imagen" src="${esc(p.imagen)}" alt="">` : ""}
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.descripcion)}</p>
      <div class="tags">${p.etiquetas.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${p.enlace ? `<a class="ver" href="${esc(p.enlace)}" target="_blank" rel="noopener">Ver proyecto →</a>` : ""}
    </article>`
  )
  .join("");

// Filtros de proyectos
const categorias = ["Todos", ...new Set(d.proyectos.map((p) => p.categoria).filter(Boolean))];
$("filtros").innerHTML = categorias
  .map((c, i) => `<button class="filtro${i === 0 ? " activo" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
  .join("");
$("filtros").addEventListener("click", (e) => {
  const boton = e.target.closest(".filtro");
  if (!boton) return;
  document.querySelectorAll(".filtro").forEach((b) => b.classList.toggle("activo", b === boton));
  const cat = boton.dataset.cat;
  document.querySelectorAll(".card").forEach((card) => {
    card.hidden = cat !== "Todos" && card.dataset.categoria !== cat;
  });
});

// Habilidades
$("skills").innerHTML = Object.entries(d.habilidades)
  .map(([grupo, items]) => `<div><h3>${esc(grupo)}</h3><ul>${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`)
  .join("");

// Contacto
$("email").textContent = d.email;
$("email").href = `mailto:${d.email}`;
$("redes").innerHTML = d.redes
  .map((r) => `<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)}</a>`)
  .join("");
$("footer").textContent = `© ${new Date().getFullYear()} ${d.nombre}`;

// Tema claro / oscuro
const root = document.documentElement;
try {
  const guardado = localStorage.getItem("tema");
  if (guardado) root.dataset.theme = guardado;
} catch {}
$("tema").addEventListener("click", () => {
  const oscuroActual =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = oscuroActual ? "light" : "dark";
  try { localStorage.setItem("tema", root.dataset.theme); } catch {}
});

// Animación al hacer scroll
const obs = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("visible"), obs.unobserve(e.target))),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
