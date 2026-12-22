// Lógica del sorteo: lectura de las fuentes y cálculo de premios (importes por décimo de 20 €).

export const FECHA_SORTEO = '2026-12-22';
export const TOTAL_PEDREA = 1794;

export const CATEGORIAS = [
  { id: 'gordo', nombre: 'El Gordo', importe: 400000, huecos: 1 },
  { id: 'segundo', nombre: 'Segundo premio', importe: 125000, huecos: 1 },
  { id: 'tercero', nombre: 'Tercer premio', importe: 50000, huecos: 1 },
  { id: 'cuarto', nombre: 'Cuarto premio', importe: 20000, huecos: 2 },
  { id: 'quinto', nombre: 'Quinto premio', importe: 6000, huecos: 8 },
];

export const cinco = (n) => String(n).padStart(5, '0');

const normalizar = (v) => (/^"?\d{1,5}"?$/.test(String(v ?? '')) ? cinco(String(v).replaceAll('"', '')) : null);

// Evita dar por buenos los resultados de otro año si el fichero no se ha renovado.
function exigirFecha(fecha) {
  if (!String(fecha ?? '').startsWith(FECHA_SORTEO)) throw new Error(`Los datos de Europa Press no son de hoy (${fecha})`);
}

export function repartirMayores(valores, fecha) {
  exigirFecha(fecha);
  if (valores?.length !== 13) throw new Error(`Esperaba 13 premios mayores y hay ${valores?.length}`);
  const mayores = {};
  let i = 0;
  for (const c of CATEGORIAS) {
    mayores[c.id] = valores.slice(i, i + c.huecos).map(normalizar).filter(Boolean);
    i += c.huecos;
  }
  return { mayores, fecha };
}

export function ordenarPedrea(valores, fecha) {
  exigirFecha(fecha);
  return { numeros: [...new Set(valores.map(normalizar).filter(Boolean))].sort(), fecha };
}

function leerLista(js, variable) {
  const lista = js.match(new RegExp(`var\\s+${variable}\\s*=\\s*\\[([^\\]]*)\\]`));
  if (!lista) throw new Error(`No encuentro "${variable}" en la respuesta de Europa Press`);
  const fecha = js.match(new RegExp(`var\\s+${variable}Actualizacion\\s*=\\s*"([^"]+)"`))?.[1] ?? null;
  return [lista[1].split(',').map((v) => v.trim()).filter((v) => v !== ''), fecha];
}

export const leerPrimeros = (js) => repartirMayores(...leerLista(js, 'primeros'));
export const leerPedrea = (js) => ordenarPedrea(...leerLista(js, 'pedrea'));

export function leerRtve(html) {
  if (!html.includes(`viewLoteria${FECHA_SORTEO.slice(0, 4)}`)) throw new Error('El marcador de RTVE no es el de este año');
  const mayores = {};
  CATEGORIAS.forEach((c, i) => {
    const bloque = html.split(`<li class="p${i + 1}">`)[1]?.split('<li class="p')[0] ?? '';
    mayores[c.id] = [...bloque.matchAll(/<span>\s*([\d.]+)\s*<\/span>/g)]
      .map((m) => m[1].replaceAll('.', '')).filter((n) => /^\d{1,5}$/.test(n)).map(cinco);
  });
  return mayores;
}

// Une ambas fuentes. Manda Europa Press; RTVE solo rellena huecos que la otra aún no tenga.
export function combinar(ep, rtve) {
  const mayores = {};
  const avisos = [];
  for (const c of CATEGORIAS) {
    const a = ep?.[c.id] ?? [];
    const b = rtve?.[c.id] ?? [];
    const lista = a.map((numero) => ({ numero, fuentes: b.includes(numero) ? 2 : 1 }));
    for (const numero of b) {
      if (a.includes(numero)) continue;
      if (lista.length < c.huecos) lista.push({ numero, fuentes: 1 });
      else avisos.push(`${c.nombre}: RTVE da el ${numero} y Europa Press ${a.join(', ')}. Compruébalo antes de celebrarlo.`);
    }
    mayores[c.id] = lista;
  }
  return { mayores, avisos };
}

export function evaluar(numero, mayores, pedrea) {
  const n = Number(numero);
  const premios = [];
  const add = (concepto, importe) => premios.push({ concepto, importe });
  const lista = (id) => (mayores[id] ?? []).map((p) => Number(p.numero ?? p));
  const centena = (x) => Math.floor(x / 100);
  let conBola = false;

  const principales = [
    ['gordo', 'El Gordo', 'del Gordo', 400000, 2000],
    ['segundo', 'Segundo premio', 'del segundo', 125000, 1250],
    ['tercero', 'Tercer premio', 'del tercero', 50000, 960],
  ];
  for (const [id, nombre, del, importe, aproximacion] of principales) {
    for (const p of lista(id)) {
      if (n === p) { conBola = true; add(nombre, importe); continue; }
      if (n === (p + 1) % 100000 || n === (p + 99999) % 100000) add(`Anterior o posterior ${del}`, aproximacion);
      if (centena(n) === centena(p)) add(`Misma centena ${del}`, 100);
      if (n % 100 === p % 100) add(`Dos últimas cifras ${del}`, 100);
      if (id === 'gordo' && n % 10 === p % 10) add('Reintegro', 20);
    }
  }
  for (const p of lista('cuarto')) {
    if (n === p) { conBola = true; add('Cuarto premio', 20000); }
    else if (centena(n) === centena(p)) add('Misma centena de un cuarto', 100);
  }
  if (lista('quinto').includes(n)) { conBola = true; add('Quinto premio', 6000); }
  if (!conBola && pedrea.has(cinco(n))) add('Pedrea', 100);

  const bruto = premios.reduce((s, p) => s + p.importe, 0);
  // Hacienda retiene el 20 % de lo que pase de 40.000 € en cada premio.
  const neto = premios.reduce((s, p) => s + p.importe - 0.2 * Math.max(0, p.importe - 40000), 0);
  return { premios, bruto, neto };
}

// Una cesta gana si El Gordo es ese número o termina en esas cifras.
export function evaluarCestas(cestas, gordo) {
  return { gordo: gordo ?? null, lista: cestas.map((valor) => ({ valor, gana: Boolean(gordo?.endsWith(valor)) })) };
}
