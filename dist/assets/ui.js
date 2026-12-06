const ESCENARIOS_HERO = {
  http: {
    titulo: 'Flujo HTTP/1.1 · Solicitud y respuesta',
    origen: 'Chrome',
    destino: 'Servidor',
    ida: 'GET /prueba-http.txt',
    vuelta: '200 OK · 54 bytes',
    capa: 'Aplicación sobre TCP',
    herramienta: 'DevTools → Red → Headers',
  },
  websocket: {
    titulo: 'Flujo WebSocket · Eco bidireccional',
    origen: 'Chrome',
    destino: 'Eco :8767',
    ida: 'Upgrade → Trama texto (op=1)',
    vuelta: '101 Switching → Eco idéntico',
    capa: 'Full-duplex sobre TCP',
    herramienta: 'DevTools → Red → WS → Messages',
  },
  webrtc: {
    titulo: 'Flujo WebRTC · ICE + DTLS + SCTP',
    origen: 'Par local',
    destino: 'Par remoto',
    ida: 'ICE host + DTLS + SCTP',
    vuelta: 'succeeded · connected · RTCP',
    capa: 'Medios y datos sobre UDP',
    herramienta: 'RTCPeerConnection.getStats()',
  },
  quic: {
    titulo: 'Flujo HTTP/3 · QUIC sobre UDP',
    origen: 'Chrome',
    destino: 'Edge :443',
    ida: 'Alt-Svc h3 → Paquetes QUIC',
    vuelta: '200 OK · protocolo h3',
    capa: 'Transporte cifrado sobre UDP',
    herramienta: 'DevTools (Protocol: h3) + Wireshark',
  },
};

const MODULOS = [
  { id: 'navegacion', num: '01', nombre: 'Navegación', ruta: 'modulos/navegacion/index.html' },
  { id: 'transporte', num: '02', nombre: 'Transporte', ruta: 'modulos/transporte/index.html' },
  { id: 'direccionamiento', num: '03', nombre: 'Direccionamiento', ruta: 'modulos/direccionamiento/index.html' },
  { id: 'mensajeria', num: '04', nombre: 'Mensajería', ruta: 'modulos/mensajeria/index.html' },
  { id: 'video', num: '05', nombre: 'Video', ruta: 'modulos/video/index.html' },
];

function obtenerRaiz() {
  const logo = document.querySelector('.identidad');
  const href = logo?.getAttribute('href') || 'index.html';
  return href.replace(/index\.html$/, '');
}

function aplicarTemaModulo() {
  if (document.body.dataset.modulo) return;
  const match = location.pathname.match(/\/modulos\/([^/]+)/);
  if (match) {
    document.body.dataset.modulo = match[1];
  }
}

function iniciarNavegacionResponsiva() {
  const nav = document.querySelector('.navegacion-portada');
  if (!nav) return;

  const raiz = obtenerRaiz();
  const moduloActual = document.body.dataset.modulo || '';
  const rutaActual = location.pathname;

  // Botón hamburguesa (3 rayitas) para móvil
  const btnMovil = document.createElement('button');
  btnMovil.type = 'button';
  btnMovil.className = 'boton-menu-movil';
  btnMovil.setAttribute('popovertarget', 'menu-sitio');
  btnMovil.setAttribute('popovertargetaction', 'toggle');
  btnMovil.setAttribute('aria-controls', 'menu-sitio');
  btnMovil.setAttribute('aria-expanded', 'false');
  btnMovil.setAttribute('aria-label', 'Abrir menú de navegación');
  btnMovil.innerHTML = '<span class="icono-hamburguesa" aria-hidden="true"><span></span><span></span><span></span></span>';

  const lista = document.createElement('ul');
  lista.id = 'menu-sitio';
  lista.className = 'menu-lista';

  // Ítem desplegable: Módulos
  const liModulos = document.createElement('li');
  const btnModulos = document.createElement('button');
  btnModulos.type = 'button';
  btnModulos.className = 'nav-trigger';
  btnModulos.setAttribute('aria-expanded', 'false');
  btnModulos.setAttribute('aria-controls', 'submenu-modulos');
  btnModulos.innerHTML = '<span>Módulos</span><span class="nav-chevron" aria-hidden="true">▾</span>';

  const submenu = document.createElement('ul');
  submenu.id = 'submenu-modulos';
  submenu.className = 'submenu-modulos';

  for (const mod of MODULOS) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `${raiz}${mod.ruta}`;
    a.dataset.modulo = mod.id;
    if (mod.id === moduloActual) a.setAttribute('aria-current', 'page');

    const punto = document.createElement('span');
    punto.className = 'punto-modulo';
    punto.setAttribute('aria-hidden', 'true');
    a.append(punto, document.createTextNode(`${mod.num} · ${mod.nombre}`));
    li.append(a);
    submenu.append(li);
  }
  liModulos.append(btnModulos, submenu);

  // Ítem Resultados
  const liResultados = document.createElement('li');
  const aResultados = document.createElement('a');
  aResultados.href = `${raiz}resultados/index.html`;
  aResultados.textContent = 'Resultados';
  if (rutaActual.includes('/resultados')) aResultados.setAttribute('aria-current', 'page');
  liResultados.append(aResultados);

  // Ítem Funcionamiento
  const liGuia = document.createElement('li');
  const aGuia = document.createElement('a');
  aGuia.href = `${raiz}guia/index.html`;
  aGuia.textContent = 'Funcionamiento';
  if (rutaActual.includes('/guia')) aGuia.setAttribute('aria-current', 'page');
  liGuia.append(aGuia);

  lista.append(liModulos, liResultados, liGuia);
  nav.innerHTML = '';
  nav.append(btnMovil, lista);

  const mqMovil = window.matchMedia('(max-width: 48rem)');

  const sincronizarModo = () => {
    const esMovil = mqMovil.matches;
    if (esMovil) {
      lista.setAttribute('popover', 'auto');
      submenu.removeAttribute('popover');
      btnModulos.removeAttribute('popovertarget');
      submenu.hidden = true;
      btnModulos.setAttribute('aria-expanded', 'false');
    } else {
      lista.removeAttribute('popover');
      submenu.hidden = false;
      submenu.setAttribute('popover', 'auto');
      btnModulos.setAttribute('popovertarget', 'submenu-modulos');
      btnModulos.setAttribute('aria-expanded', 'false');
    }
    btnMovil.setAttribute('aria-expanded', 'false');
  };

  lista.addEventListener('toggle', (e) => {
    btnMovil.setAttribute('aria-expanded', String(e.newState === 'open'));
  });

  submenu.addEventListener('toggle', (e) => {
    const abierto = e.newState === 'open';
    btnModulos.setAttribute('aria-expanded', String(abierto));
    if (abierto && !CSS.supports('position-area', 'block-end')) {
      const rect = btnModulos.getBoundingClientRect();
      const ancho = submenu.getBoundingClientRect().width || 264;
      submenu.style.top = `${rect.bottom + 8}px`;
      submenu.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - ancho - 12))}px`;
    }
  });

  btnModulos.addEventListener('click', () => {
    if (!mqMovil.matches) return;
    const abrir = submenu.hidden;
    submenu.hidden = !abrir;
    btnModulos.setAttribute('aria-expanded', String(abrir));
  });

  mqMovil.addEventListener('change', sincronizarModo);
  sincronizarModo();
}

function construirBarraLateralModulos() {
  const actual = document.body.dataset.modulo;
  const main = document.querySelector('main.modulo');
  if (!actual || !main || main.querySelector('.modulo-layout')) return;

  const raiz = obtenerRaiz();
  const layout = document.createElement('div');
  layout.className = 'modulo-layout';

  const sidebar = document.createElement('aside');
  sidebar.className = 'barra-modulos';
  sidebar.setAttribute('aria-label', 'Navegación de módulos');

  const titulo = document.createElement('p');
  titulo.className = 'barra-modulos-titulo';
  titulo.textContent = 'Módulos del laboratorio';

  const lista = document.createElement('ul');
  lista.className = 'barra-modulos-lista';

  for (const mod of MODULOS) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `${raiz}${mod.ruta}`;
    a.dataset.modulo = mod.id;
    a.textContent = `${mod.num} · ${mod.nombre}`;
    if (mod.id === actual) a.setAttribute('aria-current', 'page');
    li.append(a);
    lista.append(li);
  }

  const pie = document.createElement('div');
  pie.className = 'barra-modulos-pie';
  pie.innerHTML = `<a href="${raiz}index.html">← Volver a la portada</a><a href="${raiz}resultados/index.html">Ver resultados (18/18)</a>`;

  sidebar.append(titulo, lista, pie);

  const contenido = document.createElement('div');
  contenido.className = 'modulo-contenido';
  while (main.firstChild) contenido.append(main.firstChild);

  layout.append(sidebar, contenido);
  main.append(layout);
}

function iniciarSimuladorPortada() {
  const contenedor = document.querySelector('[data-simulador]');
  if (!contenedor) return;

  const tabs = [...contenedor.querySelectorAll('[role="tab"]')];
  const caption = contenedor.querySelector('[data-sim="titulo"]');
  const origen = contenedor.querySelector('[data-sim="origen"]');
  const destino = contenedor.querySelector('[data-sim="destino"]');
  const ida = contenedor.querySelector('[data-sim="ida"]');
  const vuelta = contenedor.querySelector('[data-sim="vuelta"]');
  const capa = contenedor.querySelector('[data-sim="capa"]');
  const herramienta = contenedor.querySelector('[data-sim="herramienta"]');

  const seleccionar = (tab, enfocar = false) => {
    const datos = ESCENARIOS_HERO[tab.dataset.proto];
    if (!datos) return;
    for (const item of tabs) {
      const activo = item === tab;
      item.setAttribute('aria-selected', String(activo));
      item.tabIndex = activo ? 0 : -1;
    }
    if (caption) caption.textContent = datos.titulo;
    if (origen) origen.textContent = datos.origen;
    if (destino) destino.textContent = datos.destino;
    if (ida) ida.textContent = datos.ida;
    if (vuelta) vuelta.textContent = datos.vuelta;
    if (capa) capa.textContent = datos.capa;
    if (herramienta) herramienta.textContent = datos.herramienta;
    if (enfocar) tab.focus();
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => seleccionar(tab));
    tab.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        seleccionar(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seleccionar(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      }
    });
  }
}

function mejorarFichasModulo() {
  const fichas = [...document.querySelectorAll('section.prueba')];
  if (!fichas.length) return;

  for (const ficha of fichas) {
    const tieneBoton = Boolean(ficha.querySelector('button, form'));
    const tieneTelemetria = Boolean(ficha.querySelector('pre[id^="estado-"], pre[id^="datos-"], pre#resultado'));
    const esDemo = tieneBoton || tieneTelemetria;
    ficha.dataset.tipo = esDemo ? 'demo' : 'manual';

    const h2 = ficha.querySelector(':scope > h2');
    if (h2 && !ficha.querySelector('.prueba-cabecera')) {
      const cabecera = document.createElement('div');
      cabecera.className = 'prueba-cabecera';
      const insignias = document.createElement('div');
      insignias.className = 'prueba-insignias';

      const tipoBadge = document.createElement('span');
      tipoBadge.className = esDemo ? 'insignia insignia-demo' : 'insignia insignia-manual';
      tipoBadge.textContent = esDemo ? 'Demo en vivo' : 'Captura / guía';
      insignias.append(tipoBadge);

      h2.before(cabecera);
      cabecera.append(h2, insignias);
    }

    const salida = ficha.querySelector('pre[id]');
    if (salida) {
      const textoInicial = salida.textContent.trim();
      const observador = new MutationObserver(() => {
        const actual = salida.textContent.trim();
        const completada =
          actual !== textoInicial &&
          !actual.includes('Negociando') &&
          !actual.includes('Conectando') &&
          !actual.includes('Esperando') &&
          !actual.includes('inconclusa') &&
          !actual.includes('No se recibió') &&
          !actual.includes('no pudo');
        if (completada) {
          ficha.dataset.ejecutada = 'true';
          const insignias = ficha.querySelector('.prueba-insignias');
          if (insignias && !insignias.querySelector('.insignia-exito')) {
            const ok = document.createElement('span');
            ok.className = 'insignia insignia-exito';
            ok.textContent = 'Ejecutada ✓';
            insignias.append(ok);
          }
        }
      });
      observador.observe(salida, { childList: true, characterData: true, subtree: true });
    }
  }
}

function mejorarChecklistsPasos() {
  const bloques = [...document.querySelectorAll('details.pasos-prueba')];
  for (const details of bloques) {
    details.open = true;
    const summary = details.querySelector(':scope > summary');
    const items = [...details.querySelectorAll('ol > li')];
    if (!summary || !items.length) continue;

    const progreso = document.createElement('span');
    progreso.className = 'progreso-pasos';
    summary.append(progreso);

    const actualizarProgreso = () => {
      const marcados = items.filter((li) => li.querySelector('input[type="checkbox"]')?.checked).length;
      progreso.textContent = marcados === items.length
        ? `${marcados}/${items.length} listos ✓`
        : `${marcados}/${items.length} pasos`;
    };

    items.forEach((li, index) => {
      const contenido = document.createElement('div');
      contenido.className = 'paso-texto';
      while (li.firstChild) contenido.append(li.firstChild);

      const label = document.createElement('label');
      label.className = 'paso-check';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.setAttribute('aria-label', `Marcar paso ${index + 1} como completado`);
      check.addEventListener('change', actualizarProgreso);

      const num = document.createElement('span');
      num.className = 'paso-num';
      num.textContent = String(index + 1).padStart(2, '0');

      label.append(check, num);
      li.append(label, contenido);
    });

    actualizarProgreso();
  }
}

function iniciarSelectorProtocolos() {
  const nav = document.querySelector('nav.indice-pruebas');
  if (!nav) return;

  const enlaces = [...nav.querySelectorAll('a[href^="#"]')];
  const paneles = enlaces
    .map((a) => ({
      id: a.getAttribute('href').slice(1),
      nombre: a.textContent.trim(),
      el: document.getElementById(a.getAttribute('href').slice(1)),
    }))
    .filter((p) => p.el);

  if (!paneles.length) return;

  const caja = document.createElement('div');
  caja.className = 'selector-protocolo-caja';

  const cabecera = document.createElement('div');
  cabecera.className = 'selector-protocolo-cabecera';
  const contador = document.createElement('span');
  const pista = document.createElement('span');
  pista.className = 'selector-protocolo-pista';
  pista.textContent = 'Elige una prueba para ver solo sus pasos';
  cabecera.append(contador, pista);

  nav.before(caja);
  caja.append(cabecera, nav);

  nav.setAttribute('role', 'tablist');
  nav.innerHTML = '';

  const tabs = paneles.map((p, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.target = p.id;
    const num = document.createElement('span');
    num.className = 'tab-num';
    num.textContent = String(index + 1).padStart(2, '0');
    btn.append(num, document.createTextNode(p.nombre));
    return btn;
  });
  nav.append(...tabs);

  const activar = (targetId, { enfocar = false, actualizarUrl = false } = {}) => {
    const idxActivo = Math.max(0, paneles.findIndex((p) => p.id === targetId));
    const activoObj = paneles[idxActivo];

    contador.textContent = `Protocolo ${idxActivo + 1} de ${paneles.length} · ${activoObj.nombre}`;

    tabs.forEach((tab, i) => {
      const activo = i === idxActivo;
      tab.setAttribute('aria-selected', String(activo));
      tab.tabIndex = activo ? 0 : -1;
      if (activo && enfocar) tab.focus();
    });

    paneles.forEach((p, i) => {
      p.el.hidden = i !== idxActivo;
    });

    if (actualizarUrl) {
      history.replaceState(null, '', `#${activoObj.id}`);
    }
  };

  paneles.forEach((p, index) => {
    const pie = document.createElement('div');
    pie.className = 'nav-ficha';

    const btnPrev = document.createElement('button');
    btnPrev.type = 'button';
    btnPrev.className = 'nav-ficha-btn';
    if (index > 0) {
      btnPrev.textContent = `← Anterior: ${paneles[index - 1].nombre}`;
      btnPrev.addEventListener('click', () => {
        activar(paneles[index - 1].id, { actualizarUrl: true });
        caja.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } else {
      btnPrev.textContent = 'Primera prueba del módulo';
      btnPrev.disabled = true;
    }

    const btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.className = 'nav-ficha-btn';
    if (index < paneles.length - 1) {
      btnNext.textContent = `Siguiente: ${paneles[index + 1].nombre} →`;
      btnNext.addEventListener('click', () => {
        activar(paneles[index + 1].id, { actualizarUrl: true });
        caja.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } else {
      btnNext.textContent = 'Última prueba del módulo ✓';
      btnNext.disabled = true;
    }

    pie.append(btnPrev, btnNext);
    p.el.append(pie);
  });

  for (const tab of tabs) {
    tab.addEventListener('click', () => activar(tab.dataset.target, { actualizarUrl: true }));
    tab.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activar(tabs[(idx + 1) % tabs.length].dataset.target, { enfocar: true, actualizarUrl: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activar(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.target, { enfocar: true, actualizarUrl: true });
      }
    });
  }

  document.addEventListener('click', (e) => {
    const enlace = e.target.closest('a[href^="#"]');
    if (!enlace) return;
    const id = enlace.getAttribute('href').slice(1);
    if (paneles.some((p) => p.id === id)) {
      e.preventDefault();
      activar(id, { actualizarUrl: true });
    }
  });

  const inicial = location.hash ? location.hash.slice(1) : paneles[0].id;
  activar(paneles.some((p) => p.id === inicial) ? inicial : paneles[0].id);
}

function agregarBotonesCopiar() {
  const bloques = [...document.querySelectorAll('.prueba pre > code')];
  for (const code of bloques) {
    const pre = code.parentElement;
    if (!pre || pre.querySelector('.boton-copiar')) continue;
    pre.dataset.conCopiar = 'true';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton-copiar';
    btn.textContent = 'Copiar';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.dataset.copiado = 'true';
        btn.textContent = 'Copiado ✓';
        setTimeout(() => {
          btn.dataset.copiado = 'false';
          btn.textContent = 'Copiar';
        }, 1600);
      } catch {
        btn.textContent = 'Manual';
      }
    });
    pre.append(btn);
  }
}

function iniciarFiltrosResultados() {
  const bloques = [...document.querySelectorAll('.bloque-resultados')];
  const barra = document.querySelector('[data-filtros-resultados]');
  if (!bloques.length || !barra) return;

  const botonesEstado = [...barra.querySelectorAll('[data-filtro-estado]')];
  const botonesModulo = [...barra.querySelectorAll('[data-filtro-modulo]')];
  const buscador = barra.querySelector('[data-buscar-protocolo]');
  const contador = barra.querySelector('[data-contador-resultados]');
  const vacio = document.querySelector('[data-estado-vacio]');

  const totalFilas = bloques.reduce((acc, b) => acc + b.querySelectorAll('tbody tr').length, 0);
  let estadoActivo = 'todos';
  let moduloActivo = 'todos';

  const aplicar = () => {
    const q = (buscador?.value || '').trim().toLowerCase();
    let visibles = 0;

    for (const bloque of bloques) {
      const mod = bloque.dataset.modulo;
      const coincideModulo = moduloActivo === 'todos' || mod === moduloActivo;
      const filas = [...bloque.querySelectorAll('tbody tr')];
      let visiblesBloque = 0;

      for (const fila of filas) {
        const esPendiente = fila.classList.contains('resultado-pendiente');
        const coincideEstado =
          estadoActivo === 'todos' ||
          (estadoActivo === 'observados' && !esPendiente) ||
          (estadoActivo === 'pendientes' && esPendiente);
        const coincideTexto = !q || fila.textContent.toLowerCase().includes(q) || mod.includes(q);
        const mostrar = coincideModulo && coincideEstado && coincideTexto;
        fila.hidden = !mostrar;
        if (mostrar) {
          visibles++;
          visiblesBloque++;
        }
      }

      bloque.hidden = visiblesBloque === 0;
    }

    if (contador) {
      contador.textContent = `${visibles} de ${totalFilas} protocolos`;
    }
    if (vacio) {
      vacio.hidden = visibles > 0;
    }
  };

  for (const btn of botonesEstado) {
    btn.addEventListener('click', () => {
      estadoActivo = btn.dataset.filtroEstado;
      for (const b of botonesEstado) b.setAttribute('aria-pressed', String(b === btn));
      aplicar();
    });
  }

  for (const btn of botonesModulo) {
    btn.addEventListener('click', () => {
      moduloActivo = btn.dataset.filtroModulo;
      for (const b of botonesModulo) b.setAttribute('aria-pressed', String(b === btn));
      aplicar();
    });
  }

  buscador?.addEventListener('input', aplicar);
  aplicar();
}

aplicarTemaModulo();
iniciarNavegacionResponsiva();
construirBarraLateralModulos();
iniciarSimuladorPortada();
mejorarFichasModulo();
mejorarChecklistsPasos();
iniciarSelectorProtocolos();
agregarBotonesCopiar();
iniciarFiltrosResultados();
