import { useMemo, useState } from 'react';
import { useTranslation } from '../../../shared/i18n';

/** Pictures of the car from Porsche. */
export function ImageCarousel({ images, darkMode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  const imageList = useMemo(() => {
    const list = [];
    if (images?.frontView) list.push({ url: images.frontView, label: t('myCar.frontView') });
    if (images?.sideView) list.push({ url: images.sideView, label: t('myCar.sideView') });
    if (images?.rearView) list.push({ url: images.rearView, label: t('myCar.rearView') });
    if (images?.topView) list.push({ url: images.topView, label: t('myCar.topView') });
    return list;
  }, [images, t]);

  if (imageList.length === 0) return null;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative">
      {/* Main Image */}
      <div className={`relative overflow-hidden rounded-2xl ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
        <img
          src={imageList[currentIndex].url}
          alt={imageList[currentIndex].label}
          className="w-full h-72 md:h-96 object-contain"
        />

        {/* Navigation Arrows */}
        {imageList.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className={`absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${
                darkMode
                  ? 'bg-zinc-800/80 hover:bg-zinc-700 text-white'
                  : 'bg-white/80 hover:bg-white text-zinc-800'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${
                darkMode
                  ? 'bg-zinc-800/80 hover:bg-zinc-700 text-white'
                  : 'bg-white/80 hover:bg-white text-zinc-800'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}

        {/* Image Label */}
        <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-sm ${
          darkMode ? 'bg-zinc-800/90 text-zinc-200' : 'bg-white/90 text-zinc-700'
        }`}>
          {imageList[currentIndex].label}
        </div>
      </div>

      {/* Thumbnail Navigation */}
      {imageList.length > 1 && (
        <div className="flex justify-center gap-2 mt-3">
          {imageList.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                idx === currentIndex
                  ? (darkMode ? 'border-sky-500' : 'border-sky-600')
                  : (darkMode ? 'border-zinc-700 opacity-60 hover:opacity-100' : 'border-zinc-300 opacity-60 hover:opacity-100')
              }`}
            >
              <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
