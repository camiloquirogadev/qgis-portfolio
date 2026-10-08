// nav por materia, armado desde los datos (no hardcodeo).
// las materias con láminas enlazan a su sección del portafolio (ancla);
// el atlas (SIG II) es una página propia (#/atlas).
import { maps } from '../data/maps.js'
import { atlas } from '../data/atlas.js'
import { slug } from './slug.js'

const materias = []
for (const m of maps) {
  if (!materias.includes(m.materia)) materias.push(m.materia)
}

export const materiaNav = [
  ...materias.map((m) => ({ key: m, label: m, href: `#${slug(m)}` })),
  // SIG II (atlas) salta a su sección del home; desde ahí el botón va a la página
  { key: atlas.materia, label: atlas.materia, href: `#${slug(atlas.materia)}` },
]
