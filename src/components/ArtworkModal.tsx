import { useEffect, useState } from 'react';
import type { Artwork } from '../data/artworks';

interface ArtworkModalProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export function ArtworkModal({ artwork, onClose }: ArtworkModalProps) {
  const [selectedImage, setSelectedImage] = useState<string>('');

  useEffect(() => {
    if (artwork) {
      setSelectedImage(artwork.image);
    }
  }, [artwork]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!artwork) return null;

  const allImages = [artwork.image, ...(artwork.imageextra ?? [])];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-900 border border-neutral-800 rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-3"
      >
        <div className="lg:col-span-2 bg-neutral-950 p-4 md:p-6 flex flex-col items-center justify-center">
          <img
            src={selectedImage || artwork.image}
            alt={artwork.title}
            className="max-h-[65vh] w-auto object-contain rounded"
          />

          {allImages.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
              {allImages.map((imgUrl, index) => (
                <button
                  key={imgUrl}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-16 h-16 rounded overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === imgUrl
                      ? 'border-white opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-85'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${artwork.title} - detalhe ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4">
              <h3 className="text-xl font-bold text-white">{artwork.title}</h3>
              <button
                onClick={onClose}
                className="text-neutral-400 hover:text-white text-sm px-2 py-1 rounded bg-neutral-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-neutral-400">
              {artwork.year && (
                <p>
                  <strong className="text-neutral-300">Ano:</strong> {artwork.year}
                </p>
              )}
              {artwork.technique && (
                <p>
                  <strong className="text-neutral-300">Técnica:</strong> {artwork.technique}
                </p>
              )}
              {artwork.dimensions && (
                <p>
                  <strong className="text-neutral-300">Dimensões:</strong> {artwork.dimensions}
                </p>
              )}
            </div>

            {artwork.description && (
              <p className="mt-6 text-sm text-neutral-300 leading-relaxed">
                {artwork.description}
              </p>
            )}
          </div>

          {allImages.length > 1 && (
            <p className="mt-6 text-xs text-neutral-500">
              {allImages.length} imagens disponíveis (clique nas miniaturas para alternar)
            </p>
          )}
        </div>
      </div>
    </div>
  );
}