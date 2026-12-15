import { describe, it, expect } from 'vitest'
import { maps } from './maps.js'
import { materiaNav } from '../lib/nav.js'
import { slug } from '../lib/slug.js'

// El sitio entero se arma desde este array: si una lámina queda a medio cargar,
// la página se rompe en silencio. Estos tests son la red para "sumar un mapa".

describe('maps', () => {
  it('tiene láminas cargadas', () => {
    expect(maps.length).toBeGreaterThan(0)
  })

  it('no repite ids', () => {
    const ids = maps.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('cada lámina trae lo que el <Plate> necesita para dibujarse', () => {
    for (const m of maps) {
      expect(m.title, `${m.id} sin title`).toBeTruthy()
      expect(m.materia, `${m.id} sin materia`).toBeTruthy()
      expect(m.img, `${m.id} sin imagen importada`).toBeTruthy()
      expect(m.caption, `${m.id} sin epígrafe`).toBeTruthy()
    }
  })

  it('cada lámina tiene alt, que es lo que lee un lector de pantalla', () => {
    for (const m of maps) {
      expect(m.alt, `${m.id} sin alt`).toBeTruthy()
      // Un alt de cuatro palabras no describe un mapa.
      expect(m.alt.length, `${m.id} con alt demasiado corto`).toBeGreaterThan(40)
    }
  })

  it('la fecha es ISO, porque se ordena comparando strings', () => {
    for (const m of maps) {
      expect(m.date, `${m.id} con fecha en otro formato`).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('la ficha técnica son pares k/v', () => {
    for (const m of maps) {
      expect(Array.isArray(m.specs), `${m.id} sin specs`).toBe(true)
      for (const s of m.specs) {
        expect(s.k, `${m.id} con un spec sin clave`).toBeTruthy()
        expect(s.v, `${m.id} con un spec sin valor`).toBeTruthy()
      }
    }
  })

  it('el inset, cuando está, trae imagen y alt', () => {
    for (const m of maps.filter((x) => x.inset)) {
      expect(m.inset.img, `${m.id} con inset sin imagen`).toBeTruthy()
      expect(m.inset.alt, `${m.id} con inset sin alt`).toBeTruthy()
    }
  })
})

describe('materiaNav', () => {
  it('arma una entrada por materia presente en los datos', () => {
    // Si sumo una lámina de una materia nueva, el nav la tiene que incluir sola.
    for (const m of maps) {
      expect(
        materiaNav.some((n) => n.key === m.materia),
        `${m.materia} no está en el nav`
      ).toBe(true)
    }
  })

  it('cada href apunta al ancla que genera slug()', () => {
    for (const n of materiaNav) {
      expect(n.href).toBe(`#${slug(n.key)}`)
    }
  })

  it('no repite materias', () => {
    const keys = materiaNav.map((n) => n.key)
    expect(new Set(keys).size).toBe(keys.length)
  })
})
