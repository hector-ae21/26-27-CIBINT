// Recuento de una capa de ATT&CK Navigator, sin dependencias.
// Uso desde la carpeta del curso:
//   node actividades/A05-del-aviso-al-mapa/contar-capa.mjs ruta/capa.json [--lista]
//
// Cuenta identificadores de técnica distintos, no casillas: una técnica que
// aparece en varias tácticas se cuenta una sola vez.

import { readFileSync } from 'node:fs';

const [file, option] = process.argv.slice(2);
if (!file || (option && option !== '--lista') || process.argv.length > 4) {
  console.error('Uso: node contar-capa.mjs capa.json [--lista]');
  process.exit(1);
}

let layer;
try {
  layer = JSON.parse(readFileSync(file, 'utf8'));
} catch (error) {
  console.error(`No se puede leer ${file} como JSON: ${error.message}`);
  process.exit(1);
}

const techniques = Array.isArray(layer.techniques) ? layer.techniques : [];
const byId = new Map();

for (const t of techniques) {
  if (!t || typeof t.techniqueID !== 'string') continue;
  const hasScore = t.score !== undefined && t.score !== null && t.score !== '' && !Number.isNaN(Number(t.score));
  const entry = byId.get(t.techniqueID) ?? { scores: new Set(), tactics: new Set(), comment: false, metadata: false, disabled: false };
  if (hasScore) entry.scores.add(Number(t.score));
  if (t.tactic) entry.tactics.add(t.tactic);
  if (t.comment) entry.comment = true;
  if (Array.isArray(t.metadata) && t.metadata.length > 0) entry.metadata = true;
  if (t.enabled === false) entry.disabled = true;
  byId.set(t.techniqueID, entry);
}

const scored = [...byId.entries()].filter(([, e]) => e.scores.size > 0);
const distribution = new Map();
const inconsistent = [];
for (const [id, e] of scored) {
  if (e.scores.size > 1) inconsistent.push(`${id} (${[...e.scores].join(', ')})`);
  const value = Math.max(...e.scores);
  if (!distribution.has(value)) distribution.set(value, []);
  distribution.get(value).push(id);
}

const sortIds = (a, b) => a.localeCompare(b, 'en', { numeric: true });
const versions = layer.versions ?? {};

console.log(`Capa: ${layer.name ?? '(sin nombre)'}`);
console.log(`Dominio: ${layer.domain ?? '(sin dominio)'} · ATT&CK: ${versions.attack ?? '?'} · Navigator: ${versions.navigator ?? '?'} · formato: ${versions.layer ?? '?'}`);
console.log(`Descripción: ${layer.description ? 'sí' : 'NO'} · Metadatos de capa: ${Array.isArray(layer.metadata) && layer.metadata.length ? layer.metadata.length : 'NO'} · Leyenda: ${Array.isArray(layer.legendItems) && layer.legendItems.length ? layer.legendItems.length + ' elementos' : 'NO'}`);
console.log(`Técnicas con puntuación (identificadores distintos): ${scored.length}`);
console.log(`  con comentario: ${scored.filter(([, e]) => e.comment).length} · con metadatos: ${scored.filter(([, e]) => e.metadata).length} · desactivadas: ${scored.filter(([, e]) => e.disabled).length}`);

for (const value of [...distribution.keys()].sort((a, b) => a - b)) {
  const ids = distribution.get(value).sort(sortIds);
  console.log(`  puntuación ${value}: ${ids.length}`);
  if (option === '--lista') console.log(`    ${ids.join(' ')}`);
}

if (inconsistent.length) {
  console.log(`Aviso: estas técnicas tienen puntuaciones distintas según la táctica (se cuenta la mayor): ${inconsistent.join('; ')}`);
}
