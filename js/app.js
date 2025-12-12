// Funciones Auxiliares (Estrellas) 
function attachStarHandlers() {
  const starBtns = Array.from(document.querySelectorAll('.star-btn'));
  const starInfo = document.getElementById('star-info');
  const starInfoTop = document.getElementById('star-info-top');
  if (!starBtns.length || !starInfo || !starInfoTop) return;

  // Contenido de cada botón
  const starData = {
    curiosidades: {
      title: 'Curiosidades sobre estrellas',
      html: `<ul>
        <li>La estrella más grande conocida, UY Scuti, es más de 1,700 veces el diámetro del Sol.</li>
        <li>Las enanas rojas son el tipo de estrella más común en la Vía Láctea, pero ninguna es visible a simple vista desde la Tierra.</li>
        <li>Algunas estrellas giran tan rápido que se deforman y se vuelven achatadas en los polos.</li>
        <li>Las estrellas pueden formar sistemas dobles, triples o incluso más complejos, orbitando entre sí. Un ejemplo seria Alfa Centuri, el sistema solar mas cercano al nuestro, que está formado por dos enanas amarillas muy similares en tamaño a nuestro sol y una enana roja.</li>
        <li>La luz de algunas estrellas que vemos hoy salió de ellas hace miles o millones de años.</li>
      </ul>`
    },
    nacimiento: {
      title: '¿Cómo nacen las estrellas?',
      html: `<p>Las estrellas nacen en enormes nubes de gas y polvo llamadas nebulosas. La gravedad hace que partes de la nube se compriman y calienten, formando una protoestrella. Cuando el núcleo alcanza temperaturas de unos 10 millones de grados, los átomos de hidrógeno se fusionan para formar helio, liberando mucha energía, al comenzar la fusión nuclear, la protoestrella se convierte oficialmente en una estrella: empieza a brillar por sí misma.</p>
      <ul>
        <li>El proceso puede durar millones de años.</li>
        <li>La masa inicial determina el tipo y la vida de la estrella.</li>
        <li>Nuestro Sol nació así hace unos 4.600 millones de años, dentro de una nebulosa que también dio origen a los planetas del sistema solar.</li>
      </ul>`
    },
    muerte: {
      title: '¿Cómo mueren las estrellas?',
      html: `<p>El destino de una estrella depende de su masa:</p>
      <ul>
        <li><b>Estrellas pequeñas (como el Sol):</b> Se expanden como gigantes rojas y luego expulsan sus capas externas, dejando una enana blanca.</li>
        <li><b>Estrellas masivas:</b> Explotan en una supernova. El núcleo puede convertirse en una estrella de neutrones o, si es muy masivo, en un agujero negro.</li>
        <li>Las supernovas dispersan elementos pesados al espacio, que luego forman nuevas estrellas y planetas.</li>
      </ul>`
    },
    galaxias: {
      title: 'Curiosidades sobre galaxias',
      html: `<ul>
        <li>Se estima que hay más de 100 mil millones de galaxias en el universo observable.</li>
        <li>Algunas galaxias tienen forma de espiral, otras son elípticas o irregulares.</li>
        <li>La Vía Láctea y la galaxia de Andrómeda colisionarán en unos 4 mil millones de años.</li>
        <li>En el centro de casi todas las galaxias hay un agujero negro supermasivo.</li>
        <li>Las galaxias pueden agruparse en cúmulos y supercúmulos, formando estructuras gigantescas.</li>
      </ul>`
    }
  };

  starBtns.forEach(oldBtn => {
    const btn = oldBtn.cloneNode(true);
    oldBtn.parentNode.replaceChild(btn, oldBtn);
    btn.addEventListener('click', () => {
      const key = btn.dataset.star;
      const data = starData[key];
      if (data) {
        if (key === 'galaxias') {
          starInfo.innerHTML = `<h4 style="margin-top:0">${data.title}</h4>${data.html}`;
          starInfoTop.style.display = 'none';
          starInfo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          starInfoTop.innerHTML = `<h4 style="margin-top:0">${data.title}</h4>${data.html}`;
          starInfoTop.style.display = '';
          starInfo.innerHTML = `<p class="kv">Pulsa el botón de galaxias para ver curiosidades sobre galaxias.</p>`;
          starInfoTop.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } else {
        starInfoTop.innerHTML = `<p class="kv">Información no disponible.</p>`;
        starInfoTop.style.display = '';
      }
    });
    btn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') btn.click(); });
  });
  starInfoTop.innerHTML = '';
  starInfoTop.style.display = 'none';
  starInfo.innerHTML = `<p class="kv">Pulsa los botones para ver datos y curiosidades sobre galaxias.</p>`;
}

// --- BLOQUE PRINCIPAL ---
document.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('content');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  // Datos de Planetas
  const planetFacts = {
    mercurio: {
      name: 'Mercurio',
      img: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
      facts: ['Planeta más cercano al Sol', 'Tiene cambios de temperatura extremos: de −180°C en la noche a 430°C de día.', 'Debido a su órbita y rotación, el Sol puede parecer retroceder o “salir dos veces” en un mismo amanecer.'],
      details: { Diametro:'4,880 km²', Masa: '3.30×10^23 kg', Lunas: 0, Periodo: '88 días' }
    },
    venus: {
      name: 'Venus',
      img: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
      facts: ['Es el planeta más caliente, con temperaturas en superficie de entre 460–475°C, debido a un efecto invernadero extremo', 'Gira en sentido retrógrado (al revés respecto a la mayoría de los planetas) y muy lentamente.', 'Debido a su rotacion lenta, un día en Venus (243 días terrestres) es más largo que su año (225 días terrestres).'],
      details: { Diametro: '12,104 km²', Masa: '4.87 × 10^24 kg', Lunas: 0, Periodo: '225 días' }
    },
    tierra: {
      name: 'Tierra',
      img: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
      facts: ['Es el único planeta conocido que alberga vida y tiene agua líquida estable en la superficie.', 'Posee un campo magnético que nos protege del viento solar.', 'La atmósfera está compuesta principalmente de nitrógeno y oxígeno (lo que permite la respiración humana).'],
      details: { Diametro: '12,742 km²', Masa: '5.97 × 10^24 kg', Lunas: 1, Periodo: '365.24 días' }
    },
    marte: {
      name: 'Marte',
      img: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
      facts: ['Conocido como el planeta rojo por su polvo rico en óxido de hierro (“herrumbre”).', 'Hay evidencias de agua pasada (ríos y lagos antiguos) y agua congelada en polos y subsuelo.', 'Posee dos pequeñas lunas: Fobos y Deimos', 'Tiene el volcán más grande del sistema solar: Olympus Mons (más alto que el Monte Everest por mucho).'],
      details: { Diametro: '6,779 km²', Masa: '6.42 × 10^23 kg', Lunas: 2, Periodo: '687 días' }
    },
    jupiter: {
      name: 'Júpiter',
      img: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
      facts: ['Planeta más masivo del sistema solar', 'Posee la Gran Mancha Roja: una enorme tormenta persistente', 'Tiene decenas de lunas, siendo Io, Europa, Ganimedes y Calisto las más grandes', 'Tiene una gravedad muy fuerte, lo que hace que naturalmente atraiga muchos asteorides y cometas.', 'Al ser gasoeoso no tiene una superficie sólida como la Tierra.'],
      details: { Diametro: '139,820 km²', Masa: '1.90 × 10^27 kg', Lunas: 79, Periodo: '11.86 años' }
    },
    saturno: {
      name: 'Saturno',
      img: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg',
      facts: ['Famoso por sus anillos: billones de partículas de hielo y roca, desde polvo hasta bloques grandes.', 'De sus muchas lunas, Titán es la mayor y posee atmósfera, esta compuesta por metano y nitrógeno.', 'Encelado (otra de sus lunas) expulsa géiseres de agua desde su polo sur, lo que indica un posible indicio de un océano subterráneo.', 'Al igual que Jupiter, es un gigante gaseoso sin superficie sólida.'],
      details: { Diametro: '116,460 km²', Masa: '5.68 × 10^26 kg', Lunas: 82, Periodo: '29.45 años' }
    },
    urano: {
      name: 'Urano',
      img: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
      facts: ["Su color azulado-verdoso se debe al metano en la atmósfera, que absorbe rojo.", 'Es un gigante helado con temperaturas muy frías', 'Posee anillos y varias lunas pequeñas', 'Es un gigante helado (compuesto de agua, amoníaco y metano “congelados” mezclados con gas).', 'Gira de lado: su eje está inclinado 98°, por eso tiene estaciones extremas que duran décadas.'],
      details: { Diametro: '50,724 km²', Masa: '8.68 × 10^25 kg', Lunas: 27, Periodo: '84 años' }
    },
    neptuno: {
      name: 'Neptuno',
      img: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg',
      facts: ['Es el planeta más lejano y tiene los vientos más rápidos observados: Mas de 2.000 km/h.', 'Tiene una gran Mancha Oscura similar a la Gran Mancha Roja', 'Emite más calor interno del que recibe del Sol (nucleo aún caliente).', 'Triton, su luna más grande, tiene géiseres que expulsan nitrógeno líquido.', 'Tiene anillos tenues y un color azul intenso causado por el metano.', 'Junto con Urano, es un gigante helado.'],
      details: { Diametro: '49,244 km²', Masa:'1.02 × 10^26 kg', Lunas: 14, Periodo: '164.8 años' }
    },
    planetas_enanos: {
      name: 'Planetas enanos',
      img: 'images/enanos.webp',
      facts: ['Pluton fue reclasificado como planeta enano en 2006 y posee 5 lunas, siendo Caronte, tan grande que ambos forman casi un sistema doble.', 'Eris es casi del mismo tamaño que Plutón pero más masivo, su descubrimiento en 2005 motivó la nueva definición de “planeta” y la reclasificación de Plutón.', 'Haumea tiene una forma ovalada y alargada, parecida a un balón de rugby, debido a su rotación rapidísima (solo 4 horas por giro), es uno de los pocos objetos del sistema solar con anillos fuera de los planetas gigantes.', 'Makemake es el tercer planeta enano más grande conocido del sistema solar y tiene una superficie cubierta de metano congelado.', 'Ceres es el único planeta enano en el cinturón de asteroides y es el más pequeño de los cinco reconocidos oficialmente.'],
      details: { Nombres: 'Plutón, Eris, Haumea, Ceres y Makemake', Descripcion: 'Un planeta enano es un cuerpo celeste que orbita al Sol y tiene forma casi esférica, pero no ha limpiado su órbita de otros objetos, osea se parece a un planeta, pero comparte su zona con otros cuerpos, como asteroides o hielo.', Tamaño: 'Van desde los 940 km² (Ceres) hasta los 2,377 km² (Plutón).' }
    },
    cinturon_asteroides: {
      name: 'Cinturón de asteroides',
      img: 'images/cinturon.jpg',
      facts: ['Es una región llena de millones de fragmentos rocosos que orbitan al Sol.', 'Aunque parece lleno de objetos, el espacio entre ellos es enorme: una nave podría pasar sin chocar con nada.', 'Ceres es el mayor objeto y fue clasificado como planeta enano', 'Se formó con restos que nunca llegaron a formar un planeta, debido a la gravedad de Júpiter.', 'Muchos meteoritos que caen en la Tierra provienen de allí.'],
      details: { Ubicación: 'Entre Marte y Júpiter', Composición: 'Roca y metales, con algunos cuerpos que contienen minerales hidratados' }
    },
    cinturon_kuiper: {
      name: 'Cinturón de Kuiper',
      img: 'images/kuiper.jpg',
      facts: ['Es una vasta región de hielo, roca y polvo, parecida al cinturón de asteroides pero mucho más grande.', 'Aquí se encuentran varios planetas enanos, como Plutón, Haumea, Makemake y Eris.', 'Los objetos del cinturón están formados por material primitivo, restos del nacimiento del sistema solar.', 'Se cree que de esta región provienen muchos cometas de período corto (como el Halley).'],
      details: { Ubicación: 'Más allá de Neptuno (~30–55 UA)', Distancia: 'Aprox. 30 a 55 unidades astronómicas (UA) o más allá de 4,5 mil millones de km del Sol' }
    }
  };

  function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  // --- CARGA DE VISTAS ---
  async function loadSection(name, push = true) {
    try {
      const res = await fetch(`views/${name}.html`, {cache: "no-store"});
      if (!res.ok) throw new Error('Not found');
      const html = await res.text();
      content.innerHTML = html;
      content.classList.add('fade-in');
      content.focus();

      document.title = `Explorando el Cosmos — ${capitalize(name)}`;

      navLinks.forEach(link => {
        const isActive = link.dataset.section === name;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      // Inicializadores específicos
      attachPlanetHandlers();
      attachRandomFact();
      attachQuickFacts();
      attachStarHandlers();
      
      // Lógica específica de Inicio para animacion de imagen
      if (name === 'inicio') {
        attachVideoHandlers();
        animateHeroImage(); 
      }

      // Lógica de Feedback
      if (name === 'feedback') {
         if (!document.querySelector('script[src="js/validacion.js"]')) {
            const script = document.createElement('script');
            script.src = 'js/validacion.js';
            script.onload = () => { if (window.iniciarValidacionFeedback) window.iniciarValidacionFeedback(); };
            document.body.appendChild(script);
         } else {
            if (window.iniciarValidacionFeedback) window.iniciarValidacionFeedback();
         }
      }

      if (push) history.pushState({section:name}, '', `#${name}`);
    } catch (err) {
      content.innerHTML = `<h2>Error</h2><p>No se pudo cargar la sección "${name}".</p>`;
      console.error('Error cargando vista:', err);
    }
  }

  function attachPlanetHandlers() {
      const peekButtons = Array.from(document.querySelectorAll('.peek-btn'));
      const planetInfo = document.getElementById('planet-info');
      const extrasInfo = document.getElementById('extras-info');
      if (!peekButtons.length || !planetInfo) return;

      planetInfo.innerHTML = `<p class="kv">Selecciona un planeta para ver una curiosidad.</p>`;

      peekButtons.forEach(oldBtn => {
        const btn = oldBtn.cloneNode(true);
        oldBtn.parentNode.replaceChild(btn, oldBtn);

        btn.addEventListener('click', () => {
          const key = btn.dataset.planet;
          const planet = planetFacts[key];
          if (planet) {
            const factsArr = Array.isArray(planet.facts)
              ? planet.facts
              : (planet.text || '').split(/\.\s+/).map(s => s.trim()).filter(Boolean);
            const listHtml = factsArr.map(p => `<li>${p.replace(/\.$/, '')}.</li>`).join('');
            let detailsHtml = '';
            if (planet.details && typeof planet.details === 'object') {
              detailsHtml = '<dl class="planet-details">';
              for (const [k, v] of Object.entries(planet.details)) {
                detailsHtml += `<dt>${k.replace(/_/g, ' ')}</dt><dd>${v}</dd>`;
              }
              detailsHtml += '</dl>';
            }
            const title = planet.name || capitalize(key);
            const isExtras = !!btn.closest('.extras-grid');
            const target = isExtras && extrasInfo ? extrasInfo : planetInfo;
            target.innerHTML = `
              <div class="planet-display">
                <figure>
                  <img class="planet-img" src="${planet.img}" alt="Imagen de ${title}" loading="lazy">
                  <figcaption class="kv">${title}</figcaption>
                </figure>
                <div class="planet-facts">
                  ${detailsHtml}
                  <h4>Curiosidades</h4>
                  <ul>${listHtml}</ul>
                </div>
              </div>
            `;
            if (isExtras && extrasInfo) {
              extrasInfo.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          } else {
            planetInfo.innerHTML = `<p class="kv">Información no disponible.</p>`;
          }
        });
        btn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') btn.click(); });
      });
    }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-section]');
    if (!el) return;
    const section = el.dataset.section;
    const navLink = document.querySelector('.nav-link[data-section="'+section+'"]');
    if (navLink) {
      e.preventDefault();
      navLink.click();
      setTimeout(()=> { const c = document.getElementById('content'); if (c) c.focus(); }, 220);
    }
  });

  // Funcion de datos aleatorios
  function attachRandomFact() {
    const btn = document.getElementById('random-fact');
    const output = document.getElementById('fact-output');
    if (!btn || !output) return;

    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    const facts = [
      "Hay más estrellas en el universo que granos de arena en todas las playas de la Tierra.",
      "La luz del Sol tarda alrededor de 8 minutos en llegar a la Tierra.",
      "La Vía Láctea (nuestra galaxia) contiene entre 100 y 400 mil millones de estrellas.",
      "Algunas estrellas que vemos en el cielo ya no existen, su luz solo sigue viajando.",
      "Si pudieras viajar a la velocidad de la luz, tardarías 4 años en llegar a la estrella más cercana, Próxima Centauri.",
      "En el espacio, no hay sonido: las ondas no se propagan sin aire.",
      "En el centro de casi todas las galaxias hay un agujero negro supermasivo.",
      "En el espacio hay planetas que flotan solos, sin orbitar ninguna estrella, se conocen como planetas errantes",
      "La velocidad de la luz es de 299,792 kilómetros por segundo, Eso significa que en un solo segundo, la luz podría darle casi 7 vueltas completas a la Tierra! 🌍.",
    ];

    let currentIndex = 0;

    newBtn.addEventListener('click', () => {
      output.classList.remove('show');
      void output.offsetWidth; 
      output.textContent = facts[currentIndex];
      output.classList.add('show');
      currentIndex = (currentIndex + 1) % facts.length;
    });

    newBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') newBtn.click(); });
  }

  function attachQuickFacts(){
    const stats = Array.from(document.querySelectorAll('.stat-number'));
    if (!stats.length) return;

    function fmt(n){
      if (n >= 1e12) return (n/1e12).toFixed(1) + 'T';
      if (n >= 1e9) return (n/1e9).toFixed(1) + 'B';
      if (n >= 1e6) return (n/1e6).toFixed(1) + 'M';
      if (n >= 1e3) return (n/1e3).toFixed(1) + 'k';
      return n.toString();
    }

    function animateNumber(el, target, duration = 1000){
      let start = 0;
      const stepTime = Math.max(20, Math.floor(duration / 60));
      const steps = Math.ceil(duration / stepTime);
      const increment = target / steps;
      let currentStep = 0;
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

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        stats.forEach(el => {
          const target = parseInt(el.dataset.target || '0', 10);
          animateNumber(el, target, 1100);
        });
        obs.disconnect();
      });
    }, { threshold: 0.25 });

    observer.observe(stats[0]);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      loadSection(section);
    });
    link.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') link.click(); });
  });

  window.addEventListener('popstate', (e) => {
    const sec = (e.state && e.state.section) || location.hash.replace('#','') || 'inicio';
    loadSection(sec, false);
  });

  // LÓGICA DE VIDEO
  function attachVideoHandlers() {
    const video = document.getElementById('cosmos-video');
    const btnPlay = document.getElementById('btn-play');
    const btnPause = document.getElementById('btn-pause');
    const statusText = document.getElementById('video-status');

    if (!video || !btnPlay || !btnPause) return;

    btnPlay.addEventListener('click', () => {
      video.play();
      if (statusText) statusText.textContent = "Reproduciendo video... 🎥";
      btnPlay.style.opacity = '0.5';
      btnPause.style.opacity = '1';
    });

    btnPause.addEventListener('click', () => {
      video.pause();
      if (statusText) statusText.textContent = "Video pausado ⏸";
      btnPlay.style.opacity = '1';
      btnPause.style.opacity = '0.5';
    });
  }
  
  // 1. ANIMACIÓN DE IMAGEN (SOLO EN INICIO)
  function animateHeroImage() {
    const heroImg = document.querySelector('.hero-figure');
    if (heroImg) {
      // Estado Inicial
      heroImg.style.opacity = '0';
      heroImg.style.transform = 'translateY(20px)';
      heroImg.style.transition = 'opacity 2s ease, transform 2s ease';

      // Disparador a los 2 segundos
      setTimeout(() => {
        heroImg.style.opacity = '1';
        heroImg.style.transform = 'translateY(0)';
      }, 2000);
    }
  }

  // ANIMACIÓN GLOBAL DEL TÍTULO (SCROLL)
  function initGlobalTitleEffect() {
    const navTitle = document.getElementById('dynamic-title'); 
    
    if (navTitle) {
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        // Multiplicamos por -1 para que el brillo vaya en dirección contraria al scroll
        navTitle.style.backgroundPositionX = `${-scrollY}px`;
      });
    }
  }

  // Inicialización Global
  initGlobalTitleEffect(); // Activamos el efecto del título
  
  // Carga inicial
  const initial = location.hash.replace('#','') || 'inicio';
  loadSection(initial, false);

});