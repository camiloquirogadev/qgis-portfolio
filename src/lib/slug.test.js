import { describe, it, expect } from 'vitest'
import { slug } from './slug.js'

describe('slug', () => {
  it('saca acentos y espacios', () => {
    expect(slug('Geografía Física')).toBe('geografia-fisica')
    expect(slug('SIG I')).toBe('sig-i')
    expect(slug('SIG II')).toBe('sig-ii')
  })

  it('no deja guiones sueltos en las puntas', () => {
    expect(slug('  Teledetección  ')).toBe('teledeteccion')
    expect(slug('¿Qué materia?')).toBe('que-materia')
  })

  it('es estable: el mismo texto da siempre el mismo ancla', () => {
    // De esto dependen los href del nav y los id de cada sección.
    expect(slug('Geografía Física')).toBe(slug('Geografía Física'))
  })
})
