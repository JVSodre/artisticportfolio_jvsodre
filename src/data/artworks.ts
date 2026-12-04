export type Area = 'artista-visual' | 'designer';

export type Category =
  | 'pinturas'
  | 'gravuras'
  | 'passararse'
  | 'deslocc'
  | 'begonia'
  | 'ilustracoes'
  | 'design-grafico'
  | 'design-editorial'
  | 'posters';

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
    image: '/img/artesvisuais/comunidadedascocotas.webp',
    imageextra: ['/img/artesvisuais/deslocamento_quadrado.webp'],
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '29,7 X 21cm',
    year: 2024,
    technique: 'Stencil',
    littletechnique: 'Matriz feita em papel paraná, gravado em sulfite A4',
  },
  {
    id: 'gravura-cocotas',
    title: 'Comunidade das Cocotas',
    image: '/img/artesvisuais/gravuracocotas.webp',
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '36,5 X 66,5cm',
    year: 2026,
    technique: 'Xilogravura',
  },
  {
    id: 'natureza-morta',
    title: 'Natureza Morta',
    image: '/img/artesvisuais/naturezamorta.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'resgate',
    title: 'Resgate',
    image: '/img/artesvisuais/resgate.png',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'natureza-copia',
    title: 'Natureza (Estudo)',
    image: '/img/artesvisuais/naturezacopia.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'chesterfield-quadrado',
    title: 'Chesterfield Quadrado',
    image: '/img/artesvisuais/chesterfieldquadrado.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'giantic-bee',
    title: 'Giantic Bee',
    image: '/img/artesvisuais/gianticbee.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    year: 2022,
    technique: 'Aquarela',
  },

  // --- ILUSTRADOR & DESIGNER ---
    // --- PROJETO BEGÔNIA (IFSUL) ---
  {
    id: 'begonia-identidade-visual',
    title: 'Begônia — Identidade Visual & Brandbook',
    image: '/img/design/begonia/begoniafull.webp',
    imageextra: [
      '/img/design/begonia/logogrid.webp',
      '/img/design/begonia/cormarcaelogo.webp',
      '/img/design/begonia/ilustramarca.webp',
      '/img/design/begonia/estampamarca.webp',
    ],
    area: 'designer',
    categories: ['begonia', 'design-grafico'],
    year: 2024,
    technique: 'Identidade Visual',
    littletechnique: 'Projeto de Conclusão de Curso — Técnico em Design Gráfico (IFSUL)',
    description:
      'Sistema de identidade visual desenvolvido em 2024/1 para a Begônia, uma floricultura boutique inspirada nos conceitos de biofilia e plantscaping. O manual contempla construção tipográfica customizada, paleta cromática botânica, ilustrações auxiliares e estampas de superfície.',
  },
  {
    id: 'begonia-aplicacoes',
    title: 'Begônia — Aplicações e Papelaria',
    image: '/img/design/begonia/cadernomockup.webp',
    imageextra: [
      '/img/design/begonia/portacopomockup.webp',
      '/img/design/begonia/ecobagmockup.webp',
    ],
    area: 'designer',
    categories: ['begonia', 'design-grafico'],
    year: 2024,
    technique: 'Design de Produto & Papelaria',
    littletechnique: 'Desdobramentos da marca Begônia (IFSUL)',
    description:
      'Aplicação da identidade visual e da estampa botânica da Begônia em peças físicas e brindes institucionais, incluindo cadernos, porta-copos em cortiça e ecobags.',
  },
  {
    id: 'begonia-editorial',
    title: 'Begônia — Projeto Editorial',
    image: '/img/design/begonia/editorialbegonia1.webp',
    imageextra: [
      '/img/design/begonia/editorialbegonia2.webp',
      '/img/design/begonia/editorialbegonia3.webp',
      '/img/design/begonia/editorialbegonia4.webp',
      '/img/design/begonia/editorialbegonia5.webp',
      '/img/design/begonia/editorialbegonia6.webp',
      '/img/design/begonia/editorialbegonia7.webp',
      '/img/design/begonia/editorialbegonia8.webp',
      '/img/design/begonia/editorialbegonia9.webp',
      '/img/design/begonia/editorialbegonia10.webp',
      '/img/design/begonia/editorialbegonia11.webp',
    ],
    area: 'designer',
    categories: ['begonia', 'design-editorial', 'ilustracoes'],
    dimensions: '15,66 × 21,7 cm',
    year: 2024,
    technique: 'Design Editorial & Ilustração Digital',
    littletechnique: 'Publicação impressa em papel Couchê Brilho (170g/m² capa, 90g/m² miolo)',
    description:
      'Publicação informativa desenvolvida como parte do Projeto de Conclusão de Curso no IFSUL (2024), reunindo guias de cultivo sazonal, curiosidades botânicas e ilustrações autorais com traço orgânico e paleta pastel.',
  },
  {
    id: 'livro-montanha-magica',
    title: 'Capa — A Montanha Mágica',
    image: '/img/design/livromontanhamagica.png',
    area: 'designer',
    categories: ['design-editorial', 'ilustracoes'],
    year: 2024,
    technique: 'Design Editorial / Ilustração Digital',
  },
  {
    id: 'livro-redondezas',
    title: 'Capa — Redondezas',
    image: '/img/design/livroredondezas.webp',
    area: 'designer',
    categories: ['design-editorial'],
    year: 2024,
    technique: 'Design Editorial / Pintura Gouache',
  },
  {
    id: 'hex-girls',
    title: 'Hex Girls',
    image: '/img/design/hexgirls.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    year: 2024,
    technique: 'Ilustração Digital',
  },
  {
    id: 'lemur-wizard',
    title: 'Lemur Wizard',
    image: '/img/design/lemur/lemurwizard.webp',
    // Confirme o nome exato do arquivo "1. Lemur Final Board..." caso queira mantê-lo aqui
    imageextra: ['/img/design/lemur/1. Lemur Final Board Apresentacao.webp'],
    area: 'designer',
    categories: ['ilustracoes'],
    year: 2025,
    technique: 'Ilustração Digital',
  },
  {
    id: 'adesivos-sathon-2026',
    title: 'Adesivos — SATHON 2026 (Senac)',
    image: '/img/design/sathon_ico.png',
    area: 'designer',
    categories: ['ilustracoes', 'design-grafico'],
    year: 2026,
    technique: 'Ilustração Digital',
    littletechnique:
      'Série de adesivos impressos para a Semana Acadêmica do UniSenac Pelotas',
    description:
      'Série de ilustrações digitais desenvolvidas especialmente para produção de adesivos distribuídos durante o SATHON 2026, Semana Acadêmica de Tecnologia e Inovação do UniSenac Campus Pelotas.',
  },
{
    id: 'emotes-twitch',
    title: 'Emotes — Canal da Twitch',
    image: '/img/design/emotestwitch.png',
    area: 'designer',
    categories: ['ilustracoes'],
    year: 2024,
    technique: 'Ilustração Digital',
    littletechnique: 'Conjunto de emotes personalizados para transmissão ao vivo',
    description:
      'Coleção de emotes digitais criados exclusivamente para o meu canal na Twitch, desenvolvidos com foco em expressividade e boa leitura em tamanhos reduzidos no chat.',
  },
  {
    id: 'homenagem-jorge-braga',
    title: 'Personagens de Jorge Braga (Edição Comemorativa)',
    image: '/img/design/ilustracaojorge.png',
    area: 'designer',
    categories: ['ilustracoes', 'design-editorial'],
    technique: 'Ilustração Digital',
    littletechnique: 'Ilustração comemorativa reunindo personagens da obra do autor',
    description:
      'Ilustração especial criada para o escritor Jorge Braga em celebração ao aniversário de sua carreira literária, reunindo em uma mesma cena os principais personagens de suas histórias.',
  },
  // --- POSTERS & MATERIAL GRÁFICO ---
  {
    id: 'pequeno-principe-poster',
    title: 'O Pequeno Príncipe',
    image: '/img/design/posters/front_pequenoprincipe.png',
    imageextra: ['/img/design/posters/verse_pequenoprincipe.png'],
    area: 'designer',
    categories: ['posters', 'design-grafico', 'ilustracoes'],
    year: 2026,
    technique: 'Material de Divulgação - Peça de Teatro',
  },
  {
    id: 'isabel-petry-conversa',
    title: 'Conversa com Isabel Petry',
    image: '/img/design/posters/isabelpetryconversa.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Material de Divulgação',
  },
  {
    id: 'aqui-no-sul-poster',
    title: 'Aqui, no Sul, os Azuis, Roxos e Cinzas Também',
    image: '/img/design/posters/aquinosulposter.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Banner de Exposição',
  },
  {
    id: 'chevy-poster',
    title: 'Nossa vida não vale um Chevrolet',
    image: '/img/design/posters/chevyfront.png',
    imageextra: ['/img/design/posters/chevyback.png'],
    area: 'designer',
    categories: ['posters', 'design-grafico', 'ilustracoes'],
    year: 2026,
    technique: 'Material de Divulgação - Peça de Teatro',
  },
  {
    id: 'conversacoes',
    title: 'ConversAções: Arte e convívio com as cidades',
    image: '/img/design/posters/conversações.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Banner de Evento',
  },
  {
    id: 'encontro-deslocc',
    title: 'Metodologias DESLOCC',
    image: '/img/design/posters/encontrodeslocc.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Material de Divulgação',
  },
  {
    id: 'princesa-conversa',
    title: 'Princesa: Por Debaixo dos Panos (Conversa)',
    image: '/img/design/posters/princesaconversa.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Material de Divulgação',
  },
  {
    id: 'princesa-expo',
    title: 'Princesa: Por Debaixo dos Panos (Exposição)',
    image: '/img/design/posters/princesaexpo.png',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Banner de Exposição',
  },
  {
    id: 'auto-da-compadecida',
    title: 'O Auto da Compadecida: O Julgamento',
    image: '/img/design/posters/autodacompadecida.jpg',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Cartaz',
  },
];