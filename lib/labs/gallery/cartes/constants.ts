import type { LabGalleryItem } from '@/lib/labs/types'

/** The labs of this group as they appear on the laboratory page. A lab listed here counts as built. */
export const CARTES_GALLERY: LabGalleryItem[] = [
  {
    spec: { id: 'france-map', layer: 'villes', mode: 'explorer' },
    title: { fr: 'Les villes de France', es: 'Las ciudades de Francia' },
    summary: {
      fr: 'Touche les grandes villes de la carte pour lire leur fiche.',
      es: 'Toca las grandes ciudades del mapa para leer su ficha.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'france-map', layer: 'villes', mode: 'trouver' },
    title: { fr: 'Où est cette ville ?', es: '¿Dónde está esta ciudad?' },
    summary: {
      fr: 'Une ville est demandée : touche la carte, la plus proche décide.',
      es: 'Se pide una ciudad: toca el mapa y decide la más cercana.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'france-map', layer: 'fleuves', mode: 'explorer' },
    title: { fr: 'Les fleuves de France', es: 'Los ríos de Francia' },
    summary: {
      fr: 'Suis la Seine, la Loire, la Garonne, le Rhône et le Rhin.',
      es: 'Sigue el Sena, el Loira, el Garona, el Ródano y el Rin.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'france-map', layer: 'reliefs', mode: 'explorer' },
    title: { fr: 'Les reliefs de France', es: 'Los relieves de Francia' },
    summary: {
      fr: 'Repère les Alpes, les Pyrénées, le Massif central, le Jura et les Vosges.',
      es: 'Ubica los Alpes, los Pirineos, el Macizo Central, el Jura y los Vosgos.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'france-map', layer: 'voisins', mode: 'trouver' },
    title: { fr: 'Les voisins de la France', es: 'Los vecinos de Francia' },
    summary: {
      fr: 'Trouve les pays voisins, la Manche, l’Atlantique et la Méditerranée.',
      es: 'Encuentra los países vecinos, el Canal de la Mancha, el Atlántico y el Mediterráneo.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'world-map', mode: 'explorer' },
    title: { fr: 'Le planisphère', es: 'El planisferio' },
    summary: {
      fr: 'Touche les continents, les océans et les lignes imaginaires pour lire leur fiche.',
      es: 'Toca los continentes, los océanos y las líneas imaginarias para leer su ficha.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
  {
    spec: { id: 'world-map', mode: 'trouver' },
    title: { fr: 'Trouve le continent', es: 'Encuentra el continente' },
    summary: {
      fr: 'Un nom est demandé : touche la carte à sa place, et le lab te dit où chercher.',
      es: 'Se pide un nombre: toca el mapa en su lugar y el lab te dice dónde buscar.',
    },
    subject: 'histoire-geo',
    levels: ['cm2', '6e'],
  },
]
