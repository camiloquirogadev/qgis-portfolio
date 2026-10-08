// datos del atlas. mismo criterio que maps.js: contenido separado de la vista
// el pdf vive en public/ y se sirve desde la raíz del sitio (base relativa)
export const atlas = {
  eyebrow: 'Atlas de impresión · QGIS',
  title: 'Atlas de provincias',
  lede:
    'Atlas generado con el compositor de QGIS: una lámina por jurisdicción, ' +
    'recorriendo las 24 provincias y la Ciudad Autónoma de Buenos Aires.',
  file: `${import.meta.env.BASE_URL}atlas-provincias.pdf`,
  pages: 24,
  sizeLabel: '9,3 MB',
  specs: [
    { k: 'Láminas', v: '24' },
    { k: 'Formato', v: 'PDF multipágina' },
    { k: 'Herramienta', v: 'QGIS · Atlas' },
    { k: 'Autor', v: 'Camilo Quiroga' },
  ],
}
