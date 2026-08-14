const imagenFallback =
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">
          <rect width="600" height="420" fill="#ddf5df"/>
          <circle cx="300" cy="185" r="90" fill="#9ddc6f"/>
          <path d="M300 292c-28-56-118-75-118-150 0-45 35-80 79-80 19 0 36 7 49 18 13-11 30-18 49-18 44 0 79 35 79 80 0 75-90 94-138 150Z" fill="#16824a"/>
          <text x="300" y="352" text-anchor="middle" font-family="Arial" font-size="28" font-weight="700" fill="#0b3d2e">Imagen botánica</text>
        </svg>
      `);

    const plantas = [
      { grupo: "arboles", nombre: "Ceiba blanca", cientifico: "Ceiba pentandra", wiki: "Ceiba_pentandra", tag: "Árbol nativo", descripcion: "Árbol alto y majestuoso que ofrece sombra, refugio para aves y semillas con fibras suaves.", ecologia: "Ayuda a crear microhábitats para aves, insectos y plantas epífitas.", uso: "Es símbolo de fuerza natural y se usa en educación ambiental por su gran tamaño.", habitat: "Bosque seco tropical y zonas cálidas del Caribe.", curioso: "Puede alcanzar gran altura y su copa sobresale sobre muchos árboles." },
      { grupo: "arboles", nombre: "Roble morado", cientifico: "Tabebuia rosea", wiki: "Tabebuia_rosea", tag: "Floración vistosa", descripcion: "Reconocido por sus flores rosadas o moradas, embellece el paisaje y atrae polinizadores.", ecologia: "Sus flores ofrecen alimento a abejas y otros polinizadores.", uso: "Se siembra en parques, avenidas y jardines por su valor ornamental.", habitat: "Zonas tropicales secas y húmedas.", curioso: "Cuando florece, puede quedar casi sin hojas y lleno de color." },
      { grupo: "arboles", nombre: "Campano", cientifico: "Samanea saman", wiki: "Samanea_saman", tag: "Sombra amplia", descripcion: "Su copa extensa refresca el ambiente y sirve de descanso para aves e insectos.", ecologia: "Mejora el suelo y ofrece sombra a muchas especies.", uso: "Muy valorado en potreros, parques y zonas escolares.", habitat: "Áreas abiertas y cálidas del trópico.", curioso: "Sus hojas pueden cerrarse durante la noche o cuando llueve." },
      { grupo: "arboles", nombre: "Caracolí", cientifico: "Anacardium excelsum", wiki: "Anacardium_excelsum", tag: "Bosque seco", descripcion: "Árbol grande de zonas tropicales que ayuda a mantener la humedad y proteger el suelo.", ecologia: "Su tamaño ayuda a mantener sombra y humedad en el bosque.", uso: "Contribuye a la recuperación de áreas naturales.", habitat: "Bosques tropicales y orillas de ríos.", curioso: "Pertenece a la misma familia botánica del marañón." },
      { grupo: "arboles", nombre: "Guácimo", cientifico: "Guazuma ulmifolia", wiki: "Guazuma_ulmifolia", tag: "Uso tradicional", descripcion: "Planta resistente del bosque seco, valorada por su sombra y por usos campesinos tradicionales.", ecologia: "Sus frutos alimentan fauna silvestre y animales domésticos.", uso: "Tiene usos tradicionales en comunidades rurales.", habitat: "Bosque seco tropical, potreros y zonas abiertas.", curioso: "Es una especie muy resistente a temporadas secas." },

      { grupo: "ornamentales", nombre: "Cayena", cientifico: "Hibiscus rosa-sinensis", wiki: "Hibiscus_rosa-sinensis", tag: "Flor ornamental", descripcion: "Flor grande y llamativa, común en jardines tropicales por sus colores intensos.", ecologia: "Atrae insectos polinizadores y aves que buscan néctar.", uso: "Se usa para decorar jardines, patios y zonas escolares.", habitat: "Jardines tropicales y áreas soleadas.", curioso: "Sus flores pueden ser rojas, amarillas, rosadas o anaranjadas." },
      { grupo: "ornamentales", nombre: "Trinitaria", cientifico: "Bougainvillea spectabilis", wiki: "Bougainvillea_spectabilis", tag: "Enredadera", descripcion: "Planta resistente al sol que cubre muros y cercas con brácteas de colores vivos.", ecologia: "Puede servir como refugio para pequeños insectos.", uso: "Decora fachadas, cercas y jardines tropicales.", habitat: "Zonas soleadas y cálidas.", curioso: "Lo que parece flor de color en realidad son brácteas." },
      { grupo: "ornamentales", nombre: "Ixora", cientifico: "Ixora_coccinea", wiki: "Ixora_coccinea", tag: "Arbusto floral", descripcion: "Produce grupos de flores pequeñas que atraen mariposas y dan color a los senderos.", ecologia: "Favorece la presencia de mariposas y abejas.", uso: "Se usa en jardines y bordes de caminos.", habitat: "Jardines cálidos con buena luz.", curioso: "Sus flores crecen agrupadas como pequeños ramilletes." },
      { grupo: "ornamentales", nombre: "Heliconia", cientifico: "Heliconia rostrata", wiki: "Heliconia_rostrata", tag: "Tropical", descripcion: "Sus brácteas colgantes parecen pequeñas antorchas y son visitadas por aves nectarívoras.", ecologia: "Ofrece néctar a aves e insectos polinizadores.", uso: "Muy usada en arreglos florales y jardines tropicales.", habitat: "Zonas húmedas y cálidas.", curioso: "Su forma colgante la hace fácil de reconocer." },
      { grupo: "ornamentales", nombre: "Caña india", cientifico: "Canna indica", wiki: "Canna_indica", tag: "Jardín tropical", descripcion: "Planta de hojas grandes y flores brillantes que crece bien en climas cálidos y húmedos.", ecologia: "Aporta cobertura vegetal y color para polinizadores.", uso: "Se usa como planta ornamental en jardines.", habitat: "Áreas húmedas, soleadas y tropicales.", curioso: "Sus hojas grandes ayudan a dar sensación tropical al paisaje." },

      { grupo: "medicinales", nombre: "Sábila", cientifico: "Aloe vera", wiki: "Aloe_vera", tag: "Savia fresca", descripcion: "Sus hojas carnosas almacenan gel usado de forma tradicional para refrescar la piel.", ecologia: "Tolera sequía y ayuda a cubrir suelos secos.", uso: "Muy conocida por usos tradicionales en el cuidado de la piel.", habitat: "Zonas secas, soleadas y jardines domésticos.", curioso: "Sus hojas almacenan agua, por eso resiste ambientes secos." },
      { grupo: "medicinales", nombre: "Limonaria", cientifico: "Lippia alba", wiki: "Lippia_alba", tag: "Aromática", descripcion: "Arbusto de olor agradable, utilizado en infusiones y muy visitado por insectos.", ecologia: "Sus flores pueden atraer polinizadores pequeños.", uso: "Se usa en infusiones tradicionales.", habitat: "Huertas, patios y jardines cálidos.", curioso: "Sus hojas desprenden olor cuando se frotan." },
      { grupo: "medicinales", nombre: "Hierbabuena", cientifico: "Mentha spicata", wiki: "Mentha_spicata", tag: "Huerta escolar", descripcion: "Hierba de aroma fresco usada para bebidas, comidas e infusiones caseras.", ecologia: "Aporta diversidad a huertas escolares y familiares.", uso: "Se usa en bebidas, comidas e infusiones.", habitat: "Huertas con riego y sombra parcial.", curioso: "Su aroma fresco se debe a aceites presentes en sus hojas." },
      { grupo: "medicinales", nombre: "Albahaca", cientifico: "Ocimum basilicum", wiki: "Ocimum_basilicum", tag: "Condimento vivo", descripcion: "Planta aromática que aporta olor a los jardines y sabor a muchas preparaciones.", ecologia: "Sus flores pequeñas atraen abejas.", uso: "Se usa como condimento en la cocina.", habitat: "Huertas soleadas y jardines domésticos.", curioso: "Es muy apreciada por su aroma intenso." },
      { grupo: "medicinales", nombre: "Limoncillo", cientifico: "Cymbopogon citratus", wiki: "Cymbopogon_citratus", tag: "Pastura aromática", descripcion: "Sus hojas largas tienen aroma a limón y se usan comúnmente en bebidas calientes.", ecologia: "Forma macollas que ayudan a cubrir el suelo.", uso: "Se usa en infusiones y bebidas aromáticas.", habitat: "Zonas cálidas y soleadas.", curioso: "Aunque parece pasto, tiene un aroma cítrico muy fuerte." },

      { grupo: "costeras", nombre: "Mangle rojo", cientifico: "Rhizophora mangle", wiki: "Rhizophora_mangle", tag: "Raíces zancudas", descripcion: "Sus raíces forman refugios para peces jóvenes y reducen la fuerza del oleaje.", ecologia: "Protege la costa y sirve como criadero natural.", uso: "Es clave para conservar manglares y fauna marina.", habitat: "Zonas costeras con agua salobre.", curioso: "Sus raíces parecen patas que sostienen el árbol sobre el agua." },
      { grupo: "costeras", nombre: "Mangle negro", cientifico: "Avicennia germinans", wiki: "Avicennia_germinans", tag: "Filtro natural", descripcion: "Tolera suelos salinos y ayuda a retener sedimentos en ecosistemas costeros.", ecologia: "Filtra sedimentos y estabiliza suelos costeros.", uso: "Ayuda a proteger costas y ciénagas.", habitat: "Manglares y zonas salobres.", curioso: "Tiene estructuras que le ayudan a respirar en suelos inundados." },
      { grupo: "costeras", nombre: "Mangle zaragoza", cientifico: "Conocarpus erectus", wiki: "Conocarpus_erectus", tag: "Borde costero", descripcion: "Crece cerca de zonas litorales y contribuye a estabilizar suelos arenosos.", ecologia: "Reduce erosión en zonas cercanas a la costa.", uso: "Sirve en restauración y protección de bordes costeros.", habitat: "Orillas, playas y zonas litorales.", curioso: "También se conoce como mangle botón." },
      { grupo: "costeras", nombre: "Cocotero", cientifico: "Cocos nucifera", wiki: "Cocos_nucifera", imagenDirecta: "https://commons.wikimedia.org/wiki/Special:FilePath/Bunch%20of%20coconut.JPG?width=900", tag: "Palma costera", descripcion: "Palma asociada a paisajes costeros que ofrece alimento, sombra y materiales útiles.", ecologia: "Da sombra y alimento en zonas tropicales.", uso: "Produce coco, agua de coco y fibras útiles.", habitat: "Playas y zonas cálidas cercanas al mar.", curioso: "Sus frutos pueden flotar y viajar por el agua." },
      { grupo: "costeras", nombre: "Pastos costeros", cientifico: "Gramíneas litorales", wiki: "Dune_grass", imagenDirecta: "https://commons.wikimedia.org/wiki/Special:FilePath/Dune%20grass%200936.jpg?width=900", tag: "Dunas y arena", imagenRepresentativa: true, descripcion: "Ayudan a fijar la arena, reducir la erosión y dar refugio a pequeños animales.", ecologia: "Estabilizan dunas y reducen la pérdida de arena.", uso: "Son importantes para restaurar playas y zonas costeras.", habitat: "Dunas, playas y suelos arenosos.", curioso: "Aunque parecen simples, ayudan a proteger la costa." },

      { grupo: "frutales", nombre: "Mango", cientifico: "Mangifera indica", wiki: "Mangifera_indica", tag: "Fruto tropical", descripcion: "Árbol de sombra y frutos dulces que alimentan a personas, aves e insectos.", ecologia: "Sus frutos alimentan fauna y sus flores atraen insectos.", uso: "Se consume fresco, en jugos y postres.", habitat: "Zonas cálidas, patios y huertas.", curioso: "Es uno de los frutos tropicales más populares del Caribe." },
      { grupo: "frutales", nombre: "Papaya", cientifico: "Carica papaya", wiki: "Carica_papaya", tag: "Crecimiento rápido", descripcion: "Planta de tallo blando que produce frutos nutritivos en climas cálidos.", ecologia: "Sus frutos pueden alimentar aves y otros animales.", uso: "Se consume como fruta fresca y en jugos.", habitat: "Huertas y patios tropicales.", curioso: "Crece rápido y puede producir frutos en poco tiempo." },
      { grupo: "frutales", nombre: "Guayaba", cientifico: "Psidium guajava", wiki: "Psidium_guajava", tag: "Rica en semillas", descripcion: "Sus frutos aromáticos son consumidos por aves, mamíferos pequeños y personas.", ecologia: "Ayuda a dispersar semillas gracias a los animales que comen sus frutos.", uso: "Se usa en jugos, dulces, bocadillos y consumo fresco.", habitat: "Zonas cálidas y huertas familiares.", curioso: "Su aroma fuerte permite reconocer sus frutos maduros." },
      { grupo: "frutales", nombre: "Guanábana", cientifico: "Annona muricata", wiki: "Annona_muricata", tag: "Pulpa blanca", descripcion: "Árbol de frutos grandes, apreciado por su sabor y por su papel en huertas familiares.", ecologia: "Sus flores y frutos hacen parte de cadenas alimenticias locales.", uso: "Se usa en jugos, helados y postres.", habitat: "Climas cálidos y húmedos.", curioso: "Su fruto tiene una cáscara verde con pequeñas espinas blandas." },
      { grupo: "frutales", nombre: "Maracuyá", cientifico: "Passiflora edulis", wiki: "Passiflora_edulis", tag: "Enredadera frutal", descripcion: "Planta trepadora con flores llamativas y frutos ácidos usados en jugos.", ecologia: "Sus flores atraen polinizadores y sus frutos alimentan fauna.", uso: "Se usa principalmente en jugos y postres.", habitat: "Huertas, cercas y zonas soleadas.", curioso: "Su flor tiene una forma muy llamativa y compleja." }
    ];

    const grupos = {
      arboles: document.getElementById("grid-arboles"),
      ornamentales: document.getElementById("grid-ornamentales"),
      medicinales: document.getElementById("grid-medicinales"),
      costeras: document.getElementById("grid-costeras"),
      frutales: document.getElementById("grid-frutales")
    };

    plantas.forEach((planta, index) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.style.transitionDelay = `${(index % 5) * 0.08}s`;

      tarjeta.innerHTML = `
        <div class="imagen-caja">
          <img src="${imagenFallback}" alt="${planta.nombre} (${planta.cientifico})" data-wiki="${planta.wiki}">
        </div>
        <div class="contenido">
          <span class="tag">${planta.tag}</span>
          <h3>${planta.nombre}</h3>
          <p class="cientifico"><em>${planta.cientifico}</em></p>
          <p>${planta.descripcion}</p>
        </div>
      `;

      tarjeta.addEventListener("click", () => abrirModal(planta));
      grupos[planta.grupo].appendChild(tarjeta);
    });

    async function cargarImagenWikipedia(planta) {
      const endpoints = [
        `https://es.wikipedia.org/api/rest_v1/page/summary/${planta.wiki}`,
        `https://en.wikipedia.org/api/rest_v1/page/summary/${planta.wiki}`
      ];

      for (const url of endpoints) {
        try {
          const respuesta = await fetch(url);
          if (!respuesta.ok) continue;
          const datos = await respuesta.json();
          if (datos.thumbnail && datos.thumbnail.source) {
            return datos.thumbnail.source.replace(/\/\\d+px-/, "/700px-");
          }
        } catch (error) {}
      }

      return imagenFallback;
    }

    async function cargarImagenes() {
      for (const planta of plantas) {
        planta.img = planta.imagenDirecta || await cargarImagenWikipedia(planta);
        document.querySelectorAll(`img[data-wiki="${planta.wiki}"]`).forEach((img) => {
          img.src = planta.img;
          img.onerror = () => {
            img.onerror = null;
            img.src = imagenFallback;
          };
        });
      }
    }

    cargarImagenes();

    function abrirModal(planta) {
      document.getElementById("modal-img").src = planta.img || imagenFallback;
      document.getElementById("modal-img").alt = planta.nombre;
      document.getElementById("modal-grupo").textContent = planta.tag;
      document.getElementById("modal-nombre").textContent = planta.nombre;
      document.getElementById("modal-cientifico").innerHTML = `<em>${planta.cientifico}</em>`;
      document.getElementById("modal-descripcion").textContent = planta.descripcion;
      document.getElementById("modal-ecologia").textContent = planta.ecologia;
      document.getElementById("modal-uso").textContent = planta.uso;
      document.getElementById("modal-habitat").textContent = planta.habitat;
      document.getElementById("modal-curioso").textContent = planta.curioso;
      document.getElementById("modal").classList.add("activo");
    }

    document.getElementById("cerrar").addEventListener("click", cerrarModal);

    document.getElementById("modal").addEventListener("click", function(event) {
      if (event.target === this) cerrarModal();
    });

    function cerrarModal() {
      document.getElementById("modal").classList.remove("activo");
    }

    const preguntasTrivia = [
      { pregunta: "¿Qué planta tiene raíces zancudas que sirven de refugio para peces jóvenes?", opciones: ["Mangle rojo", "Guácimo", "Cayena", "Papaya"], correcta: "Mangle rojo" },
      { pregunta: "¿Cuál de estas plantas es conocida por almacenar gel en sus hojas carnosas?", opciones: ["Sábila", "Roble morado", "Mango", "Trinitaria"], correcta: "Sábila" },
      { pregunta: "¿Qué árbol se reconoce por su floración rosada o morada?", opciones: ["Roble morado", "Campano", "Caracolí", "Cocotero"], correcta: "Roble morado" },
      { pregunta: "¿Qué planta aromática se usa comúnmente en bebidas calientes por su olor a limón?", opciones: ["Limoncillo", "Ixora", "Guayaba", "Mangle negro"], correcta: "Limoncillo" },
      { pregunta: "¿Cuál de estas plantas es una enredadera frutal con flores llamativas?", opciones: ["Maracuyá", "Ceiba blanca", "Heliconia", "Pastos costeros"], correcta: "Maracuyá" },
      { pregunta: "¿Qué planta ornamental suele cubrir muros o cercas con brácteas de colores vivos?", opciones: ["Trinitaria", "Papaya", "Guácimo", "Mangle zaragoza"], correcta: "Trinitaria" },
      { pregunta: "¿Cuál de estas plantas ayuda a fijar la arena y reducir la erosión en la costa?", opciones: ["Pastos costeros", "Albahaca", "Caña india", "Guanábana"], correcta: "Pastos costeros" },
      { pregunta: "¿Qué árbol tiene una copa extensa que da mucha sombra?", opciones: ["Campano", "Hierbabuena", "Ixora", "Limonaria"], correcta: "Campano" },
      { pregunta: "¿Qué planta produce frutos dulces y es muy popular en el Caribe?", opciones: ["Mango", "Mangle negro", "Cayena", "Heliconia"], correcta: "Mango" },
      { pregunta: "¿Qué planta tiene flores agrupadas y atrae mariposas?", opciones: ["Ixora", "Caracolí", "Cocotero", "Sábila"], correcta: "Ixora" }
    ];

    let preguntaActual = null;
    let puntos = 0;
    let correctas = 0;
    let intentos = 0;
    let rotacionRuleta = 0;

    const ruleta = document.getElementById("ruleta");
    const botonGirar = document.getElementById("girar");
    const preguntaTitulo = document.getElementById("pregunta-titulo");
    const preguntaTexto = document.getElementById("pregunta-texto");
    const opciones = document.getElementById("opciones");
    const resultado = document.getElementById("resultado");
    const score = document.getElementById("score");

    botonGirar.addEventListener("click", () => {
      botonGirar.disabled = true;
      resultado.textContent = "";
      opciones.innerHTML = "";
      preguntaTitulo.textContent = "La ruleta está girando...";
      preguntaTexto.textContent = "Observa dónde se detiene y prepárate para responder.";

      preguntaActual = preguntasTrivia[Math.floor(Math.random() * preguntasTrivia.length)];
      rotacionRuleta += 1080 + Math.floor(Math.random() * 360);
      ruleta.style.transform = `rotate(${rotacionRuleta}deg)`;

      setTimeout(() => {
        mostrarPregunta();
        botonGirar.disabled = false;
      }, 3100);
    });

    function mostrarPregunta() {
      preguntaTitulo.textContent = "Pregunta de la ruleta";
      preguntaTexto.textContent = preguntaActual.pregunta;
      opciones.innerHTML = "";

      preguntaActual.opciones.forEach((opcion) => {
        const boton = document.createElement("button");
        boton.textContent = opcion;
        boton.addEventListener("click", () => revisarRespuesta(boton, opcion));
        opciones.appendChild(boton);
      });
    }

    function revisarRespuesta(botonSeleccionado, respuesta) {
      const botones = opciones.querySelectorAll("button");
      botones.forEach((boton) => boton.disabled = true);

      intentos++;

      if (respuesta === preguntaActual.correcta) {
        puntos += 10;
        correctas++;
        botonSeleccionado.classList.add("correcta");
        resultado.textContent = "¡Correcto! Ganaste 10 puntos.";
        score.classList.add("activo");
      } else {
        botonSeleccionado.classList.add("incorrecta");
        resultado.textContent = `Casi. La respuesta correcta era: ${preguntaActual.correcta}.`;

        botones.forEach((boton) => {
          if (boton.textContent === preguntaActual.correcta) {
            boton.classList.add("correcta");
          }
        });
      }

      document.getElementById("puntos").textContent = puntos;
      document.getElementById("correctas").textContent = correctas;
      document.getElementById("intentos").textContent = intentos;
    }

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
        }
      });
    }, { threshold: 0.16 });

    document.querySelectorAll(".scroll-reveal, .tarjeta").forEach((elemento) => {
      observador.observe(elemento);
    });
