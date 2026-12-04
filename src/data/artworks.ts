export type Area = 'artista-visual' | 'designer';

export type Category =
  | 'pinturas'
  | 'gravuras'
  | 'passararse'
  | 'deslocc'
  | 'begonia'
  | 'ilustracoes'
  | 'design-grafico';

export interface Artwork {
  id: string;
  title: string;
  image: string;
  imageextra?: string[];
  area: Area;
  categories: Category[];
  dimensions?: string;
  year?: number;
  technique?: string;
  littletechnique?: string;
  description?: string;
}

export const artworks: Artwork[] = [
  // --- ARTISTA VISUAL ---
  {
    id: 'comunidade-das-cocotas',
    title: 'Comunidade das Cocotas',
    image: '/img/comunidadedascocotas.webp',
    imageextra: ['/img/deslocamento_quadrado.webp'],
    area: 'artista-visual',
    categories:['passararse', 'deslocc', 'gravuras'],
    dimensions: '29,7 X 21cm',
    year: 2024,
    technique: 'Stencil',
    littletechnique: 'Matriz feita em papel paraná, gravado em sulfite A4',
  },
  {
    id: 'gravura-cocotas',
    title: 'Comunidade das Cocotas',
    image: '/img/gravuracocotas.webp',
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '36,5 X 66,5cm',
    year: 2026,
    technique: 'Xilogravura',
  },
  {
    id: 'natureza-morta',
    title: 'Natureza Morta',
    image: '/img/naturezamorta.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'resgate',
    title: 'Resgate',
    image: '/img/resgate.png',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'natureza-copia',
    title: 'Natureza (Estudo)',
    image: '/img/naturezacopia.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'chesterfield-quadrado',
    title: 'Chesterfield Quadrado',
    image: '/img/chesterfieldquadrado.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },

  // --- ILUSTRADOR & DESIGNER ---
  {
    id: 'livro-montanha-magica',
    title: 'Capa — A Montanha Mágica',
    image: '/img/livromontanhamagica.png',
    area: 'designer',
    categories: ['design-grafico', 'ilustracoes'],
    technique: 'Design Editorial / Ilustração Digital',
  },
  {
    id: 'livro-redondezas',
    title: 'Capa — Redondezas',
    image: '/img/livroredondezas.webp',
    area: 'designer',
    categories: ['design-grafico', 'ilustracoes'],
    technique: 'Design Editorial / Ilustração Digital',
  },
  {
    id: 'giantic-bee',
    title: 'Giantic Bee',
    image: '/img/gianticbee.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    technique: 'Aquarela',
  },
  {
    id: 'hex-girls',
    title: 'Hex Girls',
    image: '/img/hexgirls.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    technique: 'Ilustração Digital',
  },
  {
    id: 'lemur-wizard',
    title: 'Lemur Wizard',
    image: '/img/lemurwizard.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    technique: 'Ilustração Digital',
  },
];