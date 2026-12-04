import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  artworks,
  type Area,
  type Artwork,
  type Category,
} from '../data/artworks';

const urlToArea: Record<string, Area> = {
  'artista-visual': 'artista-visual',
  designer: 'designer',
};

const titles: Record<string, string> = {
  'artista-visual': 'Artes Visuais',
  designer: 'Designer & Ilustrador',
  passararse: 'Passararse',
  pinturas: 'Pinturas',
  gravuras: 'Gravuras',
  deslocc: 'DESLOCC',
  estudos: 'Estudos',
  begonia: 'Projeto Begônia',
  ilustracoes: 'Ilustrações Digitais',
  'design-grafico': 'Design Gráfico & Editorial',
  'design-editorial': 'Design Editorial',
  posters: 'Posters & Banners',
};

export function Gallery() {
  const { area, category } = useParams();
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [colCount, setColCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  const isDesign = area === 'designer';
  const mappedArea = area ? urlToArea[area] : undefined;

  // Atualiza a quantidade de colunas conforme o tamanho da tela
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setColCount(3);
      else if (window.innerWidth >= 640) setColCount(2);
      else setColCount(1);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Volta para a grade automaticamente se o usuário trocar de categoria na Sidebar
  useEffect(() => {
    setSelectedArtwork(null);
  }, [area, category]);

  const handleSelectArtwork = (art: Artwork) => {
    setSelectedArtwork(art);
    setActiveImage(art.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredArtworks = artworks.filter((art) => {
    if (mappedArea && art.area !== mappedArea) return false;
    if (category && !art.categories.includes(category as Category)) return false;
    return true;
  });

  const heading = category
    ? titles[category]
    : area
      ? titles[area]
      : 'Todos os Trabalhos';

  // --- VISUALIZAÇÃO EXPANDIDA (OCUPA O ESPAÇO DA GALERIA SEM SOBRAS LATERAIS) ---
  if (selectedArtwork) {
    const allImages = [
      selectedArtwork.image,
      ...(selectedArtwork.imageextra ?? []),
    ];

    return (
      <section className="p-6 md:p-10 font-caudex">
        <button
          onClick={() => setSelectedArtwork(null)}
          className={`mb-6 inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded border transition-colors cursor-pointer ${
            isDesign
              ? 'border-white/20 text-neutral-300 hover:text-white hover:bg-white/10'
              : 'border-black/20 text-neutral-700 hover:text-black hover:bg-black/5'
          }`}
        >
          ← Voltar para {heading}
        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-auto lg:max-w-[65%] shrink-0 space-y-4">
            <img
              src={activeImage || selectedArtwork.image}
              alt={selectedArtwork.title}
              className="w-auto max-w-full max-h-[80vh] object-contain block"
            />

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((imgUrl, index) => (
                  <button
                    key={imgUrl}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 rounded overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      activeImage === imgUrl
                        ? isDesign
                          ? 'border-white opacity-100'
                          : 'border-black opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${selectedArtwork.title} - detalhe ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-65 max-w-xl space-y-5 lg:sticky lg:top-10">
            <div>
              <h2
                className={`text-3xl font-bold ${
                  isDesign ? 'text-white' : 'text-black'
                }`}
              >
                {selectedArtwork.title}
              </h2>

              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isDesign ? 'text-neutral-400' : 'text-neutral-700'
                }`}
              >
                {[
                  'João Sodré.',
                  <em key="title" className="italic">
                    {selectedArtwork.title}
                  </em>,
                  selectedArtwork.year,
                  selectedArtwork.technique,
                  selectedArtwork.dimensions,
                  selectedArtwork.littletechnique,
                  'Pelotas.',
                ]
                  .filter(Boolean)
                  .reduce<React.ReactNode[]>((acc, item, index) => {
                    if (index === 0) return [item];
                    if (index === 1) return [...acc, ' ', item];
                    return [...acc, '. ', item];
                  }, [])}
              </p>
            </div>

            <hr
              className={isDesign ? 'border-white/15' : 'border-black/15'}
            />

            <dl
              className={`space-y-2 text-sm ${
                isDesign ? 'text-neutral-300' : 'text-neutral-800'
              }`}
            >
              {selectedArtwork.year && (
                <div>
                  <dt className="inline font-semibold">Ano: </dt>
                  <dd className="inline">{selectedArtwork.year}</dd>
                </div>
              )}
              {selectedArtwork.technique && (
                <div>
                  <dt className="inline font-semibold">Técnica: </dt>
                  <dd className="inline">{selectedArtwork.technique}</dd>
                </div>
              )}
              {selectedArtwork.littletechnique && (
                <div>
                  <dt className="inline font-semibold">Especificação: </dt>
                  <dd className="inline">{selectedArtwork.littletechnique}</dd>
                </div>
              )}
              {selectedArtwork.dimensions && (
                <div>
                  <dt className="inline font-semibold">Dimensões: </dt>
                  <dd className="inline">{selectedArtwork.dimensions}</dd>
                </div>
              )}
            </dl>

            {selectedArtwork.description && (
              <div
                className={`pt-4 border-t text-sm leading-relaxed whitespace-pre-line ${
                  isDesign
                    ? 'border-white/15 text-neutral-300'
                    : 'border-black/15 text-neutral-800'
                }`}
              >
                {selectedArtwork.description}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // --- GRADE PADRÃO DA GALERIA (MASONRY HORIZONTAL: 1, 2, 3 LADO A LADO) ---
  return (
    <section className="p-6 md:p-10 font-caudex">
      <header className="mb-8 max-w-2xl">
        <h2
          className={`text-4xl font-bold ${
            isDesign ? 'text-white' : 'text-black'
          }`}
        >
          {heading}
        </h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {Array.from({ length: colCount }, (_, colIndex) => (
          <div key={colIndex} className="space-y-6">
            {filteredArtworks
              .filter((_, index) => index % colCount === colIndex)
              .map((art) => (
                <figure
                  key={art.id}
                  onClick={() => handleSelectArtwork(art)}
                  className={`group relative cursor-pointer overflow-hidden transition-colors duration-300 ${
                    isDesign ? 'bg-neutral-900' : 'bg-[#ededed]'
                  }`}
                >
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption
                    className={`p-3 transition-colors duration-300 ${
                      isDesign
                        ? 'text-neutral-200 bg-neutral-900'
                        : 'text-black bg-[#ededed]'
                    }`}
                  >
                    <p className="text-xs leading-relaxed">
                      {[
                        'João Sodré.',
                        <em key="title" className="font-bold italic">
                          {art.title}
                        </em>,
                        art.year,
                        art.technique,
                        art.dimensions,
                        art.littletechnique,
                        'Pelotas-RS.',
                      ]
                        .filter(Boolean)
                        .reduce<React.ReactNode[]>((acc, item, index) => {
                          if (index === 0) return [item];
                          if (index === 1) return [...acc, ' ', item];
                          return [...acc, '. ', item];
                        }, [])}
                    </p>
                  </figcaption>
                </figure>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}