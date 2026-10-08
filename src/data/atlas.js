// datos del atlas. mismo criterio que maps.js: contenido separado de la vista
// el pdf vive en public/ y se sirve desde la raíz del sitio (base relativa)
import preview from '../assets/atlas-preview.png'

export const atlas = {
  materia: 'SIG II',
  eyebrow: 'Atlas de impresión · QGIS',
  title: 'Atlas de provincias',
  lede:
    'Atlas de áreas naturales protegidas generado con la herramienta Atlas de QGIS: ' +
    'un único diseño cartográfico produce una lámina por jurisdicción, recorriendo ' +
    'las 23 provincias y la Ciudad Autónoma de Buenos Aires.',
  file: `${import.meta.env.BASE_URL}atlas-provincias.pdf`,
  repo: 'https://github.com/camiloquirogadev/atlas-provincias',
  pages: 24,
  sizeLabel: '9,3 MB',
  preview,
  previewAlt:
    'Lámina del atlas para la Provincia de Buenos Aires: áreas naturales protegidas en verde, ' +
    'red vial, mapa de ubicación bicontinental y recuadro con el total de áreas protegidas.',
  previewCaption:
    'Lámina de muestra · Provincia de Buenos Aires — una de las 24 hojas del atlas',
  specs: [
    { k: 'Láminas', v: '24' },
    { k: 'Formato', v: 'PDF multipágina' },
    { k: 'Herramienta', v: 'QGIS · Atlas' },
    { k: 'Autor', v: 'Camilo Quiroga' },
  ],
}
