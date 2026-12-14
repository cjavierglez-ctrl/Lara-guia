/* Lara Guía · prototipo
   - Mapa propio en SVG (funciona sin internet).
   - GPS por geocercas: cuando el taxi entra en el radio de una parada, Lara la cuenta.
   - Botón manual en cada parada como respaldo.
   - Voz: audio grabado si existe; si no, la voz del iPad (speechSynthesis). */
(function () {
  "use strict";
  const BASE = window.LARA_RUTA;
  const VERSION_APP = "21 · 14-dic-2026";
  const $ = (id) => document.getElementById(id);
  const CLAVE = "lara-guia:" + BASE.id;
  // Si Javier ha editado paradas en el iPad, se usa su versión guardada.
  let RUTA = (function () {
    try {
      const guardada = JSON.parse(localStorage.getItem(CLAVE + ":ruta"));
      if (guardada && Array.isArray(guardada.paradas)) {
        // Mezcla: lo editado en el iPad manda, pero se añaden las paradas nuevas de la app
        // (salvo las que Javier borró) y se quitan las que la app ha retirado.
        const borradas = new Set(guardada.borradas || []);
        const RETIRADAS = new Set(["p9-parque-nacional"]);
        const paradas = guardada.paradas.filter((p) => !RETIRADAS.has(p.id) || (p.texto && Object.keys(p.texto).length));
        // Si una parada guardada sigue sin texto y la app ya trae texto nuevo, se coge el de la app.
        paradas.forEach((p) => {
          const b = BASE.paradas.find((q) => q.id === p.id);
          if (b && b.saludo) p.saludo = true;
          if (b && b.texto && Object.keys(b.texto).length && !(p.texto && Object.keys(p.texto).length)) {
            p.texto = JSON.parse(JSON.stringify(b.texto)); p.estado = b.estado;
          }
        });
        const ids = new Set(paradas.map((p) => p.id));
        BASE.paradas.forEach((p) => { if (!ids.has(p.id) && !borradas.has(p.id)) paradas.push(JSON.parse(JSON.stringify(p))); });
        return Object.assign({}, BASE, { paradas, borradas: [...borradas] });
      }
    } catch {}
    return JSON.parse(JSON.stringify(BASE));
  })();
  const num = (p) => RUTA.paradas.indexOf(p);

  const estado = {
    idioma: leer("idioma", "es"),
    vozNombre: leer("voz", ""),
    velocidad: parseFloat(leer("velocidad", "0.95")),
    tonoVoz: parseFloat(leer("tono-voz", "1")),
    rutaId: leer("ruta-elegida", ""),
    contadas: new Set(JSON.parse(leer("contadas", "[]"))),
    cola: [],
    sonando: null,
    pausado: false,
    activa: false,
    posicion: null,
    watchId: null,
    simulador: null,
    wakeLock: null,
    audio: null
  };

  function leer(k, def) { try { return localStorage.getItem(CLAVE + ":" + k) ?? def; } catch { return def; } }
  function guardar(k, v) { try { localStorage.setItem(CLAVE + ":" + k, v); } catch {} }
  function guardarContadas() { guardar("contadas", JSON.stringify([...estado.contadas])); }

  // ---------- Distancias ----------
  function distanciaM(a, b) {
    const R = 6371000, rad = Math.PI / 180;
    const dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function textoDistancia(m) { return m < 1000 ? Math.round(m / 10) * 10 + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km"; }

  // ---------- Mapa ----------
  const svg = $("mapa");
  const NS = "http://www.w3.org/2000/svg";
  let proyectar, desproyectar;
  function el(tag, attrs, padre) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (padre || svg).appendChild(e);
    return e;
  }
  function prepararMapa() {
    const puntos = RUTA.trazado.concat(RUTA.paradas.filter((p) => p.coords).map((p) => p.coords));
    const lats = puntos.map((p) => p[0]), lons = puntos.map((p) => p[1]);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLon = Math.min(...lons), maxLon = Math.max(...lons);
    const k = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180);
    const ancho = (maxLon - minLon) * k, alto = maxLat - minLat;
    const escala = 760 / Math.max(ancho, alto);
    const offX = (1000 - ancho * escala) / 2, offY = (1000 - alto * escala) / 2;
    proyectar = (c) => [offX + (c[1] - minLon) * k * escala, offY + (maxLat - c[0]) * escala];
    desproyectar = (xy) => [maxLat - (xy[1] - offY) / escala, minLon + (xy[0] - offX) / (k * escala)];
    dibujarMapa(escala / 111320);
  }
  let capaYo, capaParadas;
  function dibujarMapa(pxPorMetro) {
    svg.innerHTML = "";
    el("text", { x: 500, y: 50, class: "mar-txt", "text-anchor": "middle" }).textContent = "Océano Atlántico ↑";
    const d = RUTA.trazado.map((c, i) => (i ? "L" : "M") + proyectar(c).map((n) => n.toFixed(1)).join(" ")).join(" ");
    el("path", { d, class: "ruta-linea" });
    capaParadas = el("g", {});
    RUTA.paradas.filter((p) => p.coords).forEach((p) => {
      const [x, y] = proyectar(p.coords);
      if (p.automatica && p.radio) el("circle", { cx: x, cy: y, r: Math.max(p.radio * pxPorMetro, 14), class: "geo" }, capaParadas);
    });
    RUTA.paradas.filter((p) => p.coords).forEach((p) => {
      const [x, y] = proyectar(p.coords);
      const g = el("g", { "data-id": p.id, style: "cursor:pointer" }, capaParadas);
      el("circle", { cx: x, cy: y, r: 18, class: "pt" + (p.ubicacionDudosa ? " dudosa" : "") }, g);
      el("text", { x, y, class: "pt-num" }, g).textContent = num(p);
      // Con muchos puntos, solo se rotulan los que ya tienen texto para que el mapa se lea.
      if (!textoDe(p).texto) return;
      const izquierda = x > 620;
      el("text", { x: izquierda ? x - 28 : x + 28, y: y + 8, class: "pt-txt", "text-anchor": izquierda ? "end" : "start" }, g).textContent = p.titulo;
      g.addEventListener("click", () => contarParada(p, "manual"));
    });
    capaYo = el("g", { visibility: "hidden" });
    el("circle", { r: 34, class: "yo-halo" }, capaYo);
    el("circle", { r: 13, class: "yo" }, capaYo);
    pintarEstadoParadas();
  }
  function moverYo(c) {
    const [x, y] = proyectar(c);
    capaYo.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    capaYo.setAttribute("visibility", "visible");
  }

  // ---------- Lista de paradas ----------
  function pintarLista() {
    const ol = $("lista-paradas");
    ol.innerHTML = "";
    RUTA.paradas.forEach((p) => {
      if (p.saludo && !(rutaElegida() && rutaElegida().bienvenida === p.id)) return;
      const li = document.createElement("li");
      li.dataset.id = p.id;
      const b = document.createElement("button");
      b.innerHTML = `<span class="num"></span><span class="info"><span class="tit"></span><small></small></span><span class="accion">▶</span>`;
      b.querySelector(".num").textContent = num(p);
      b.querySelector(".tit").textContent = p.titulo;
      b.addEventListener("click", () => contarParada(p, "manual"));
      li.appendChild(b);
      ol.appendChild(li);
    });
    pintarEstadoParadas();
  }
  function pintarEstadoParadas() {
    RUTA.paradas.forEach((p) => {
      const li = document.querySelector(`#lista-paradas li[data-id="${p.id}"]`);
      const tieneTexto = !!textoDe(p).texto;
      const contada = estado.contadas.has(p.id);
      const sonando = estado.sonando && estado.sonando.id === p.id;
      if (li) {
        li.classList.toggle("contada", contada);
        li.classList.toggle("sonando", !!sonando);
        li.classList.toggle("pendiente", !tieneTexto);
        let sub = !tieneTexto ? "Sin texto todavía" + (p.ubicacionDudosa ? " · 📍 ubicación por confirmar" : "") : sonando ? "Sonando…" : contada ? "Contada" : p.automatica ? (p.coords ? "Salta sola al llegar" : "📍 Falta ubicación: márcala y saltará sola") : "Tócala para lanzarla";
        const t = textoDe(p);
        if (tieneTexto && t.idioma !== estado.idioma) sub += " · sin traducir, se lee en español";
        if (estado.posicion && p.automatica && p.coords) sub += " · a " + textoDistancia(distanciaM(estado.posicion, p.coords));
        li.querySelector("small").textContent = sub;
      }
      const pt = capaParadas && capaParadas.querySelector(`g[data-id="${p.id}"] .pt`);
      if (pt) { pt.classList.toggle("contada", contada); pt.classList.toggle("pendiente", !tieneTexto); }
    });
  }

  // ---------- Textos y voz ----------
  function textoDe(p) {
    if (p.texto[estado.idioma]) return { texto: p.texto[estado.idioma], idioma: estado.idioma, audio: p.audio && p.audio[estado.idioma] };
    if (p.texto.es) return { texto: p.texto.es, idioma: "es", audio: p.audio && p.audio.es };
    return { texto: "", idioma: estado.idioma };
  }
  const LOCALES = { es: "es-ES", en: "en-GB", de: "de-DE", fr: "fr-FR", it: "it-IT", nl: "nl-NL" };
  let voces = [];
  function cargarVoces() {
    if (!("speechSynthesis" in window)) return;
    voces = speechSynthesis.getVoices();
    const sel = $("voz");
    const pref = (LOCALES[estado.idioma] || "es").slice(0, 2);
    const lista = voces.filter((v) => v.lang.toLowerCase().startsWith(pref));
    sel.innerHTML = "";
    const auto = document.createElement("option");
    auto.value = ""; auto.textContent = "Automática";
    sel.appendChild(auto);
    lista.forEach((v) => {
      const o = document.createElement("option");
      o.value = v.name; o.textContent = `${v.name} (${v.lang})`;
      if (v.name === estado.vozNombre) o.selected = true;
      sel.appendChild(o);
    });
  }
  function elegirVoz(idioma) {
    const loc = LOCALES[idioma] || idioma;
    const elegida = voces.find((v) => v.name === estado.vozNombre && v.lang.toLowerCase().startsWith(idioma));
    if (elegida) return elegida;
    const mismas = voces.filter((v) => v.lang.replace("_", "-").toLowerCase() === loc.toLowerCase());
    const prefer = mismas.find((v) => /premium|enhanced|mejorada|monica|mónica|paulina|marisol/i.test(v.name));
    return prefer || mismas[0] || voces.find((v) => v.lang.toLowerCase().startsWith(idioma)) || null;
  }

  function contarParada(p, origen) {
    const t = textoDe(p);
    if (!t.texto) {
      aviso(p.titulo, "Esta parada aún no tiene texto, así que Lara no dice nada aquí." + (p.nota ? " Nota para ti: " + p.nota : "") + (p.ubicacionDudosa ? " 📍 Ubicación por confirmar: ajústala con «Editar paradas»." : ""));
      return;
    }
    if (origen === "manual") {
      // Lo manual va por delante: corta lo que suene y lo cuenta ya.
      estado.cola = [];
      callar();
    } else if (estado.cola.some((q) => q.id === p.id) || (estado.sonando && estado.sonando.id === p.id)) {
      return;
    }
    p._origen = origen;
    estado.cola.push(p);
    if (!estado.sonando) siguiente();
  }

  function siguiente() {
    const p = estado.cola.shift();
    if (!p) { estado.sonando = null; pintarEstadoParadas(); mostrarBotones(); return; }
    const t = textoDe(p);
    estado.sonando = p;
    estado.pausado = false;
    estado.contadas.add(p.id);
    guardarContadas();
    $("ahora-titulo").textContent = `${num(p)}. ${p.titulo}`;
    $("ahora-texto").textContent = t.texto;
    pintarEstadoParadas();
    mostrarBotones();
    const fin = () => { if (estado.sonando === p) { estado.sonando = null; setTimeout(siguiente, 600); } };
    // Antes de una parada automática: un tono suave y una frase cortés para captar la atención
    // sin cortar de golpe la conversación de los clientes.
    const cortes = p._origen === "auto" && p.automatica && $("cortes").checked;
    const entrada = cortes ? fraseEntrada(t.idioma) : "";
    const contar = () => {
      if (estado.sonando !== p) return;
      if (t.audio) {
        const tocar = () => {
          if (estado.sonando !== p) return;
          estado.audio = new Audio(t.audio);
          estado.audio.onended = fin;
          estado.audio.onerror = () => hablar(t.texto, t.idioma, fin);
          estado.audio.play().catch(() => hablar(t.texto, t.idioma, fin));
        };
        entrada ? hablar(entrada, t.idioma, tocar) : tocar();
      } else {
        hablar((entrada ? entrada + " " : "") + t.texto, t.idioma, fin);
      }
    };
    if (cortes) { tono(); setTimeout(contar, 1100); } else contar();
  }

  let ultimaEntrada = -1;
  function fraseEntrada(idioma) {
    const lista = (RUTA.entradas && (RUTA.entradas[idioma] || RUTA.entradas.es)) || [];
    if (!lista.length) return "";
    let i;
    do { i = Math.floor(Math.random() * lista.length); } while (lista.length > 1 && i === ultimaEntrada);
    ultimaEntrada = i;
    return lista[i];
  }

  let ctxAudio = null;
  function tono() {
    try {
      ctxAudio = ctxAudio || new (window.AudioContext || window.webkitAudioContext)();
      if (ctxAudio.state === "suspended") ctxAudio.resume();
      const ahora = ctxAudio.currentTime;
      [[880, 0], [1318.5, 0.28]].forEach(([f, d]) => {
        const o = ctxAudio.createOscillator(), g = ctxAudio.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, ahora + d);
        g.gain.linearRampToValueAtTime(0.25, ahora + d + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, ahora + d + 0.7);
        o.connect(g).connect(ctxAudio.destination);
        o.start(ahora + d); o.stop(ahora + d + 0.75);
      });
    } catch {}
  }

  function hablar(texto, idioma, fin) {
    if (!("speechSynthesis" in window)) { setTimeout(fin, 1500); return; }
    speechSynthesis.cancel();
    // iOS corta frases muy largas: se lee por frases.
    const frases = texto.match(/[^.!?;]+[.!?;]*/g) || [texto];
    const voz = elegirVoz(idioma);
    frases.forEach((f, i) => {
      const u = new SpeechSynthesisUtterance(f.trim());
      u.lang = LOCALES[idioma] || idioma;
      if (voz) u.voice = voz;
      u.rate = estado.velocidad;
      u.pitch = estado.tonoVoz;
      if (i === frases.length - 1) { u.onend = fin; u.onerror = (e) => { if (e.error !== "interrupted" && e.error !== "canceled") fin(); }; }
      speechSynthesis.speak(u);
    });
  }

  function callar() {
    const p = estado.sonando;
    estado.sonando = null;
    if (estado.audio) { estado.audio.pause(); estado.audio = null; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (p) pintarEstadoParadas();
    mostrarBotones();
  }

  function pausarReanudar() {
    if (!estado.sonando) return;
    estado.pausado = !estado.pausado;
    if (estado.audio) estado.pausado ? estado.audio.pause() : estado.audio.play();
    else if ("speechSynthesis" in window) estado.pausado ? speechSynthesis.pause() : speechSynthesis.resume();
    mostrarBotones();
  }

  // ---------- Música de fondo ----------
  const MUSICA = window.LARA_MUSICA || [];
  const musica = { el: null, gain: null, actual: -1, on: leer("musica-on", "1") === "1", vol: parseFloat(leer("musica-vol", "0.25")) };
  function prepararMusica() {
    if (musica.el || !MUSICA.length) return;
    musica.el = new Audio();
    musica.el.preload = "auto";
    musica.el.addEventListener("ended", () => otraCancion());
    musica.el.addEventListener("error", () => setTimeout(() => otraCancion(), 1000));
    // En el iPad el volumen de un <audio> no se puede tocar: se controla con Web Audio.
    try {
      ctxAudio = ctxAudio || new (window.AudioContext || window.webkitAudioContext)();
      const src = ctxAudio.createMediaElementSource(musica.el);
      musica.gain = ctxAudio.createGain();
      musica.gain.gain.value = 0;
      src.connect(musica.gain).connect(ctxAudio.destination);
    } catch { musica.gain = null; }
  }
  function volumenMusica() { return estado.sonando ? musica.vol * 0.3 : musica.vol; }
  function fundir(objetivo, seg) {
    if (musica.gain) {
      const g = musica.gain.gain, t = ctxAudio.currentTime;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(objetivo, t + seg);
    } else if (musica.el) musica.el.volume = Math.min(1, objetivo);
  }
  function otraCancion() {
    if (!musica.el) return;
    let i = 0;
    if (MUSICA.length > 1) { do { i = Math.floor(Math.random() * MUSICA.length); } while (i === musica.actual); }
    musica.actual = i;
    musica.el.src = MUSICA[i].archivo;
    if (musica.gain) musica.gain.gain.value = 0;
    musica.el.play().then(() => fundir(volumenMusica(), 3)).catch(() => {});
    pintarMusica();
  }
  function ajustarMusica() {
    const debe = musica.on && (estado.activa || musica.probando) && MUSICA.length;
    if (!debe) {
      if (musica.el && !musica.el.paused) { fundir(0, 1.5); setTimeout(() => { if (!(musica.on && (estado.activa || musica.probando))) { musica.el.pause(); pintarMusica(); } }, 1600); }
      pintarMusica();
      return;
    }
    prepararMusica();
    if (!musica.el) return;
    if (ctxAudio && ctxAudio.state === "suspended") ctxAudio.resume();
    if (!musica.el.src) otraCancion();
    else if (musica.el.paused) musica.el.play().then(() => fundir(volumenMusica(), 2)).catch(() => {});
    else fundir(volumenMusica(), estado.sonando ? 0.8 : 2.5);
    pintarMusica();
  }
  function pintarMusica() {
    const info = $("musica-info");
    if (!info) return;
    $("musica-vol-valor").textContent = Math.round(musica.vol * 100) + " %";
    if (!MUSICA.length) { info.textContent = "No hay canciones en la biblioteca."; return; }
    const sonando = musica.el && !musica.el.paused && musica.actual >= 0;
    info.textContent = (sonando ? "Sonando: «" + MUSICA[musica.actual].titulo + "»" : "Parada") + ` · ${MUSICA.length} ${MUSICA.length === 1 ? "canción" : "canciones"} en la biblioteca`;
    $("musica-probar").textContent = musica.probando ? "⏹ Parar prueba" : "▶ Probar";
  }

  function mostrarBotones() {
    ajustarMusica();
    $("btn-pausa").hidden = !estado.sonando;
    $("btn-parar").hidden = !estado.sonando;
    $("btn-pausa").textContent = estado.pausado ? "▶ Seguir" : "⏸ Pausa";
    $("btn-empezar").hidden = estado.activa;
    $("btn-terminar").hidden = !estado.activa;
    const r = rutaElegida();
    $("btn-bienvenida").hidden = !(estado.activa && r && r.bienvenida && !estado.contadas.has(r.bienvenida) && !estado.sonando);
  }

  function pintarAuto() {
    const on = $("auto").checked;
    const b = $("btn-auto");
    b.textContent = on ? "⏸ Pausar paradas automáticas" : "▶ Reanudar paradas automáticas";
    b.classList.toggle("pausadas", !on);
    document.body.classList.toggle("auto-pausado", !on);
  }
  function cambiarAuto() {
    $("auto").checked = !$("auto").checked;
    guardar("auto", $("auto").checked ? "1" : "0");
    pintarAuto();
    if ($("auto").checked) {
      aviso("Paradas automáticas en marcha", "Lara volverá a contar sola las paradas al llegar.");
      if (estado.posicion) comprobarGeocercas();
    } else {
      aviso("Paradas automáticas en pausa", "Lara no dirá nada al llegar a las paradas hasta que toques «Reanudar». Puedes seguir contándolas a mano tocándolas en la lista.");
    }
  }
  function pintarVelocidad() {
    const v = estado.velocidad;
    $("velocidad-valor").textContent = Math.abs(v - 1) < 0.01 ? "normal" : Math.round(v * 100) + " %" + (v < 1 ? " (más lenta)" : " (más rápida)");
    $("tono-valor").textContent = Math.abs(estado.tonoVoz - 1) < 0.01 ? "normal" : estado.tonoVoz < 1 ? "más grave" : "más agudo";
  }
  async function pintarInfoGPS() {
    let t = "GPS: " + $("estado-gps").textContent.replace(/^GPS:\s*/, "").replace(" · toca aquí", "");
    try {
      if (navigator.permissions) {
        const r = await navigator.permissions.query({ name: "geolocation" });
        t += " · Permiso: " + ({ granted: "concedido", denied: "denegado", prompt: "lo pedirá al tocar «Empezar viaje»" }[r.state] || r.state);
      }
    } catch {}
    $("cfg-gps").textContent = t;
  }

  function aviso(titulo, texto) {
    $("ahora-titulo").textContent = titulo;
    $("ahora-texto").textContent = texto;
  }

  // ---------- GPS y geocercas ----------
  function alMoverse(coords, precision) {
    estado.posicion = coords;
    moverYo(coords);
    if (precision != null) chip("estado-gps", `GPS: ±${Math.round(precision)} m`, precision <= 60 ? "ok" : "");
    // Con mala precisión no disparamos nada para evitar falsos avisos.
    if (precision == null || precision <= 100) comprobarGeocercas();
    pintarEstadoParadas();
    mostrarSiguiente();
  }
  function comprobarGeocercas() {
    if (!$("auto").checked) return;
    RUTA.paradas.forEach((p) => {
      if (!p.automatica || !p.coords || estado.contadas.has(p.id) || !textoDe(p).texto) return;
      if (distanciaM(estado.posicion, p.coords) <= p.radio) contarParada(p, "auto");
    });
  }
  function mostrarSiguiente() {
    // La más cercana de las que faltan: si hoy no se pasa por una parada, no se queda esperándola.
    const faltan = RUTA.paradas.filter((p) => p.automatica && p.coords && !estado.contadas.has(p.id));
    const sig = estado.posicion
      ? faltan.sort((a, b) => distanciaM(estado.posicion, a.coords) - distanciaM(estado.posicion, b.coords))[0]
      : faltan[0];
    $("dist-siguiente").textContent = sig && estado.posicion
      ? `Siguiente: ${sig.titulo}, a ${textoDistancia(distanciaM(estado.posicion, sig.coords))} en línea recta`
      : "";
  }
  function arrancarGPS() {
    if (!("geolocation" in navigator)) { chip("estado-gps", "GPS: no disponible", "mal"); return; }
    if (estado.watchId != null) navigator.geolocation.clearWatch(estado.watchId);
    estado.gpsSinPermiso = false;
    chip("estado-gps", "GPS: buscando…", "");
    estado.watchId = navigator.geolocation.watchPosition(
      (pos) => { if (!estado.simulador) alMoverse([pos.coords.latitude, pos.coords.longitude], pos.coords.accuracy); },
      (err) => {
        if (err.code === 1) {
          chip("estado-gps", "GPS: sin permiso · toca aquí", "mal");
          estado.gpsSinPermiso = true;
          aviso("El GPS no tiene permiso", "Toca el botón rojo «GPS» de arriba y te explico cómo activarlo en los Ajustes del iPad. Mientras tanto puedes contar las paradas tocándolas.");
        } else chip("estado-gps", "GPS: buscando señal…", "");
      },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 }
    );
  }

  // ---------- Simulación del recorrido ----------
  function simular() {
    if (estado.simulador) { clearInterval(estado.simulador); estado.simulador = null; $("btn-simular").textContent = "🚕 Simular el recorrido (sin moverse)"; return; }
    if (!estado.activa) empezar();
    if ($("config").open) $("config").close();
    const puntos = [];
    for (let i = 0; i < RUTA.trazado.length - 1; i++) {
      const a = RUTA.trazado[i], b = RUTA.trazado[i + 1];
      const n = Math.max(1, Math.round(distanciaM(a, b) / 60));
      for (let j = 0; j < n; j++) puntos.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    puntos.push(RUTA.trazado[RUTA.trazado.length - 1]);
    let i = 0;
    $("btn-simular").textContent = "⏹ Parar simulación";
    chip("estado-gps", "GPS: simulado", "");
    estado.simulador = setInterval(() => {
      // Mientras Lara habla, el taxi simulado avanza despacio para no saltarse paradas.
      if (estado.sonando && i % 4) { i++; return; }
      if (i >= puntos.length) { simular(); return; }
      alMoverse(puntos[i++], null);
    }, 200);
  }

  // ---------- Arranque ----------
  // ---------- Viajes (modelo híbrido) ----------
  function rutasDisponibles() {
    return (RUTA.rutas && RUTA.rutas.length) ? RUTA.rutas : [{ id: "libre", nombre: "Viaje libre", bienvenida: null }];
  }
  function rutaElegida() { return rutasDisponibles().find((r) => r.id === estado.rutaId) || null; }
  function pintarNombreRuta() {
    const r = rutaElegida();
    $("nombre-ruta").textContent = r && estado.activa ? r.nombre : RUTA.nombre;
  }
  function abrirViaje() {
    const caja = $("viaje-rutas");
    caja.innerHTML = "";
    rutasDisponibles().forEach((r) => {
      const b = document.createElement("button");
      b.className = "btn grande" + (r.bienvenida ? " primario" : "");
      b.textContent = (r.bienvenida ? "▶ " : "🚕 ") + r.nombre;
      b.addEventListener("click", () => { $("viaje").close(); nuevoViaje(r); });
      caja.appendChild(b);
    });
    // Si se cerró la app a mitad de un viaje (menos de 12 h), se puede seguir sin repetir puntos.
    const inicio = parseInt(leer("viaje-inicio", "0"), 10);
    const seguir = estado.contadas.size > 0 && rutaElegida() && Date.now() - inicio < 12 * 3600 * 1000;
    $("viaje-seguir-caja").hidden = !seguir;
    if (seguir) $("viaje-seguir-info").textContent = `Hay un viaje a medias (${rutaElegida().nombre}, empezado a las ${new Date(inicio).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}, ${estado.contadas.size} puntos ya contados).`;
    $("viaje").showModal();
  }
  function nuevoViaje(r) {
    estado.rutaId = r.id; guardar("ruta-elegida", r.id);
    guardar("viaje-inicio", String(Date.now()));
    estado.contadas.clear(); guardarContadas(); estado.cola = []; callar();
    pintarLista();
    empezar();
    aviso(r.nombre, r.bienvenida
      ? "Viaje en marcha y GPS activado. Toca «👋 Bienvenida» cuando los clientes estén listos. Luego Lara irá contando los puntos por donde paséis."
      : "Viaje en marcha y GPS activado. Lara irá contando los puntos por donde paséis.");
  }
  function terminarViaje() {
    if (!confirm("¿Terminar este viaje? Lara se callará y el GPS se apagará.")) return;
    estado.cola = []; callar();
    if (estado.watchId != null && "geolocation" in navigator) navigator.geolocation.clearWatch(estado.watchId);
    estado.watchId = null;
    if (estado.simulador) simular();
    estado.activa = false;
    guardar("viaje-inicio", "0");
    chip("estado-gps", "GPS: toca «Empezar viaje»", "");
    musica.probando = false;
    pintarNombreRuta(); mostrarBotones();
    aviso("Viaje terminado", "Cuando suban los siguientes clientes, toca «Empezar viaje».");
  }

  async function empezar() {
    estado.activa = true;
    mostrarBotones();
    // El primer toque desbloquea la voz en el iPad.
    if ("speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); }
    try { ctxAudio = ctxAudio || new (window.AudioContext || window.webkitAudioContext)(); ctxAudio.resume(); } catch {}
    pedirPantallaEncendida();
    arrancarGPS();
    if (!rutaElegida()) { estado.rutaId = rutasDisponibles()[0].id; guardar("ruta-elegida", estado.rutaId); pintarLista(); }
    pintarNombreRuta();
    aviso("Viaje en marcha", "GPS activado. Lara irá contando los puntos por donde paséis.");
  }
  async function pedirPantallaEncendida() {
    try { if ("wakeLock" in navigator) estado.wakeLock = await navigator.wakeLock.request("screen"); } catch {}
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && estado.activa) pedirPantallaEncendida(); });

  function chip(id, texto, clase) {
    const c = $(id);
    c.textContent = texto;
    c.className = "chip" + (clase ? " " + clase : "");
  }
  function red() { navigator.onLine ? chip("estado-red", "Con cobertura", "ok") : chip("estado-red", "Sin cobertura", ""); }

  function iniciar() {
    pintarNombreRuta();
    const selIdioma = $("idioma");
    Object.entries(RUTA.idiomas).forEach(([k, v]) => {
      const o = document.createElement("option");
      o.value = k; o.textContent = v;
      if (k === estado.idioma) o.selected = true;
      selIdioma.appendChild(o);
    });
    selIdioma.addEventListener("change", () => {
      estado.idioma = selIdioma.value; guardar("idioma", estado.idioma); cargarVoces(); pintarEstadoParadas();
      const conTexto = RUTA.paradas.filter((p) => p.texto && p.texto.es);
      const traducidas = conTexto.filter((p) => p.texto[estado.idioma]).length;
      const nombre = RUTA.idiomas[estado.idioma];
      aviso("Idioma: " + nombre, estado.idioma === "es"
        ? "Lara hablará en español."
        : `Lara hablará en ${nombre}. Hay ${traducidas} de ${conTexto.length} paradas traducidas; las que falten se leerán en español.` +
          ((!voces.length || elegirVoz(estado.idioma)) ? "" : " Ojo: este iPad no tiene voz para este idioma (Ajustes → Accesibilidad → Contenido leído → Voces)."));
    });
    $("voz").addEventListener("change", (e) => { estado.vozNombre = e.target.value; guardar("voz", estado.vozNombre); });
    $("velocidad").value = estado.velocidad;
    $("velocidad").addEventListener("input", (e) => { estado.velocidad = parseFloat(e.target.value); guardar("velocidad", estado.velocidad); pintarVelocidad(); });
    $("tono-voz").value = estado.tonoVoz;
    $("tono-voz").addEventListener("input", (e) => { estado.tonoVoz = parseFloat(e.target.value); guardar("tono-voz", estado.tonoVoz); pintarVelocidad(); });
    pintarVelocidad();
    $("btn-probar-voz").addEventListener("click", () => {
      if (estado.sonando) return;
      const frases = { es: "Hola, soy Lara. Así sueno a esta velocidad.", en: "Hello, I'm Lara. This is how I sound at this speed.", de: "Hallo, ich bin Lara. So klinge ich bei diesem Tempo.", fr: "Bonjour, je suis Lara. Voici ma voix à cette vitesse.", it: "Ciao, sono Lara. Ecco come suono a questa velocità.", nl: "Hallo, ik ben Lara. Zo klink ik op deze snelheid." };
      hablar(frases[estado.idioma] || frases.es, frases[estado.idioma] ? estado.idioma : "es", () => {});
    });
    $("btn-config").addEventListener("click", () => { pintarInfoGPS(); pintarMusica(); $("config").showModal(); });
    $("cfg-cerrar").addEventListener("click", () => $("config").close());
    $("btn-ayuda-gps").addEventListener("click", () => { $("config").close(); $("ayuda-gps").showModal(); });
    $("ayuda-cerrar").addEventListener("click", () => $("ayuda-gps").close());
    $("estado-gps").addEventListener("click", () => {
      if (estado.gpsSinPermiso || !("geolocation" in navigator)) $("ayuda-gps").showModal();
      else if (!estado.activa) empezar();
      else { pintarInfoGPS(); $("config").showModal(); }
    });
    $("musica-on").checked = musica.on;
    $("musica-on").addEventListener("change", (e) => { musica.on = e.target.checked; guardar("musica-on", musica.on ? "1" : "0"); ajustarMusica(); });
    $("musica-vol").value = musica.vol;
    $("musica-vol").addEventListener("input", (e) => { musica.vol = parseFloat(e.target.value); guardar("musica-vol", musica.vol); if (musica.el && !musica.el.paused) fundir(volumenMusica(), 0.3); pintarMusica(); });
    $("musica-probar").addEventListener("click", () => { musica.probando = !musica.probando; if (musica.probando && !musica.on) { musica.on = true; $("musica-on").checked = true; guardar("musica-on", "1"); } ajustarMusica(); });
    $("musica-otra").addEventListener("click", () => { if (musica.el && !musica.el.paused) otraCancion(); else { musica.probando = true; ajustarMusica(); } });
    pintarMusica();
    $("auto").checked = leer("auto", "1") === "1";
    $("btn-auto").addEventListener("click", cambiarAuto);
    pintarAuto();
    $("info-version").textContent = "Versión " + VERSION_APP;
    chip("estado-gps", "GPS: toca «Empezar viaje»", "");
    $("cortes").checked = leer("cortes", "1") === "1";
    $("cortes").addEventListener("change", (e) => guardar("cortes", e.target.checked ? "1" : "0"));
    $("btn-empezar").addEventListener("click", abrirViaje);
    $("viaje-cerrar").addEventListener("click", () => $("viaje").close());
    $("viaje-seguir").addEventListener("click", () => { $("viaje").close(); empezar(); aviso(rutaElegida().nombre, "Seguimos con el viaje. Lara no repetirá los puntos que ya ha contado."); });
    $("btn-terminar").addEventListener("click", terminarViaje);
    $("btn-bienvenida").addEventListener("click", () => { const r = rutaElegida(); const p = r && RUTA.paradas.find((q) => q.id === r.bienvenida); if (p) contarParada(p, "manual"); });
    $("btn-pausa").addEventListener("click", pausarReanudar);
    $("btn-parar").addEventListener("click", () => { estado.cola = []; callar(); });
    $("btn-simular").addEventListener("click", simular);
    $("btn-reiniciar").addEventListener("click", () => {
      estado.contadas.clear(); guardarContadas(); estado.cola = []; callar();
      aviso("Listos para salir", "Puntos reiniciados. Lara volverá a contarlos todos en este viaje.");
      pintarEstadoParadas(); mostrarSiguiente();
    });
    window.addEventListener("online", red);
    window.addEventListener("offline", red);
    red();
    prepararMapa();
    pintarLista();
    cargarVoces();
    if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = cargarVoces;
    mostrarBotones();
    prepararEditor();
    registrarOffline();
  }

  async function registrarOffline() {
    const info = $("info-offline");
    if (!("serviceWorker" in navigator)) { info.textContent = "Este navegador no permite guardar la app para usar sin cobertura."; return; }
    try {
      await navigator.serviceWorker.register("sw.js");
      await navigator.serviceWorker.ready;
      info.textContent = "✓ App guardada en el iPad: funciona sin cobertura.";
    } catch (e) {
      info.textContent = "No se pudo guardar para usar sin cobertura (" + e.message + ").";
    }
  }


  // ---------- Editor de paradas ----------
  function guardarRuta() {
    guardar("ruta", JSON.stringify({ paradas: RUTA.paradas, borradas: RUTA.borradas || [], editada: new Date().toISOString() }));
    redibujar();
  }
  function redibujar() { prepararMapa(); pintarLista(); pintarEditor(); mostrarSiguiente(); }

  // Acepta "28.40703, -16.53031" o "28°24'25.3"N 16°31'49.1"W" (como lo da Google Maps).
  function leerCoordenadas(txt) {
    const t = txt.trim().replace(/,/g, (m, i, all) => (/\d,\d/.test(all.slice(i - 1, i + 2)) ? "." : " "));
    const dms = [...t.matchAll(/(\d+(?:\.\d+)?)\s*°\s*(\d+(?:\.\d+)?)?\s*['’′]?\s*(\d+(?:\.\d+)?)?\s*["”″]?\s*([NSEWO])/gi)];
    if (dms.length === 2) {
      const v = dms.map((m) => {
        let n = parseFloat(m[1]) + (parseFloat(m[2] || 0) / 60) + (parseFloat(m[3] || 0) / 3600);
        if (/[SWO]/i.test(m[4])) n = -n;
        return n;
      });
      return [v[0], v[1]].map((n) => +n.toFixed(6));
    }
    const nums = t.match(/-?\d+(?:\.\d+)?/g);
    if (nums && nums.length === 2) return nums.map(Number);
    return null;
  }

  let editando = null;      // parada que se está editando
  let eligiendoEnMapa = false;

  function pintarEditor() {
    const ol = $("ed-lista");
    if (!ol) return;
    ol.innerHTML = "";
    RUTA.paradas.forEach((p, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="num"></span><span class="info"><span class="tit"></span><small></small></span>
        <button class="mini-btn" data-a="subir" aria-label="Subir">↑</button>
        <button class="mini-btn" data-a="bajar" aria-label="Bajar">↓</button>
        <button class="mini-btn" data-a="editar">Editar</button>`;
      li.querySelector(".num").textContent = i;
      li.querySelector(".tit").textContent = p.titulo;
      li.querySelector("small").textContent = ({ aprobado: "Aprobado", borrador: "Borrador", pendiente: "Texto pendiente" }[p.estado] || p.estado || "") + (p.coords ? (p.ubicacionDudosa ? " · 📍 ubicación por confirmar" : "") : " · 📍 sin ubicación: márcala");
      li.querySelector('[data-a="subir"]').disabled = i === 0;
      li.querySelector('[data-a="bajar"]').disabled = i === RUTA.paradas.length - 1;
      li.addEventListener("click", (e) => {
        const a = e.target.dataset && e.target.dataset.a;
        if (a === "subir" || a === "bajar") {
          const j = a === "subir" ? i - 1 : i + 1;
          [RUTA.paradas[i], RUTA.paradas[j]] = [RUTA.paradas[j], RUTA.paradas[i]];
          guardarRuta();
        } else if (a === "editar") abrirFicha(p);
      });
      ol.appendChild(li);
    });
  }

  function abrirFicha(p, nueva) {
    editando = p;
    editando._nueva = !!nueva;
    $("f-titulo").value = p.titulo || "";
    $("f-idioma").textContent = RUTA.idiomas[estado.idioma] || estado.idioma;
    $("f-texto").value = (p.texto && p.texto[estado.idioma]) || "";
    $("f-coords").value = p.coords ? p.coords.join(", ") : "";
    $("f-radio").value = String(p.radio || 300);
    $("f-auto").checked = p.automatica !== false;
    $("f-estado").value = p.estado || "borrador";
    $("f-borrar").hidden = !!nueva;
    $("f-aviso").textContent = "";
    const info = [];
    if (p.nota) info.push("Nota: " + p.nota);
    if (p.capitulo) info.push("Capítulo de la historia: " + p.capitulo);
    if (p.tramo) info.push("Tramo: " + p.tramo + (p.lado && p.lado !== "por confirmar" ? " · lado: " + p.lado : ""));
    if (p.verificacion) info.push((p.ubicacionDudosa ? "📍 " : "✓ ") + "Ubicación: " + p.verificacion);
    $("f-info").textContent = info.join("\n");
    $("f-info").hidden = !info.length;
    $("editor").close();
    $("ficha").showModal();
  }

  function guardarFicha() {
    const p = editando;
    const coordsTxt = $("f-coords").value.trim();
    const coords = coordsTxt ? leerCoordenadas(coordsTxt) : null;
    if (coordsTxt && !coords) { $("f-aviso").textContent = "No entiendo esas coordenadas. Usa el formato de Google Maps o «28.407, -16.530»."; return; }
    const auto = $("f-auto").checked;
    if (auto && !coords) { $("f-aviso").textContent = "Para que salte sola al llegar, la parada necesita ubicación."; return; }
    if (!$("f-titulo").value.trim()) { $("f-aviso").textContent = "Ponle un nombre a la parada."; return; }
    p.titulo = $("f-titulo").value.trim();
    p.texto = p.texto || {};
    const txt = $("f-texto").value.trim();
    if (txt) p.texto[estado.idioma] = txt; else delete p.texto[estado.idioma];
    if (coords && (!p.coords || coords.join() !== p.coords.join())) p.ubicacionDudosa = false;
    p.coords = coords;
    p.radio = parseInt($("f-radio").value, 10);
    p.automatica = auto;
    p.estado = $("f-estado").value;
    p.audio = p.audio || {};
    if (p._nueva) RUTA.paradas.push(p);
    delete p._nueva;
    // Si cambia el texto, que se pueda volver a contar.
    estado.contadas.delete(p.id); guardarContadas();
    guardarRuta();
    $("ficha").close();
    $("editor").showModal();
  }

  function nuevaParada(coords) {
    abrirFicha({ id: "p-" + Date.now().toString(36), titulo: "", lugar: "", automatica: true, coords: coords || null, radio: 300, estado: "borrador", texto: {}, audio: {} }, true);
  }

  function descargarCopia() {
    const datos = JSON.stringify({ id: RUTA.id, paradas: RUTA.paradas, fecha: new Date().toISOString() }, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([datos], { type: "application/json" }));
    a.download = "lara-guia-paradas-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
  }

  function prepararEditor() {
    $("btn-editar").addEventListener("click", () => { pintarEditor(); $("editor").showModal(); });
    $("ed-cerrar").addEventListener("click", () => $("editor").close());
    $("ed-nueva").addEventListener("click", () => nuevaParada(null));
    $("ed-aqui").addEventListener("click", () => {
      if (estado.posicion) return nuevaParada(estado.posicion.map((n) => +n.toFixed(6)));
      if (!("geolocation" in navigator)) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => nuevaParada([+pos.coords.latitude.toFixed(6), +pos.coords.longitude.toFixed(6)]),
        () => alert("No hay señal de GPS ahora mismo. Añádela y pon la ubicación después."),
        { enableHighAccuracy: true, timeout: 15000 }
      );
    });
    $("ed-copia").addEventListener("click", descargarCopia);
    $("ed-importar").addEventListener("change", async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const d = JSON.parse(await f.text());
        if (!Array.isArray(d.paradas)) throw new Error("formato");
        if (!confirm("¿Cambiar las paradas actuales por las de la copia?")) return;
        RUTA.paradas = d.paradas; guardarRuta();
      } catch { alert("Ese archivo no es una copia de paradas de Lara Guía."); }
      e.target.value = "";
    });
    $("ed-original").addEventListener("click", () => {
      if (!confirm("¿Volver a las paradas originales de la app? Se perderán los cambios hechos en este iPad.")) return;
      try { localStorage.removeItem(CLAVE + ":ruta"); } catch {}
      RUTA = JSON.parse(JSON.stringify(BASE));
      redibujar();
    });
    $("f-cancelar").addEventListener("click", () => { $("ficha").close(); $("editor").showModal(); });
    $("f-guardar").addEventListener("click", guardarFicha);
    $("f-borrar").addEventListener("click", () => {
      if (!confirm(`¿Borrar la parada «${editando.titulo}»?`)) return;
      RUTA.paradas = RUTA.paradas.filter((q) => q !== editando);
      RUTA.borradas = (RUTA.borradas || []).concat(editando.id);
      guardarRuta();
      $("ficha").close(); $("editor").showModal();
    });
    $("f-gps").addEventListener("click", () => {
      const poner = (c) => { $("f-coords").value = c.map((n) => n.toFixed(6)).join(", "); };
      if (estado.posicion) return poner(estado.posicion);
      navigator.geolocation && navigator.geolocation.getCurrentPosition((pos) => poner([pos.coords.latitude, pos.coords.longitude]),
        () => { $("f-aviso").textContent = "No hay señal de GPS ahora mismo."; }, { enableHighAccuracy: true, timeout: 15000 });
    });
    $("f-mapa").addEventListener("click", () => {
      eligiendoEnMapa = true;
      $("ficha").close();
      document.body.classList.add("eligiendo");
      aviso("Elige el punto", "Toca en el mapa dónde quieres que salte la parada.");
    });
    svg.addEventListener("click", (e) => {
      if (!eligiendoEnMapa) return;
      e.stopPropagation();
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      $("f-coords").value = desproyectar([q.x, q.y]).map((n) => n.toFixed(6)).join(", ");
      eligiendoEnMapa = false;
      document.body.classList.remove("eligiendo");
      $("ficha").showModal();
    }, true);
  }

  // Para pruebas desde la consola.
  window.LaraGuia = { estado, fraseEntrada, alMoverse, contarParada, ruta: () => RUTA };
  iniciar();
})();
