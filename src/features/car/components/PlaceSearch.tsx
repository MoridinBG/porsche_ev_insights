import { useState } from 'react';
import { useTranslation } from '../../../shared/i18n';
import type { Position } from '../../../../api/porsche/_types';
import { searchPlaces, type Place } from '../places';

/** The position of the car has no address. */
export type ChosenPlace = Position & Pick<Place, 'title'> & Partial<Pick<Place, 'address'>>;

interface PlaceSearchProps {
  value: ChosenPlace | null;
  onChange: (place: ChosenPlace | null) => void;
  /** Adds the position of the car as a choice */
  carPosition?: Position | null;
  darkMode: boolean;
}

/** Search for an address. */
export function PlaceSearch({ value, onChange, carPosition, darkMode }: PlaceSearchProps) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [state, setState] = useState<'searching' | 'none' | 'failed' | null>(null);
  const choices: ChosenPlace[] = [...(carPosition ? [{ title: t('myCar.placeOfCar'), ...carPosition }] : []), ...places];

  const search = async () => {
    if (!text.trim() || state === 'searching') return;
    setState('searching');
    onChange(null);
    try {
      const found = await searchPlaces(text.trim());
      setPlaces(found);
      setState(found.length > 0 ? null : 'none');
    } catch {
      setPlaces([]);
      setState('failed');
    }
  };

  const textClass = darkMode ? 'text-zinc-300' : 'text-zinc-700';
  return (
    <fieldset className="mb-3">
      <legend className={`text-sm mb-1 ${textClass}`}>{t('myCar.placeAddress')}</legend>
      <div className="flex gap-2">
        <input
          type="search" aria-label={t('myCar.placeAddress')} value={text} maxLength={200} onChange={event => setText(event.target.value)}
          onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); search(); } }} // Enter must not send the command
          className={`min-w-0 flex-1 px-3 py-2 rounded-lg border ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
        />
        <button
          type="button" onClick={search} disabled={state === 'searching'}
          className={`px-3 py-2 rounded-lg text-sm font-medium disabled:opacity-50 ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-900'}`}
        >
          {t('myCar.placeSearch')}
        </button>
      </div>
      <p className="text-xs mt-1 text-zinc-500">{t('myCar.placeSearchHint')}</p>
      <p role="status" className="text-sm mt-1 text-amber-500 empty:hidden">{state && t(`myCar.placeStates.${state}`)}</p>
      <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
        {choices.map(place => (
          <label key={`${place.title}${place.latitude}`} className={`flex items-start gap-2 text-sm ${textClass}`}>
            <input type="radio" name="place" className="mt-1 accent-sky-500" checked={value?.title === place.title && value.latitude === place.latitude} onChange={() => onChange(place)} />
            {place.title}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
