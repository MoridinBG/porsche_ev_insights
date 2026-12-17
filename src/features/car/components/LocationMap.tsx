import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '../../../shared/i18n';
import { toPosition } from '../places';
import type { Readings } from '../readings';
import { ActionButton } from './ActionButton';

interface LocationMapProps {
  location: Readings['GPS_LOCATION'];
  darkMode: boolean;
}

/** Map of the last known position. It stays hidden at first, because it sends the position to OpenStreetMap. */
export function LocationMap({ location, darkMode }: LocationMapProps) {
  const { t } = useTranslation();
  const [isShown, setIsShown] = useState(false);
  if (isShown) return <OpenStreetMap location={location} darkMode={darkMode} />;
  return (
    <div>
      <ActionButton darkMode={darkMode} onClick={() => setIsShown(true)}>{t('myCar.showMap')}</ActionButton>
      <p className="text-xs mt-2 text-zinc-500">{t('myCar.showMapHint')}</p>
    </div>
  );
}

/** Position on OpenStreetMap. The address comes from Nominatim. */
function OpenStreetMap({ location, darkMode }: LocationMapProps) {
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const coords = useMemo(() => toPosition(location.location), [location]);

  // Reverse geocoding using Nominatim (free OpenStreetMap service)
  useEffect(() => {
    if (!coords) return;

    const fetchAddress = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&zoom=18&addressdetails=1`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const data = await response.json();
        if (data.display_name) {
          setAddress(data.display_name);
        }
      } catch (error) {
        console.warn('Failed to reverse geocode:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAddress();
  }, [coords]);

  if (!coords) return null;

  // Direction indicator (compass direction)
  const getDirectionLabel = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((degrees % 360) + 360) % 360 / 45) % 8;
    return directions[index];
  };

  // Street-level zoom: smaller bbox = more zoomed in
  // 0.002 degrees ≈ ~200m which gives a nice street-level view
  const zoomLevel = 0.002;
  // Use OSM's native marker parameter so the marker stays with the map when panning/zooming
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coords.longitude - zoomLevel},${coords.latitude - zoomLevel},${coords.longitude + zoomLevel},${coords.latitude + zoomLevel}&layer=mapnik&marker=${coords.latitude},${coords.longitude}`;
  const fullMapUrl = `https://www.openstreetmap.org/?mlat=${coords.latitude}&mlon=${coords.longitude}#map=18/${coords.latitude}/${coords.longitude}`;

  return (
    <div className="relative">
      {/* Map - exact same height as the photo carousel */}
      <div className={`relative overflow-hidden rounded-2xl ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
        <iframe
          src={mapUrl}
          width="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Vehicle Location"
          className="block w-full h-72 md:h-96"
        />

        <a
          href={fullMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`absolute bottom-3 right-3 px-3 py-1 rounded-full text-sm transition-colors ${
            darkMode
              ? 'bg-zinc-800/90 hover:bg-zinc-700 text-zinc-200'
              : 'bg-white/90 hover:bg-white text-zinc-700'
          }`}
        >
          {t('myCar.openInMaps')} ↗
        </a>
      </div>

      {/* Address - aligned with thumbnail row height */}
      <div className="flex justify-center gap-2 mt-3">
        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg min-h-12 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
          <svg className={`w-4 h-4 flex-shrink-0 ${darkMode ? 'text-sky-400' : 'text-sky-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <div className="text-sm">
            {loading ? (
              <span className={darkMode ? 'text-zinc-400' : 'text-zinc-500'}>{t('common.loading')}</span>
            ) : (
              <span className={darkMode ? 'text-zinc-300' : 'text-zinc-600'}>
                {address || `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`}
              </span>
            )}
          </div>
          {/* Direction compass indicator */}
          {location.direction !== undefined && !loading && (
            <div className={`flex items-center gap-1.5 ml-2 px-2 py-1 rounded-full ${darkMode ? 'bg-zinc-700/50' : 'bg-zinc-200/50'}`}>
              {/* Compass with rotating arrow */}
              <div className="relative w-6 h-6">
                {/* North indicator (fixed) */}
                <span className={`absolute -top-0.5 left-1/2 -translate-x-1/2 text-[8px] font-bold ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>N</span>
                {/* Compass circle */}
                <div className={`absolute inset-0.5 rounded-full border ${darkMode ? 'border-zinc-600' : 'border-zinc-300'}`} />
                {/* Direction arrow (rotates based on heading) */}
                <svg
                  className={`absolute inset-0 w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'}`}
                  viewBox="0 0 24 24"
                  style={{ transform: `rotate(${location.direction}deg)` }}
                >
                  <path
                    fill="currentColor"
                    d="M12 2L8 10h3v12h2V10h3L12 2z"
                  />
                </svg>
              </div>
              <span className={`text-xs font-medium ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {getDirectionLabel(location.direction)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
