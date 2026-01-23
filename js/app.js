/* =========================================
   1. MÓDULO DE DATOS (MODELO)
   Centraliza toda la información de texto.
   ========================================= */
const CosmosData = {
    planets: {
        mercurio: { name: 'Mercurio', img: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg', facts: ['Planeta más cercano al Sol', 'Tiene cambios de temperatura extremos: de −180°C en la noche a 430°C de día.', 'Debido a su órbita y rotación, el Sol puede parecer retroceder o “salir dos veces” en un mismo amanecer.'], details: { Diametro:'4,880 km²', Masa: '3.30×10^23 kg', Lunas: 0, Periodo: '88 días' } },
        venus: { name: 'Venus', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg', facts: ['Es el planeta más caliente, con temperaturas en superficie de entre 460–475°C, debido a un efecto invernadero extremo', 'Gira en sentido retrógrado (al revés respecto a la mayoría de los planetas) y muy lentamente.', 'Debido a su rotacion lenta, un día en Venus (243 días terrestres) es más largo que su año (225 días terrestres).'], details: { Diametro: '12,104 km²', Masa: '4.87 × 10^24 kg', Lunas: 0, Periodo: '225 días' } },
        tierra: { name: 'Tierra', img: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg', facts: ['Es el único planeta conocido que alberga vida y tiene agua líquida estable en la superficie.', 'Posee un campo magnético que nos protege del viento solar.', 'La atmósfera está compuesta principalmente de nitrógeno y oxígeno (lo que permite la respiración humana).'], details: { Diametro: '12,742 km²', Masa: '5.97 × 10^24 kg', Lunas: 1, Periodo: '365.24 días'} },
        marte: { name: 'Marte', img: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg', facts: ['Conocido como el planeta rojo por su polvo rico en óxido de hierro (“herrumbre”).', 'Hay evidencias de agua pasada (ríos y lagos antiguos) y agua congelada en polos y subsuelo.', 'Posee dos pequeñas lunas: Fobos y Deimos', 'Tiene el volcán más grande del sistema solar: El Monte Olimpo (más alto que el Monte Everest por mucho).'], details: { Diametro: '6,779 km²', Masa: '6.42 × 10^23 kg', Lunas: 2, Periodo: '687 días' } },
        jupiter: { name: 'Júpiter', img: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg', facts: ['Planeta más masivo del sistema solar', 'Posee la Gran Mancha Roja: una enorme tormenta persistente', 'Tiene decenas de lunas, siendo Io, Europa, Ganimedes y Calisto las más grandes', 'Tiene una gravedad muy fuerte, lo que hace que naturalmente atraiga muchos asteorides y cometas.', 'Al ser gasoeoso no tiene una superficie sólida como la Tierra.'], details: { Diametro: '139,820 km²', Masa: '1.90 × 10^27 kg', Lunas: 79, Periodo: '11.86 años' } },
        saturno: { name: 'Saturno', img: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg', facts: ['Famoso por sus anillos: billones de partículas de hielo y roca, desde polvo hasta bloques grandes.', 'De sus muchas lunas, Titán es la mayor y posee atmósfera, esta compuesta por metano y nitrógeno.', 'Encelado (otra de sus lunas) expulsa géiseres de agua desde su polo sur, lo que indica un posible indicio de un océano subterráneo.', 'Al igual que Jupiter, es un gigante gaseoso sin superficie sólida.'], details: { Diametro: '116,460 km²', Masa: '5.68 × 10^26 kg', Lunas: 82, Periodo: '29.45 años' } },
        urano: { name: 'Urano', img: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg', facts: ["Su color azulado-verdoso se debe al metano en la atmósfera, que absorbe rojo.", 'Es un gigante helado con temperaturas muy frías', 'Posee anillos y varias lunas pequeñas', 'Es un gigante helado (compuesto de agua, amoníaco y metano “congelados” mezclados con gas).', 'Gira de lado: su eje está inclinado 98°, por eso tiene estaciones extremas que duran décadas.'], details: { Diametro: '50,724 km²', Masa: '8.68 × 10^25 kg', Lunas: 27, Periodo: '84 años' } },
        neptuno: { name: 'Neptuno', img: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg', facts: ['Es el planeta más lejano y tiene los vientos más rápidos observados: Mas de 2.000 km/h.', 'Tiene una gran Mancha Oscura similar a la Gran Mancha Roja', 'Emite más calor interno del que recibe del Sol (nucleo aún caliente).', 'Triton, su luna más grande, tiene géiseres que expulsan nitrógeno líquido.', 'Tiene anillos tenues y un color azul intenso causado por el metano.', 'Junto con Urano, es un gigante helado.'], details: { Diametro: '49,244 km²', Masa:'1.02 × 10^26 kg', Lunas: 14, Periodo: '164.8 años' } },
        // Extras
        planetas_enanos: { name: 'Planetas Enanos', img: 'images/enanos.webp', facts: ['Pluton fue reclasificado como planeta enano en 2006 y posee 5 lunas, siendo Caronte, tan grande que ambos forman casi un sistema doble.', 'Eris es casi del mismo tamaño que Plutón pero más masivo, su descubrimiento en 2005 motivó la nueva definición de “planeta” y la reclasificación de Plutón.', 'Haumea tiene una forma ovalada y alargada, parecida a un balón de rugby, debido a su rotación rapidísima (solo 4 horas por giro), es uno de los pocos objetos del sistema solar con anillos fuera de los planetas gigantes.', 'Makemake es el tercer planeta enano más grande conocido del sistema solar y tiene una superficie cubierta de metano congelado.', 'Ceres es el único planeta enano en el cinturón de asteroides y es el más pequeño de los cinco reconocidos oficialmente.'], details: { Nombres: 'Plutón, Eris, Haumea, Ceres y Makemake', Descripcion: 'Un planeta enano es un cuerpo celeste que orbita al Sol y tiene forma casi esférica, pero no ha limpiado su órbita de otros objetos, osea se parece a un planeta, pero comparte su zona con otros cuerpos, como asteroides o hielo.', Tamaño: 'Van desde los 940 km² (Ceres) hasta los 2,377 km² (Plutón).' } },
        cinturon_asteroides: { name: 'Asteroides', img: 'images/cinturon.jpg', facts: ['Es una región llena de millones de fragmentos rocosos que orbitan al Sol.', 'Aunque parece lleno de objetos, el espacio entre ellos es enorme: una nave podría pasar sin chocar con nada.', 'Ceres es el mayor objeto y fue clasificado como planeta enano', 'Se formó con restos que nunca llegaron a formar un planeta, debido a la gravedad de Júpiter.', 'Muchos meteoritos que caen en la Tierra provienen de allí.'], details: { Ubicación: 'Entre Marte y Júpiter.', Composición: 'Roca y metales, con algunos cuerpos que contienen minerales hidratados.' } },
        cinturon_kuiper: { name: 'Cinturón Kuiper', img: 'images/kuiper.jpg', facts: ['Es una vasta región de hielo, roca y polvo, parecida al cinturón de asteroides pero mucho más grande.', 'Aquí se encuentran varios planetas enanos, como Plutón, Haumea, Makemake y Eris.', 'Los objetos del cinturón están formados por material primitivo, restos del nacimiento del sistema solar.', 'Se cree que de esta región provienen muchos cometas de período corto (como el Halley).'], details: { Ubicación: 'Más allá de Neptuno (~30–55 UA)', Distancia: 'Aprox. 30 a 55 unidades astronómicas (UA) o más allá de 4,5 mil millones de km del Sol' } }
    },
    stars: {
        curiosidades: { title: 'Curiosidades sobre las estrellas', html: `
        <li>La estrella más grande conocida, UY Scuti, es más de 1,700 veces el diámetro del Sol.</li>
        <li>Las enanas rojas son el tipo de estrella más común en la Vía Láctea, pero ninguna es visible a simple vista desde la Tierra.</li>
        <li>Algunas estrellas giran tan rápido que se deforman y se vuelven achatadas en los polos.</li>
        <li>Las estrellas pueden formar sistemas dobles, triples o incluso más complejos, orbitando entre sí. Un ejemplo seria Alfa Centuri, el sistema solar mas cercano al nuestro, que está formado por dos enanas amarillas muy similares en tamaño a nuestro sol y una enana roja.</li>
        <li>La luz de algunas estrellas que vemos hoy salió de ellas hace miles o millones de años.</li>` },
        nacimiento: { title: '¿Cómo nacen las estrellas?', html: `<p> Las estrellas nacen en enormes nubes de gas y polvo llamadas nebulosas. La gravedad hace que partes de la nube se compriman y calienten, formando una protoestrella. Cuando el núcleo alcanza temperaturas de unos 10 millones de grados, los átomos de hidrógeno se fusionan para formar helio, liberando mucha energía, al comenzar la fusión nuclear, la protoestrella se convierte oficialmente en una estrella: empieza a brillar por sí misma.</p><ul>
        <li>El proceso puede durar millones de años.</li>
        <li>La masa inicial determina el tipo y la vida de la estrella.</li>
        <li>Nuestro Sol nació así hace unos 4.600 millones de años, dentro de una nebulosa que también dio origen a los planetas del sistema solar.</li>` },
        muerte: { title: '¿Cómo mueren las estrellas?', html: `<p>El destino de una estrella depende de su masa:</p>
      <ul>
        <li><b>Estrellas pequeñas (como el Sol):</b> Se expanden como gigantes rojas y luego expulsan sus capas externas, dejando una enana blanca.</li>
        <li><b>Estrellas masivas:</b> Explotan en una supernova. El núcleo puede convertirse en una estrella de neutrones o, si es muy masivo, en un agujero negro.</li>
        <li>Las supernovas dispersan elementos pesados al espacio, que luego forman nuevas estrellas y planetas.</li>
      </ul>` },
        galaxias: { title: 'Curiosidades sobre las Galaxias', html: `<ul>
        <li>Se estima que hay más de 100 mil millones de galaxias en el universo observable.</li>
        <li>Algunas galaxias tienen forma de espiral, otras son elípticas o irregulares.</li>
        <li>La Vía Láctea y la galaxia de Andrómeda colisionarán en unos 4 mil millones de años.</li>
        <li>En el centro de casi todas las galaxias hay un agujero negro supermasivo.</li>
        <li>Las galaxias pueden agruparse en cúmulos y supercúmulos, formando estructuras gigantescas.</li>
      </ul>` }
    },
    randomFacts: [
      "Hay más estrellas en el universo que granos de arena en todas las playas de la Tierra.",
      "La luz del Sol tarda alrededor de 8 minutos en llegar a la Tierra.",
      "La Vía Láctea (nuestra galaxia) contiene entre 100 y 400 mil millones de estrellas.",
      "Algunas estrellas que vemos en el cielo ya no existen, su luz solo sigue viajando.",
      "Si pudieras viajar a la velocidad de la luz, tardarías 4 años en llegar a la estrella más cercana, Próxima Centauri.",
      "En el espacio, no hay sonido: las ondas no se propagan sin aire.",
      "En el centro de casi todas las galaxias hay un agujero negro supermasivo.",
      "En el espacio hay planetas que flotan solos, sin orbitar ninguna estrella, se conocen como planetas errantes",
      "La velocidad de la luz es de 299,792 kilómetros por segundo, Eso significa que en un solo segundo, la luz podría darle casi 7 vueltas completas a la Tierra! 🌍."
    ]
};

/* =========================================
   2. MÓDULO DE UTILIDADES (HELPERS)
   Funciones genéricas de ayuda.
   ========================================= */
const Utils = {
    capitalize: (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : str,
    
    // Función segura para obtener elementos
    getElement: (id) => document.getElementById(id),
    
    // Función para animar contadores numéricos
    animateNumber: (element, target, duration = 1000) => {
        let start = 0;
        const stepTime = Math.max(20, Math.floor(duration / 60));
        const steps = Math.ceil(duration / stepTime);
        const increment = target / steps;
        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            start += increment;
            if (currentStep >= steps) {
                element.textContent = Utils.formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = Utils.formatNumber(Math.floor(start));
            }
        }, stepTime);
    },

    formatNumber: (n) => {
        if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
        if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
        return n.toString();
    }
};

/* =========================================
   3. MÓDULO VISUAL (ANIMACIONES & FASE 3)
   Encapsula la lógica de animaciones y efectos.
   ========================================= */
const VisualController = {
    // Inicializa el efecto de scroll en el título (Global)
    initGlobalTitleEffect: () => {
        const navTitle = Utils.getElement('dynamic-title');
        if (!navTitle) return;

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            // Movimiento suave del gradiente
            navTitle.style.backgroundPositionX = `${-scrollY / 2}px`;
        });
    },

    // Anima la imagen principal (Solo inicio)
    animateHeroImage: () => {
        const heroImg = document.querySelector('.hero-figure');
        if (heroImg) {
            heroImg.style.opacity = '0';
            heroImg.style.transform = 'translateY(20px)';
            heroImg.style.transition = 'opacity 2s ease, transform 2s ease';

            setTimeout(() => {
                heroImg.style.opacity = '1';
                heroImg.style.transform = 'translateY(0)';
            }, 2000);
        }
    },

    // Inicia observador para contadores
    initQuickFacts: () => {
        const stats = document.querySelectorAll('.stat-number');
        if (!stats.length) return;

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stats.forEach(el => {
                        const target = parseInt(el.dataset.target || '0', 10);
                        Utils.animateNumber(el, target);
                    });
                    obs.disconnect();
                }
            });
        }, { threshold: 0.25 });

        observer.observe(stats[0]);
    }
};

/* =========================================
   4. MÓDULO MULTIMEDIA (VIDEO - FASE 3)
   Encapsula la lógica del reproductor.
   ========================================= */
const VideoController = {
    init: () => {
        const video = Utils.getElement('cosmos-video');
        const btnPlay = Utils.getElement('btn-play');
        const btnPause = Utils.getElement('btn-pause');
        const statusText = Utils.getElement('video-status');

        if (!video || !btnPlay || !btnPause) return;

        const setPlayingState = (isPlaying) => {
            if (isPlaying) {
                video.play();
                if (statusText) statusText.textContent = "Reproduciendo video... 🎥";
                btnPlay.style.opacity = '0.5';
                btnPause.style.opacity = '1';
            } else {
                video.pause();
                if (statusText) statusText.textContent = "Video pausado ⏸";
                btnPlay.style.opacity = '1';
                btnPause.style.opacity = '0.5';
            }
        };

        btnPlay.addEventListener('click', () => setPlayingState(true));
        btnPause.addEventListener('click', () => setPlayingState(false));
    }
};

/* =========================================
   5. MÓDULO CARRUSEL 
   Lógica reutilizable para sliders.
   ========================================= */
const CarouselController = {
    init: (trackId, prevBtnId, nextBtnId) => {
        const track = Utils.getElement(trackId);
        if (!track) return;

        const slides = Array.from(track.querySelectorAll('.carousel-slide'));
        const nextBtn = Utils.getElement(nextBtnId);
        const prevBtn = Utils.getElement(prevBtnId);
        const dots = Array.from(document.querySelectorAll('.dot'));
        let currentIndex = 0;

        const updateUI = (index) => {
            slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        };

        const moveSlide = (direction) => {
            currentIndex += direction;
            if (currentIndex < 0) currentIndex = slides.length - 1;
            if (currentIndex >= slides.length) currentIndex = 0;
            updateUI(currentIndex);
        };

        if (nextBtn) nextBtn.addEventListener('click', () => moveSlide(1));
        if (prevBtn) prevBtn.addEventListener('click', () => moveSlide(-1));
        
        // Clic en los puntos
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateUI(currentIndex);
            });
        });
    }
};

/* =========================================
   6. MÓDULO DE INTERACCIÓN (CONTENIDO)
   Maneja clics en botones de planetas, estrellas y datos.
   ========================================= */
const InteractionController = {
    
    // Maneja botones de información de planetas (Planetas.html)
    attachPlanetHandlers: () => {
        const buttons = document.querySelectorAll('.peek-btn');
        const planetInfo = Utils.getElement('planet-info');
        const extrasInfo = Utils.getElement('extras-info');

        if (!buttons.length) return;

        buttons.forEach(btn => {
            // Clonar para limpiar eventos previos
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', () => {
                const key = newBtn.dataset.planet;
                const data = CosmosData.planets[key];
                const target = (newBtn.closest('.extras-grid') && extrasInfo) ? extrasInfo : planetInfo;

                if (data && target) {
                    InteractionController.renderPlanetCard(target, data);
                    if (target === extrasInfo) extrasInfo.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    },

    // Genera el HTML de la tarjeta de planeta
    renderPlanetCard: (container, data) => {
        let detailsHtml = '<dl class="planet-details">';
        for (const [k, v] of Object.entries(data.details)) {
            detailsHtml += `<dt>${k}</dt><dd>${v}</dd>`;
        }
        detailsHtml += '</dl>';

        container.innerHTML = `
            <div class="planet-display">
                <figure>
                    <img class="planet-img" src="${data.img}" alt="${data.name}" loading="lazy">
                    <figcaption class="kv">${data.name}</figcaption>
                </figure>
                <div class="planet-facts">
                    ${detailsHtml}
                    <h4>Curiosidades</h4>
                    <ul>${data.facts.map(f => `<li>${f}</li>`).join('')}</ul>
                </div>
            </div>`;
    },

    // Maneja botones de información de estrellas (Estrellas.html)
    attachStarHandlers: () => {
        const buttons = document.querySelectorAll('.star-btn');
        const infoBox = Utils.getElement('star-info');
        const infoBoxTop = Utils.getElement('star-info-top');

        if (!buttons.length) return;

        buttons.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);

            newBtn.addEventListener('click', () => {
                const key = newBtn.dataset.star;
                const data = CosmosData.stars[key];
                if (data) {
                    // Decide dónde mostrar la info según el tipo
                    if (key === 'galaxias' && infoBox) {
                        infoBox.innerHTML = `<h4 style="margin-top:0">${data.title}</h4>${data.html}`;
                        infoBox.scrollIntoView({ behavior: 'smooth' });
                    } else if (infoBoxTop) {
                        infoBoxTop.innerHTML = `<h4 style="margin-top:0">${data.title}</h4>${data.html}`;
                        infoBoxTop.style.display = 'block';
                    }
                }
            });
        });
    },

    // Maneja el botón de "Sabías que..."
    attachRandomFact: () => {
        const btn = Utils.getElement('random-fact');
        const output = Utils.getElement('fact-output');
        
        if (!btn || !output) return;

        // Clonar botón
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);

        let currentIndex = 0;
        newBtn.addEventListener('click', () => {
            output.classList.remove('show');
            void output.offsetWidth; // Trigger reflow
            output.textContent = CosmosData.randomFacts[currentIndex];
            output.classList.add('show');
            currentIndex = (currentIndex + 1) % CosmosData.randomFacts.length;
        });
    }
};

/* =========================================
   7. MÓDULO DE NAVEGACIÓN (ROUTER)
   Maneja la carga de vistas SPA.
   ========================================= */
const Router = {
    init: () => {
        // Escuchar clics en navegación
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                Router.loadSection(link.dataset.section);
            });
        });

        // Escuchar botones internos
        document.addEventListener('click', (e) => {
            const el = e.target.closest('[data-section]');
            if (el && !el.classList.contains('nav-link')) {
                e.preventDefault();
                Router.loadSection(el.dataset.section);
            }
        });

        // Escuchar historial del navegador
        window.addEventListener('popstate', (e) => {
            const sec = (e.state && e.state.section) || location.hash.replace('#', '') || 'inicio';
            Router.loadSection(sec, false);
        });

        // Carga inicial
        const initial = location.hash.replace('#', '') || 'inicio';
        Router.loadSection(initial, false);
    },

    // TRY CATCH para manejo de errores
    loadSection: async (name, push = true) => {
        const content = Utils.getElement('content');
        try {
            const res = await fetch(`views/${name}.html`, { cache: "no-store" });
            if (!res.ok) throw new Error('Vista no encontrada');
            
            const html = await res.text();
            content.innerHTML = html;
            content.classList.add('fade-in');
            
            document.title = `Explorando el Cosmos — ${Utils.capitalize(name)}`;
            Router.updateActiveLink(name);

            // Inicializar controladores según la vista
            App.initViewControllers(name);

            // Cargar script de feedback si es necesario
            if (name === 'feedback') Router.loadFeedbackScript();

            if (push) history.pushState({ section: name }, '', `#${name}`);

        } catch (err) {
            console.error('Error cargando vista:', err);
            content.innerHTML = `<h2>Error</h2><p>No se pudo cargar la sección.</p>`;
        }
    },

    updateActiveLink: (name) => {
        document.querySelectorAll('.nav-link').forEach(link => {
            const isActive = link.dataset.section === name;
            link.classList.toggle('active', isActive);
            link.setAttribute('aria-current', isActive);
        });
    },

    loadFeedbackScript: () => {
        if (!document.querySelector('script[src="js/validacion.js"]')) {
            const script = document.createElement('script');
            script.src = 'js/validacion.js';
            script.onload = () => { if (window.iniciarValidacionFeedback) window.iniciarValidacionFeedback(); };
            document.body.appendChild(script);
        } else if (window.iniciarValidacionFeedback) {
            window.iniciarValidacionFeedback();
        }
    }
};

/* =========================================
   8. APLICACIÓN PRINCIPAL (ORQUESTADOR)
   Punto de entrada.
   ========================================= */
const App = {
    // Se ejecuta al cargar el DOM
    start: () => {
        VisualController.initGlobalTitleEffect(); // Efecto del título siempre activo
        Router.init(); // Inicia navegación
    },

    // Se ejecuta cada vez que cambia una vista
    initViewControllers: (viewName) => {
        // Controladores comunes
        InteractionController.attachPlanetHandlers();
        InteractionController.attachStarHandlers();
        InteractionController.attachRandomFact();
        VisualController.initQuickFacts();

        // Controladores específicos por vista
        switch (viewName) {
            case 'inicio':
                VideoController.init();
                VisualController.animateHeroImage();
                break;
            case 'estrellas':
                CarouselController.init('star-track', 'prev-slide', 'next-slide');
                break;
        }
    }
};

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', App.start);