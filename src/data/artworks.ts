export type Area = 'artista-visual' | 'designer';

export type Category =
  | 'pinturas'
  | 'gravuras'
  | 'passararse'
  | 'deslocc'
  | 'estudos'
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
    id: 'mecontadatuajanela',
    title: 'Me conta da tua janela',
    image: '/img/artesvisuais/passararse/mecontadatuajanela.webp',
    imageextra: [
      '/img/artesvisuais/passararse/mecontadatuajanela6.webp',
      '/img/artesvisuais/passararse/mecontadatuajanela2.webp',
      '/img/artesvisuais/passararse/mecontadatuajanela3.webp',
      '/img/artesvisuais/passararse/mecontadatuajanela4.webp',
      '/img/artesvisuais/passararse/mecontadatuajanela5.webp',
      '/img/artesvisuais/passararse/mecontadatuajanela1.webp',
    ],
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'pinturas'],
    dimensions: '20 X 20 cm cada',
    year: 2026,
    technique: 'Acrílica',
    description:
      'Série em andamento desenvolvida a partir de encontros com pássaros que cruzei — ou que me encontraram — em lugares que considero casa. Durante essas vivências, registrei algumas presenças por meio de fotografias e outras apenas em anotações. A partir desses registros, parti para a pesquisa sobre cada espécie para entender melhor seus hábitos e, no ateliê, traduzi essas experiências individuais em pinturas sobre telas de 20 × 20 cm, formando um conjunto aberto que segue se expandindo.',
  },
  {
    id: 'comunidade-das-cocotas',
    title: 'Comunidade das Cocotas',
    image: '/img/artesvisuais/comunidadedascocotas.webp',
    imageextra: ['/img/artesvisuais/deslocamento_quadrado.webp'],
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '29,7 X 21 cm',
    year: 2024,
    technique: 'Stencil',
    littletechnique: 'Matriz feita em papel paraná, gravado em sulfite A4',
    description:
      'Trabalho desenvolvido a partir de uma experiência de deslocamento pelo Quadrado, em Pelotas, proposta pela professora Eduarda (Duda) Gonçalves na disciplina de Fundamentos da Linguagem Visual I. Durante a caminhada, o que mais chamou minha atenção foram os grandes ninhos de cocotas (caturritas) que habitavam o espaço. De volta ao ateliê, traduzi essa observação recortando uma matriz em papel Paraná e realizando a impressão em estêncil sobre papel sulfite A4.',
  },
  {
    id: 'gravura-cocotas',
    title: 'Comunidade das Cocotas',
    image: '/img/artesvisuais/gravuracocotas.webp',
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '36,5 X 66,5 cm',
    year: 2026,
    technique: 'Xilogravura',
    littletechnique: 'Matriz entalhada em fundo de gaveta de MDF',
    description:
      'Desdobramento da pesquisa visual em torno das cocotas (caturritas) e suas construções coletivas. Entalhada a partir do reaproveitamento do fundo de uma gaveta de MDF, a matriz permitiu explorar os sulcos e as marcas da goiva para traduzir para a linguagem da xilogravura a textura orgânica dos ninhos e a espontaneidade das aves.',
  },
  {
    id: 'natureza-morta',
    title: 'Natureza Morta',
    image: '/img/artesvisuais/naturezamorta.webp',
    area: 'artista-visual',
    categories: ['pinturas', 'estudos'],
    technique: 'Acrílica',
    littletechnique: 'Pintura de observação realizada na disciplina de Ateliê de Pintura',
    description:
      'Pintura de observação desenvolvida a partir de uma montagem preparada pelo professor Clóvis na disciplina de Ateliê de Pintura. O exercício focou em traduzir para a tinta acrílica a espontaneidade das formas, os contrastes de luz e as diferentes texturas dos elementos dispostos — com destaque para o caimento do tecido —, servindo também como estudo contínuo sobre transparências e reflexos.',
  },
  {
    id: 'cachoeiradoimigrante',
    title: 'Cachoeira do Imigrante',
    image: '/img/artesvisuais/cachoeiraimigrante/cachoeiraimigrante1.webp',
    imageextra: [
      '/img/artesvisuais/cachoeiraimigrante/cachoeiraimigrante2.webp',
      '/img/artesvisuais/cachoeiraimigrante/cachoeiraimigrante3.webp',
      '/img/artesvisuais/cachoeiraimigrante/cachoeiraimigrante4.webp',
      '/img/artesvisuais/cachoeiraimigrante/cachoeiraimigrante5.webp',
    ],
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
  },
  {
    id: 'resgate',
    title: 'Resgate',
    image: '/img/artesvisuais/resgate.webp',
    area: 'artista-visual',
    categories: ['pinturas'],
    technique: 'Acrílica',
    description:
      'Pintura realizada a partir de um registro em fita VHS resgatado da minha infância — o instante em que minha mãe me ensinava a soprar a vela de aniversário. A cena reúne elementos profundamente ligados à minha memória afetiva e à sensação de lar: a porta verde ao fundo, marca característica da casa, e o antigo fogão onde guardo a lembrança de ver minha dinda preparando salgados.',
  },
  {
    id: 'natureza-copia',
    title: 'Natureza (Estudo)',
    image: '/img/artesvisuais/naturezacopia.webp',
    area: 'artista-visual',
    categories: ['pinturas', 'estudos'],
    technique: 'Acrílica',
    littletechnique: 'Estudo de fatura e pincelada na disciplina de Ateliê de Pintura',
    description:
      'Exercício de reprodução e investigação técnica realizado na disciplina de Ateliê de Pintura, ministrada pelo professor Clóvis. A proposta consistiu em estudar a obra de um artista consagrado buscando aproximar-se ao máximo de sua construção pictórica, analisando atentamente a direção das pinceladas, o ritmo dos traços e a fatura da tinta.',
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
    categories: ['pinturas', 'estudos'],
    year: 2022,
    technique: 'Aquarela',
  },
  {
    id: 'redondezaspintura',
    title: 'Redondezas',
    image: '/img/artesvisuais/redondezass.webp',
    area: 'artista-visual',
    categories: ['pinturas', 'estudos'],
    year: 2022,
    technique: 'Gouache',
  },
  {
    id: 'cocotaprojecao',
    title: 'Projeção "Comunidade das Cocotas',
    image: '/img/artesvisuais/projecaococotas.webp',
    area: 'artista-visual',
    categories: ['passararse', 'deslocc'],
    year: 2025,
    technique: 'Projeção',
    littletechnique: 'Projeção das “Cidades Visíveis” no Simpósio Rotas/Rutas IV',
    description:
      'Trabalho desenvolvido a partir da sobreposição de três registros: as fotografias que fiz dos ninhos no Quadrado, as imagens do estêncil produzido anteriormente e a foto de uma casa na árvore próxima à minha casa. A ideia dessa montagem é pensar que a cidade é uma só — nós habitamos o mesmo espaço que os pássaros — e que precisamos olhar para cima e prestar atenção nessa convivência.',
  },
{
    id: 'pelotasparapassararse',
    title: 'Pelotas para Passararse',
    image: '/img/artesvisuais/pelotaspassararse3.webp',
    imageextra: [
      '/img/artesvisuais/pelotaspassararse1.webp',
      '/img/artesvisuais/pelotaspassararse2.webp',
      '/img/artesvisuais/pelotaspassararse4.webp',
    ],
    area: 'artista-visual',
    categories: ['passararse', 'deslocc'],
    dimensions: '29,7 X 21 cm',
    year: 2026,
    technique: 'Impresso em sulfite',
    description:
      'Zine de bolso produzido a partir de uma folha A4 estruturada apenas por dobras, sem cortes. O trabalho traz no verso um mapa ilustrado da região central de Pelotas e funciona como um convite interativo para que quem o recebe registre — por meio de desenhos ou anotações — seus encontros cotidianos com os pássaros na cidade, redesenhando a cartografia urbana a partir da presença do não-humano e compartilhando esses registros por e-mail.',
  },
  {
    id: 'trafegococotas',
    title: 'Tráfego de Cocotas',
    image: '/img/artesvisuais/trafegodecocotas/trafegodecocotas3.webp',
    imageextra: [
      '/img/artesvisuais/trafegodecocotas/trafegodecocotas2.webp',
      '/img/artesvisuais/trafegodecocotas/trafegodecocotas1.webp',
      '/img/artesvisuais/trafegodecocotas/trafegodecocotas4.webp',
      '/img/artesvisuais/trafegodecocotas/trafegodecocotas5.webp',
    ],
    area: 'artista-visual',
    categories: ['passararse', 'deslocc', 'gravuras'],
    dimensions: '29,7 X 21 cm',
    year: 2026,
    technique: 'Serigrafia',
    littletechnique: 'Técnica de lambe-lambe (Imediações do Jardim do CA-UFPel)',
    description:
      'Intervenção pensada como uma placa de sinalização em um espaço de grande circulação, os jardins do Centro de Artes (CA), provocando quem passa a parar e olhar para cima — já que muitas vezes atravessamos o lugar sem notar o canto e o voo das cocotas ali presentes. O título também cria um jogo de palavras com o tráfico ilegal de aves silvestres, crime que historicamente atingiu em cheio as caturritas no Sul do Brasil, forçando deslocamentos e retirando essas aves de seu território de origem.',
  },
  // --- ILUSTRADOR & DESIGNER ---
  {
    id: 'emotes-twitch',
    title: 'Emotes — Canal da Twitch',
    image: '/img/design/emotestwitch.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    year: 2024,
    technique: 'Ilustração Digital',
    littletechnique: 'Conjunto de emotes personalizados para transmissão ao vivo',
    description:
      'Coleção de emotes digitais criados exclusivamente para o meu canal na Twitch, desenvolvidos com foco em expressividade e boa leitura em tamanhos reduzidos no chat.',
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
    id: 'homenagem-jorge-braga',
    title: 'Personagens de Jorge Braga (Edição Comemorativa)',
    image: '/img/design/ilustracaojorge.webp',
    area: 'designer',
    categories: ['ilustracoes'],
    technique: 'Ilustração Digital',
    littletechnique: 'Ilustração comemorativa reunindo personagens da obra do autor',
    description:
      'Ilustração especial criada para o escritor Jorge Braga em celebração ao aniversário de sua carreira literária, reunindo em uma mesma cena os principais personagens de suas histórias.',
  },
  {
    id: 'pequeno-principe-poster',
    title: 'O Pequeno Príncipe',
    image: '/img/design/posters/front_pequenoprincipe.webp',
    imageextra: ['/img/design/posters/verse_pequenoprincipe.webp'],
    area: 'designer',
    categories: ['posters', 'design-grafico', 'ilustracoes'],
    year: 2026,
    technique: 'Ilustração Digital & Design Gráfico',
    littletechnique: 'Material frente e verso impresso e desdobramentos digitais (Instagram e Stories)',
    description:
      'Identidade visual e material de divulgação desenvolvidos em 2026 para a montagem em teatro de sombras de O Pequeno Príncipe, dirigida por Amanda Knopp e Carlos M. Agrello na disciplina de Encenação Teatral II, sob orientação da professora Yaska Antunes. O projeto abrangeu a ilustração autoral, a construção de texturas e a diagramação frente e verso da peça impressa (incluindo a ficha técnica no verso), além das adaptações para feed e Stories no Instagram.',
  },
  {
    id: 'chevy-poster',
    title: 'Nossa vida não vale um Chevrolet',
    image: '/img/design/posters/chevyfront.webp',
    imageextra: ['/img/design/posters/chevyback.webp'],
    area: 'designer',
    categories: ['posters', 'design-grafico', 'ilustracoes'],
    year: 2026,
    technique: 'Ilustração Digital & Design Gráfico',
    littletechnique: 'Material frente e verso de divulgação — Encenação Teatral I',
    description:
      'Material gráfico frente e verso criado para a montagem de Nossa Vida Não Vale um Chevrolet, dirigida por Amanda Knopp na disciplina de Encenação Teatral I — projeto em que a obra literária de Mário Bortolotto foi adaptada para a cena teatral. O trabalho envolveu ilustração e composição visual',
  },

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
    image: '/img/design/livromontanhamagica.webp',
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
    id: 'lemur-wizard',
    title: 'Lemur Wizard',
    image: '/img/design/lemur/lemurwizard.webp',
    imageextra: ['/img/design/lemur/1. Lemur Final Board Apresentacao.webp'],
    area: 'designer',
    categories: ['ilustracoes'],
    year: 2025,
    technique: 'Ilustração Digital',
  },
  {
    id: 'adesivos-sathon-2026',
    title: 'Adesivos — SATHON 2026 (Senac)',
    image: '/img/design/sathon_ico.webp',
    area: 'designer',
    categories: ['ilustracoes', 'design-grafico'],
    year: 2026,
    technique: 'Ilustração Digital',
    littletechnique:
      'Série de adesivos impressos para a Semana Acadêmica do UniSenac Pelotas',
    description:
      'Série de ilustrações digitais desenvolvidas especialmente para produção de adesivos distribuídos durante o SATHON 2026, Semana Acadêmica de Tecnologia e Inovação do UniSenac Campus Pelotas.',
  },

  // --- POSTERS & MATERIAL GRÁFICO ---
  {
    id: 'princesa-conversa',
    title: 'Princesa: Por Debaixo dos Panos (Conversa)',
    image: '/img/design/posters/princesaconversa.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Material de Divulgação',
  },
  {
    id: 'isabel-petry-conversa',
    title: 'Conversa com Isabel Petry',
    image: '/img/design/posters/isabelpetryconversa.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Material de Divulgação',
  },
  {
    id: 'aqui-no-sul-poster',
    title: 'Aqui, no Sul, os Azuis, Roxos e Cinzas Também (Exposição)',
    image: '/img/design/posters/aquinosulposter.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Banner de Exposição',
  },
  {
    id: 'conversacoes',
    title: 'ConversAções: Arte e convívio com as cidades',
    image: '/img/design/posters/conversações.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Banner de Evento',
  },
  {
    id: 'encontro-deslocc',
    title: 'Metodologias DESLOCC',
    image: '/img/design/posters/encontrodeslocc.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Material de Divulgação',
  },
  {
    id: 'princesa-expo',
    title: 'Princesa: Por Debaixo dos Panos (Exposição)',
    image: '/img/design/posters/princesaexpo.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2025,
    technique: 'Banner de Exposição',
  },
  {
    id: 'auto-da-compadecida',
    title: 'O Auto da Compadecida: O Julgamento',
    image: '/img/design/posters/autodacompadecida.webp',
    area: 'designer',
    categories: ['posters', 'design-grafico'],
    year: 2026,
    technique: 'Cartaz',
  },
];