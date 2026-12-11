// Revisa el contenido de Scroll útil: node scripts/validar.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'contenido');
const errores = [];
const err = (donde, msg) => errores.push(`${donde}: ${msg}`);
const leer = f => { try { return JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch (e) { err(f, 'JSON inválido: ' + e.message); return null; } };

const cat = leer('catalogo.json');
if (!cat) { console.error(errores.join('\n')); process.exit(1); }
const claves = [...Object.keys(cat.lenguajes || {}), ...Object.keys(cat.frameworks || {})];
const KEY = /^[a-z][a-z0-9]*$/;
const URL_OK = u => typeof u === 'string' && u.startsWith('https://');

for (const [k, l] of Object.entries(cat.lenguajes)) {
  if (!KEY.test(k)) err('catalogo', `clave "${k}" debe ser minúsculas sin guiones`);
  if (!l.nombre) err('catalogo', `${k} sin nombre`);
  if (!URL_OK(l.docs)) err('catalogo', `${k} necesita docs https`);
  for (const f of l.frameworks || []) if (!cat.frameworks[f]) err('catalogo', `${k} usa framework "${f}" que no existe`);
}
for (const [k, f] of Object.entries(cat.frameworks)) {
  if (!KEY.test(k)) err('catalogo', `clave "${k}" debe ser minúsculas sin guiones`);
  if (cat.lenguajes[k]) err('catalogo', `"${k}" está como lenguaje y como framework`);
  if (!f.nombre || !URL_OK(f.docs)) err('catalogo', `${k} necesita nombre y docs https`);
  if (!Object.values(cat.lenguajes).some(l => l.frameworks.includes(k))) err('catalogo', `${k} no está en ningún lenguaje`);
}

const ids = new Set();
let total = 0;
const tipos = { l: 0, q: 0, t: 0 };
for (const k of claves) {
  const f = `${k}.json`;
  if (!existsSync(join(dir, f))) { err(f, 'falta el archivo de tarjetas'); continue; }
  const cards = leer(f);
  if (!Array.isArray(cards)) { err(f, 'debe ser un array'); continue; }
  if (cards.length < 3) err(f, 'pon al menos 3 tarjetas');
  cards.forEach((c, i) => {
    const d = `${f} #${i} (${c.id})`;
    if (c.id !== `${k}-${i}`) err(d, `el id debe ser "${k}-${i}": los ids siguen la posición y nunca se reordenan`);
    if (ids.has(c.id)) err(d, 'id repetido');
    ids.add(c.id);
    if (!['l', 'q', 't'].includes(c.t)) err(d, 't debe ser l, q o t');
    else tipos[c.t]++;
    if (!c.h || c.h.length > 90) err(d, 'h (título) obligatorio, máximo 90 caracteres');
    if (c.b && c.b.length > 420) err(d, 'b (texto) demasiado largo: máximo 420 caracteres');
    if (c.c && c.c.split('\n').length > 16) err(d, 'c (código) máximo 16 líneas');
    if (c.t === 'q') {
      if (!Array.isArray(c.o) || c.o.length < 2 || c.o.length > 4) err(d, 'o necesita de 2 a 4 opciones');
      else if (!Number.isInteger(c.a) || c.a < 0 || c.a >= c.o.length) err(d, 'a debe ser el índice de la opción correcta');
      if (!c.e) err(d, 'e (explicación) obligatoria en ejercicios');
    } else {
      if (!c.b && !c.c) err(d, 'una lección o consejo necesita b o c');
      if (c.o || c.a !== undefined) err(d, 'solo los ejercicios llevan o y a');
    }
    if (c.doc !== undefined && !URL_OK(c.doc)) err(d, 'doc debe ser una URL https');
    const extra = Object.keys(c).filter(x => !['id', 't', 'h', 'b', 'c', 'o', 'a', 'e', 'doc', 'v'].includes(x));
    if (extra.length) err(d, 'campos desconocidos: ' + extra.join(', '));
    total++;
  });
}
const sobran = readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'catalogo.json' && !claves.includes(f.slice(0, -5)));
for (const f of sobran) err(f, 'no está en catalogo.json');

if (errores.length) { console.error(`✗ ${errores.length} problema(s):\n` + errores.join('\n')); process.exit(1); }
console.log(`✓ ${total} tarjetas en ${claves.length} temas (${tipos.l} lecciones, ${tipos.q} ejercicios, ${tipos.t} consejos)`);
