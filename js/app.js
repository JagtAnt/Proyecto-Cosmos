// js/app.js (versión actualizada)
// Maneja fetch de vistas, navegación SPA, planetas y handlers de inicio.
document.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('content');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  // Datos con curiosidades e imágenes (Wikipedia / dominios públicos)
  const planetFacts = {
    mercurio: { text: "Mercurio es el planeta más cercano al Sol y no tiene atmósfera significativa.", img: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg" },
    venus: { text: "Venus tiene una atmósfera densa y un efecto invernadero extremo; su superficie es más caliente que Mercurio.", img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg" },
    tierra: { text: "La Tierra es el único planeta conocido con vida y agua líquida en su superficie.", img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg" },
    marte: { text: "Marte tiene el monte más alto del sistema solar: Olympus Mons.", img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg" },
    jupiter: { text: "Júpiter es el planeta más masivo del sistema solar y tiene la Gran Mancha Roja, una tormenta gigante.", img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg" },
    saturno: { text: "Saturno es famoso por sus anillos compuestos por hielo y rocas.", img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg" },
    urano: { text: "Urano rota 'de lado', con un eje muy inclinado respecto a su órbita.", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg" },
    neptuno: { text: "Neptuno es un planeta gigante de gas y tiene vientos extremadamente fuertes.", img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg" }
  };

  // helpers
  function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  // Carga una vista desde /views/{name}.html
  async function loadSection(name, push = true) {
    try {
      const res = await fetch(`views/${name}.html`, {cache: "no-store"});
      if (!res.ok) throw new Error('Not found');
      const html = await res.text();
      content.innerHTML = html;
      content.classList.add('fade-in');
      content.focus();

      document.title = `Explorando el Cosmos — ${capitalize(name)}`;

      // Actualiza estado activo en navegación y aria-current
      navLinks.forEach(link => {
        const isActive = link.dataset.section === name;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      // Añade comportamientos específicos de cada vista
      attachPlanetHandlers();
      attachRandomFact(); // si la vista tiene los elementos, los enlaza
      // (otros attachers si se añaden en el futuro)

      if (push) history.pushState({section:name}, '', `#${name}`);
    } catch (err) {
      content.innerHTML = `<h2>Error</h2><p>No se pudo cargar la sección "${name}".</p>`;
      console.error('Error cargando vista:', err);
    }
  }

  // Vincula los botones de planetas para mostrar imagen y texto
  function attachPlanetHandlers() {
    const peekButtons = Array.from(document.querySelectorAll('.peek-btn'));
    const planetInfo = document.getElementById('planet-info');
    if (!peekButtons.length || !planetInfo) return;

    planetInfo.innerHTML = `<p class="kv">Selecciona un planeta para ver una curiosidad.</p>`;

    peekButtons.forEach(oldBtn => {
      // reemplazamos para evitar listeners duplicados
      const btn = oldBtn.cloneNode(true);
      oldBtn.parentNode.replaceChild(btn, oldBtn);

      btn.addEventListener('click', () => {
        const key = btn.dataset.planet;
        const planet = planetFacts[key];
        if (planet) {
          planetInfo.innerHTML = `
            <h4>${capitalize(key)}</h4>
            <figure>
              <img src="${planet.img}" alt="Imagen de ${capitalize(key)}" width="400" height="400">
              <figcaption class="kv">${planet.text}</figcaption>
            </figure>
          `;
        } else {
          planetInfo.innerHTML = `<p class="kv">Información no disponible.</p>`;
        }
      });

      btn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') btn.click(); });
    });
  }

  // --- NUEVO: Manejo global de enlaces/CTAs con data-section ---
  // Delegación de eventos: se ejecuta una vez, funciona para contenido dinámico
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-section]');
    if (!el) return;
    const section = el.dataset.section;
    const navLink = document.querySelector('.nav-link[data-section="'+section+'"]');
    if (navLink) {
      e.preventDefault();
      navLink.click();
      // foco al contenido después de una pequeña espera
      setTimeout(()=> { const c = document.getElementById('content'); if (c) c.focus(); }, 220);
    }
  });

  // --- NUEVO: attachRandomFact para el botón en Inicio ---
  function attachRandomFact() {
    const btn = document.getElementById('random-fact');
    const output = document.getElementById('fact-output');
    if (!btn || !output) return;

    // reemplazamos el nodo para evitar listeners duplicados en recargas
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    const facts = [
      "Hay más estrellas en el universo que granos de arena en todas las playas de la Tierra.",
      "La luz del Sol tarda alrededor de 8 minutos en llegar a la Tierra.",
      "La Vía Láctea (nuestra galaxia) contiene entre 100 y 400 mil millones de estrellas.",
      "La velocidad de la luz es de aproximadamente 299.792 kilómetros por segundo, por lo cual en un solo segundo, la luz podría darle casi 7 vueltas completas a la Tierra!",
      "En el espacio, no hay sonido: las ondas no se propagan sin aire.",
      "Si pudieras viajar a la velocidad de la luz, tardarías 4 años en llegar a la estrella más cercana a nuestro sol, Próxima Centauri.",
      "En el centro de casi todas las galaxias hay un agujero negro supermasivo.",
      "Algunas estrellas que vemos en el cielo ya no existen, su luz solo sigue viajando."
    ];

    newBtn.addEventListener('click', () => {
      const i = Math.floor(Math.random()*facts.length);
      output.textContent = facts[i];
    });

    newBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') newBtn.click(); });
  }

  // Navegación: clicks en nav
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      loadSection(section);
    });
    link.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') link.click(); });
  });

  // Manejo popstate
  window.addEventListener('popstate', (e) => {
    const sec = (e.state && e.state.section) || location.hash.replace('#','') || 'inicio';
    loadSection(sec, false);
  });

  // Carga inicial
  const initial = location.hash.replace('#','') || 'inicio';
  loadSection(initial, false);
});

// attachQuickFacts: anima contadores cuando la sección es visible
function attachQuickFacts(){
  const stats = Array.from(document.querySelectorAll('.stat-number'));
  if (!stats.length) return;

  // Formatea número grande a versión legible
  function fmt(n){
    if (n >= 1e12) return (n/1e12).toFixed(1) + 'T';
    if (n >= 1e9) return (n/1e9).toFixed(1) + 'B';
    if (n >= 1e6) return (n/1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n/1e3).toFixed(1) + 'k';
    return n.toString();
  }

  // anima de 0 a target en duration ms
  function animateNumber(el, target, duration=900){
    let start = 0;
    const stepTime = Math.max(20, duration / 60);
    const steps = Math.ceil(duration / stepTime);
    let currentStep = 0;
    const increment = target / steps;

    const iv = setInterval(() => {
      currentStep++;
      start += increment;
      if (currentStep >= steps){
        el.textContent = fmt(target);
        clearInterval(iv);
      } else {
        el.textContent = fmt(Math.floor(start));
      }
    }, stepTime);
  }

  // Usar IntersectionObserver para activarlo al entrar en vista
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      stats.forEach(el => {
        const target = parseInt(el.dataset.target || '0', 10);
        animateNumber(el, target, 1000);
      });
      obs.disconnect();
    });
  }, {threshold: 0.25});

  observer.observe(stats[0]); // observamos el primer stat (dispara para todos)
}

// Mejorar attachRandomFact: añadir fade y evitar duplicados
function attachRandomFact(){
  const btn = document.getElementById('random-fact');
  const output = document.getElementById('fact-output');
  if (!btn || !output) return;

  // reemplazamos para evitar listeners duplicados
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  const facts = [
    "Júpiter tiene más masa que todos los demás planetas juntos.",
    "La luz del Sol tarda ~8 minutos en llegar a la Tierra.",
    "La Vía Láctea contiene entre 100 y 400 mil millones de estrellas.",
    "Un año luz es la distancia que la luz recorre en un año (~9.46×10^12 km).",
    "Neptuno tiene los vientos más rápidos del sistema solar."
  ];

  newBtn.addEventListener('click', () => {
    const i = Math.floor(Math.random()*facts.length);
    output.classList.remove('show');
    // forzar reflow para reiniciar animación
    void output.offsetWidth;
    output.textContent = facts[i];
    output.classList.add('show');
  });

  newBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') newBtn.click(); });
}
