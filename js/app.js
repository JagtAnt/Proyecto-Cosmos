// js/app.js
document.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('content');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  // Datos con curiosidades e imágenes (Wikipedia / dominios públicos)
  const planetFacts = {
    mercurio: {
      text: "Mercurio es el planeta más cercano al Sol y no tiene atmósfera significativa.",
      img: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg"
    },
    venus: {
      text: "Venus tiene una atmósfera densa y un efecto invernadero extremo; su superficie es más caliente que Mercurio.",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg"
    },
    tierra: {
      text: "La Tierra es el único planeta conocido con vida y agua líquida en su superficie.",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
    },
    marte: {
      text: "Marte tiene el monte más alto del sistema solar: Olympus Mons.",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg"
    },
    jupiter: {
      text: "Júpiter es el planeta más masivo del sistema solar y tiene la Gran Mancha Roja, una tormenta gigante.",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg"
    },
    saturno: {
      text: "Saturno es famoso por sus anillos compuestos por hielo y rocas.",
      img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg"
    },
    urano: {
      text: "Urano rota 'de lado', con un eje muy inclinado respecto a su órbita.",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg"
    },
    neptuno: {
      text: "Neptuno es un planeta gigante de gas y tiene vientos extremadamente fuertes.",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg"
    }
  };

  // helpers
  function capitalize(s){
    if (!s) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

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

      // Si la vista tiene botones de planetas, enlaza su comportamiento
      attachPlanetHandlers();

      // Si la vista necesita otras inicializaciones, se pueden añadir aquí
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

    // Inicial: si hay un mensaje anterior, mantenerlo
    planetInfo.innerHTML = `<p class="kv">Selecciona un planeta para ver una curiosidad.</p>`;

    peekButtons.forEach(btn => {
      // Evitar duplicar listeners: clonamos el nodo y reemplazamos
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);

      newBtn.addEventListener('click', () => {
        const key = newBtn.dataset.planet;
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

      // Teclado: Enter y Space activan el botón
      newBtn.addEventListener('keyup', (e) => {
        if (e.key === 'Enter' || e.key === ' ') newBtn.click();
      });
    });
  }

  // Navegación: clicks en nav
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      loadSection(section);
    });
    link.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') link.click();
    });
  });

  // Manejo popstate
  window.addEventListener('popstate', (e) => {
    const sec = (e.state && e.state.section) || location.hash.replace('#','') || 'inicio';
    loadSection(sec, false);
  });

  // Carga inicial
  const initial = location.hash.replace('#','') || 'inicio';
  // Llamada inicial sin push
  loadSection(initial, false);
});