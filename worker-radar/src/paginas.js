const ESTILO = `
  :root {
    --grafito: #12151a; --panel: #1a1f26; --panel-alt: #171c24;
    --borde: #2c333d; --hueso: #e9e5da; --acero: #8a97a5; --ambar: #ffb454;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--grafito); color: var(--hueso);
    font-family: 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif;
    font-size: 1.0625rem; line-height: 1.65;
  }
  .contenedor { max-width: 760px; margin: 0 auto; padding: 0 1.25rem; }
  a { color: var(--ambar); text-decoration: none; }
  a:hover { text-decoration: underline; }
  header { padding: 2.5rem 0 1.5rem; border-bottom: 1px solid var(--borde); margin-bottom: 2rem; }
  .marca { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.8rem; color: var(--acero); }
  h1 { font-family: 'Archivo', sans-serif; font-weight: 800; font-size: clamp(1.8rem, 5vw, 2.6rem); margin: 0.5rem 0; }
  .nota { color: var(--acero); font-size: 0.92rem; max-width: 60ch; }
  .seccion { padding-bottom: 3rem; }
  .seccion h2 {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.85rem;
    text-transform: uppercase; letter-spacing: 0.08em; color: var(--acero);
    border-bottom: 1px solid var(--borde); padding-bottom: 0.6rem; margin-bottom: 1rem;
  }
  .pieza {
    background: var(--panel); border: 1px solid var(--borde);
    border-top: none; padding: 1.1rem 1.25rem;
  }
  .pieza:first-of-type { border-top: 1px solid var(--borde); }
  .cabecera-pieza { display: flex; align-items: baseline; justify-content: space-between; gap: 0.75rem; }
  .pieza .fuente {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.72rem;
    text-transform: uppercase; letter-spacing: 0.06em; color: var(--ambar);
  }
  .pieza .estrellas { font-size: 0.8rem; color: var(--ambar); letter-spacing: 0.05em; white-space: nowrap; }
  .pieza .cola-cabecera { display: flex; align-items: baseline; gap: 0.6rem; }
  .pieza .categoria {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.68rem;
    text-transform: uppercase; letter-spacing: 0.05em; color: var(--acero);
    border: 1px solid var(--borde); border-radius: 999px; padding: 0.1rem 0.5rem;
  }
  .pieza h3 { font-size: 1.05rem; font-weight: 600; margin: 0.3rem 0 0.4rem; }
  .pieza h3 a { color: var(--hueso); }
  .pieza h3 a:hover { color: var(--ambar); }
  .pieza p { color: var(--acero); font-size: 0.92rem; }
  .pieza .contexto { font-size: 0.82rem; font-style: italic; margin-top: 0.5rem; }
  .pieza .importa { font-size: 0.88rem; margin-top: 0.5rem; border-left: 2px solid var(--ambar); padding-left: 0.6rem; }
  .pieza .importa strong { color: var(--hueso); }
  .filtros { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
  .filtros button {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.75rem;
    text-transform: uppercase; letter-spacing: 0.05em; color: var(--acero);
    background: var(--panel); border: 1px solid var(--borde); border-radius: 999px;
    padding: 0.35rem 0.8rem; cursor: pointer;
  }
  .filtros button.activo { color: var(--grafito); background: var(--ambar); border-color: var(--ambar); }
  .hilo-lista { list-style: none; }
  .hilo-lista li { border-bottom: 1px solid var(--borde); padding: 0.9rem 0; }
  .hilo-lista .fecha-hilo { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.72rem; color: var(--acero); }
  .panorama {
    background: var(--panel-alt); border: 1px solid var(--borde); border-left: 3px solid var(--ambar);
    padding: 1.1rem 1.25rem; margin-bottom: 2.5rem;
  }
  .panorama h2 {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.75rem;
    text-transform: uppercase; letter-spacing: 0.08em; color: var(--ambar); margin-bottom: 0.5rem;
  }
  .panorama p { font-size: 0.98rem; }
  .vacio { color: var(--acero); font-style: italic; padding: 1rem 0; }
  .coste {
    font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.72rem;
    color: var(--acero); padding-top: 0.9rem; max-width: 60ch;
  }
  footer { border-top: 1px solid var(--borde); padding: 2rem 0; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.8rem; color: var(--acero); }
  .archivo-lista { list-style: none; }
  .archivo-lista li { border-bottom: 1px solid var(--borde); padding: 0.7rem 0; font-family: 'IBM Plex Mono', ui-monospace, monospace; }
`;

const DESCRIPCION =
  'Píldora diaria de lo que se mueve en IA: laboratorios, papers, blogs de referencia y releases relevantes, ' +
  'resumido y con link al original.';
const ORIGEN = 'https://radar.espacio-latente.com';

/**
 * `rutaCanonica` es la ruta de esta página ('/', '/archivo', '/archivo/FECHA').
 * Sin ella el canonical apuntaría siempre a la home y el archivo entero
 * competiría consigo mismo en los buscadores.
 */
function envoltorio(titulo, cuerpo, rutaCanonica = '/') {
  const tituloCompleto = `${titulo} — Radar · Espacio Latente`;
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${tituloCompleto}</title>
  <meta name="description" content="${escapar(DESCRIPCION)}" />
  <link rel="canonical" href="${escapar(ORIGEN + rutaCanonica)}" />
  <link rel="alternate" type="application/atom+xml" title="El radar — Espacio Latente" href="/feed.xml" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Espacio Latente" />
  <meta property="og:title" content="${escapar(tituloCompleto)}" />
  <meta property="og:description" content="${escapar(DESCRIPCION)}" />
  <meta property="og:url" content="${escapar(ORIGEN + rutaCanonica)}" />
  <meta property="og:locale" content="es_ES" />
  <meta property="og:image" content="https://espacio-latente.com/images/og.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapar(tituloCompleto)}" />
  <meta name="twitter:description" content="${escapar(DESCRIPCION)}" />
  <meta name="twitter:image" content="https://espacio-latente.com/images/og.png" />
  <style>${ESTILO}</style>
</head>
<body>
  <div class="contenedor">
    <header>
      <p class="marca">// espacio-latente.com / radar</p>
      <h1>El radar</h1>
      <p class="nota">
        Píldora diaria de lo que se mueve en IA: laboratorios, papers, blogs de referencia
        y releases relevantes, resumido y con link al original. Se actualiza dos veces al día.
        · <a href="https://espacio-latente.com/">← volver a espacio-latente.com</a>
        · <a href="/archivo">archivo</a>
        · <a href="/feed.xml">RSS</a>
      </p>
    </header>
    ${cuerpo}
    <footer>ESPACIO LATENTE / RADAR — generado automáticamente, revisa siempre el original antes de citarlo.</footer>
  </div>
</body>
</html>`;
}

/** Piezas de antes de este cambio no tienen `relevancia` guardada — sin estrellas, no error. */
function renderEstrellas(relevancia) {
  if (!Number.isInteger(relevancia) || relevancia < 1 || relevancia > 5) return '';
  const llenas = '★'.repeat(relevancia);
  const vacias = '☆'.repeat(5 - relevancia);
  return `<span class="estrellas" title="Relevancia: ${relevancia}/5">${llenas}${vacias}</span>`;
}

function renderPieza(item) {
  const fuentes = [item.fuente, ...(item.fuentesAdicionales || [])].join(' · ');
  const estrellas = renderEstrellas(item.relevancia);
  const categoria = item.categoria ? `<span class="categoria">${escapar(item.categoria)}</span>` : '';
  const verHilo = item.historiaId
    ? ` · <a href="/hilo/${escapar(item.historiaId)}">ver hilo completo</a>`
    : '';
  const contexto = item.contexto
    ? `<p class="contexto">↳ Contexto: <a href="${escapar(hrefSeguro(item.contexto.link))}" target="_blank" rel="noopener noreferrer">${escapar(item.contexto.titulo)}</a>${verHilo}</p>`
    : '';
  const importa = item.porQueImporta
    ? `<p class="importa"><strong>Por qué importa:</strong> ${escapar(item.porQueImporta)}</p>`
    : '';
  return `<article class="pieza" data-categoria="${escapar(item.categoria || '')}">
    <div class="cabecera-pieza">
      <div class="cola-cabecera">
        <span class="fuente">${escapar(fuentes)}</span>
        ${categoria}
      </div>
      ${estrellas}
    </div>
    <h3><a href="${escapar(hrefSeguro(item.link))}" target="_blank" rel="noopener noreferrer">${escapar(item.titulo)}</a></h3>
    <p>${escapar(item.resumen)}</p>
    ${importa}
    ${contexto}
  </article>`;
}

/** `pie` es contenido opcional que va dentro de la sección, tras las piezas (ver `renderCoste`). */
function renderSeccion(titulo, items, pie = '') {
  const cuerpo = items.length
    ? items.map(renderPieza).join('')
    : '<p class="vacio">Nada nuevo en este tramo.</p>';
  return `<section class="seccion"><h2>${escapar(titulo)}</h2>${cuerpo}${pie}</section>`;
}

/**
 * Línea informativa de lo que costó construir el día. Cubre solo las llamadas
 * a modelos de lenguaje que el pipeline contabiliza (relevancia/resumen y
 * panorama): ni los embeddings de la memoria semántica ni la infraestructura
 * de Cloudflare entran en esta cifra, y por eso el texto dice "en modelos" y
 * no "el radar". Sin datos (día viejo, o D1 caído) no se pinta nada.
 */
function renderCoste(costes) {
  if (!costes) return '';
  const miles = (n) => n.toLocaleString('es-ES');
  const usd = costes.costeUsd < 0.0001 ? '<0,0001' : costes.costeUsd.toFixed(4).replace('.', ',');
  return `<p class="coste">Construir este día costó ${miles(costes.tokensIn)} tokens de entrada
    y ${miles(costes.tokensOut)} de salida en ${miles(costes.llamadas)} llamadas a modelos — unos ${usd} $.</p>`;
}

/**
 * Filtro por categoría en el cliente (sin ruta ni backend nuevos): las
 * piezas ya llevan `data-categoria` (`renderPieza`), así que solo hace falta
 * una lista de botones y un `[hidden]` por clic. Si no hay ninguna pieza con
 * categoría (piezas viejas, o el modelo no la devolvió), no se pinta nada.
 */
function renderFiltros(items) {
  const categorias = [...new Set(items.map((it) => it.categoria).filter(Boolean))].sort();
  if (!categorias.length) return '';
  const botones = categorias
    .map((c) => `<button type="button" data-cat="${escapar(c)}">${escapar(c)}</button>`)
    .join('');
  return `<div class="filtros" data-filtros>
    <button type="button" data-cat="todas" class="activo">Todas</button>
    ${botones}
  </div>
  <script>
    document.querySelectorAll('[data-filtros] button').forEach(function (boton) {
      boton.addEventListener('click', function () {
        document.querySelectorAll('[data-filtros] button').forEach(function (b) { b.classList.remove('activo'); });
        boton.classList.add('activo');
        var cat = boton.dataset.cat;
        document.querySelectorAll('.pieza').forEach(function (pieza) {
          pieza.hidden = cat !== 'todas' && pieza.dataset.categoria !== cat;
        });
      });
    });
  </script>`;
}

export function renderDigest({ hoy, ayer, itemsHoy, itemsAyer, soloUnDia, panoramaHoy, costesHoy }) {
  const panorama = panoramaHoy
    ? `<section class="panorama"><h2>Panorama de hoy</h2><p>${escapar(panoramaHoy)}</p></section>`
    : '';
  const filtros = renderFiltros([...itemsHoy, ...itemsAyer]);
  const cuerpo =
    panorama + filtros + (soloUnDia
      ? renderSeccion(hoy, itemsHoy, renderCoste(costesHoy))
      : renderSeccion(`Hoy · ${hoy}`, itemsHoy, renderCoste(costesHoy)) + renderSeccion(`Ayer · ${ayer}`, itemsAyer));
  return envoltorio(soloUnDia ? hoy : 'Hoy', cuerpo, soloUnDia ? `/archivo/${hoy}` : '/');
}

/** Página de un hilo: todas las entregas de una misma historia, en orden cronológico. */
export function renderHilo(entradas) {
  const ordenadas = [...entradas].sort((a, b) => msSeguro(a.fecha) - msSeguro(b.fecha));
  const items = ordenadas
    .map(
      (e) => `<li>
        ${isoSeguro(e.fecha, '') ? `<div class="fecha-hilo">${escapar(isoSeguro(e.fecha, '').slice(0, 10))}</div>` : ''}
        <a href="${escapar(hrefSeguro(e.link))}" target="_blank" rel="noopener noreferrer">${escapar(e.titulo)}</a>
      </li>`
    )
    .join('');
  const cuerpo = `<section class="seccion"><h2>Hilo · ${ordenadas.length} entregas</h2><ul class="hilo-lista">${items}</ul></section>`;
  return envoltorio('Hilo', cuerpo);
}

export function renderArchivoIndice(fechas) {
  const cuerpo = fechas.length
    ? `<section class="seccion"><h2>Archivo</h2><ul class="archivo-lista">${fechas
        .map((f) => `<li><a href="/archivo/${f}">${f}</a></li>`)
        .join('')}</ul></section>`
    : '<section class="seccion"><p class="vacio">Todavía no hay archivo.</p></section>';
  return envoltorio('Archivo', cuerpo, '/archivo');
}

export function renderError(mensaje) {
  return envoltorio('Error', `<section class="seccion"><p class="vacio">Algo falló: ${escapar(mensaje)}</p></section>`);
}

/**
 * robots.txt del subdominio del radar. Sin esto era un 404: los buscadores
 * asumen "todo indexable", pero también conviene apuntarles al archivo y
 * mantener fuera el endpoint de disparo manual.
 */
export function renderRobots() {
  return `User-agent: *
Allow: /
Disallow: /ejecutar
Disallow: /comparar
Disallow: /backfill-fase4

Sitemap: ${ORIGEN}/sitemap.xml
`;
}

/**
 * Sitemap del radar: la home y cada día de archivo que exista en KV. El
 * digest no se reconstruye como sitio estático, así que este es el único
 * sitio donde esa lista existe.
 */
export function renderSitemap(fechas) {
  const urls = [`${ORIGEN}/`, `${ORIGEN}/archivo`, ...fechas.map((f) => `${ORIGEN}/archivo/${f}`)];
  return `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${escaparXml(u)}</loc></url>`).join('\n')}
</urlset>`;
}

/**
 * Atom feed (RFC 4287) con lo mismo que se ve en la home (hoy + ayer).
 * Entradas ordenadas por fecha descendente; si una pieza antigua no tiene
 * `fecha` guardada (formato previo a este cambio), cae al final.
 */
export function renderFeedAtom({ origen, items }) {
  const ordenados = [...items].sort((a, b) => msSeguro(b.fecha) - msSeguro(a.fecha));
  const actualizado = isoSeguro(ordenados[0]?.fecha, new Date().toISOString());

  const entradas = ordenados
    .map(
      (item) => `  <entry>
    <title>${escaparXml(item.titulo)}</title>
    <link href="${escaparXml(item.link)}" />
    <id>${escaparXml(item.link)}</id>
    <updated>${isoSeguro(item.fecha, new Date().toISOString())}</updated>
    <author><name>${escaparXml([item.fuente, ...(item.fuentesAdicionales || [])].join(' · '))}</name></author>
    <summary>${escaparXml(item.resumen)}${item.porQueImporta ? ` Por qué importa: ${escaparXml(item.porQueImporta)}` : ''}${item.contexto ? ` (Contexto: ${escaparXml(item.contexto.titulo)} — ${escaparXml(item.contexto.link)})` : ''}</summary>
  </entry>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>El radar — Espacio Latente</title>
  <subtitle>Píldora diaria de IA: laboratorios, papers, blogs de referencia y releases relevantes.</subtitle>
  <link href="${origen}/feed.xml" rel="self" />
  <link href="${origen}/" />
  <id>${origen}/</id>
  <author><name>Espacio Latente</name></author>
  <updated>${actualizado}</updated>
${entradas}
</feed>`;
}

/** Datos ya guardados pueden traer fechas o enlaces malos: nunca deben tumbar la página. */
function msSeguro(fecha) {
  const t = Date.parse(fecha);
  return Number.isNaN(t) ? 0 : t;
}

function isoSeguro(fecha, porDefecto) {
  const t = Date.parse(fecha);
  return Number.isNaN(t) ? porDefecto : new Date(t).toISOString();
}

function hrefSeguro(url) {
  return /^https?:\/\//i.test(String(url || '').trim()) ? url : '#';
}

function escaparXml(texto) {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapar(texto) {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
