import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { InfoTip } from '../common/InfoTip';
import { DESTINATION_ACTIONS, isPlaceChangeVisible } from '../../utils/places';
import { CommandDialog } from './CommandDialog';
import { CommandMessage } from './CommandMessage';
import { PlaceSearch } from './PlaceSearch';

const TYPES = ['Home', 'Business', 'Favorite', 'Received', 'Contact', 'History'];

function DestinationForm({ darkMode, onCancel, onSend }) {
  const { t } = useTranslation();
  const [place, setPlace] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isMissing, setIsMissing] = useState(false);
  const submit = () => {
    if (!place) return setIsMissing(true);
    onSend({ address: place.address, latitude: place.latitude, longitude: place.longitude, isFavorite });
  };
  return (
    <CommandDialog title={t('myCar.destinationAdd')} text={t('myCar.confirmDestination')} darkMode={darkMode} onCancel={onCancel} onSubmit={submit}>
      <PlaceSearch value={place} onChange={setPlace} darkMode={darkMode} />
      <label className={`flex items-center gap-2 text-sm ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
        <input type="checkbox" className="accent-sky-500" checked={isFavorite} onChange={event => setIsFavorite(event.target.checked)} />
        {t('myCar.destinationFavorite')}
      </label>
      {isMissing && !place && <p role="alert" className="text-sm mt-3 text-amber-500">{t('myCar.placeMissing')}</p>}
    </CommandDialog>
  );
}

/** Saved destinations of the car. destinations is null when the car does not report them. */
export function Destinations({ destinations, commands, command, darkMode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null); // { remove: destination } or {}
  if (!destinations) return null;
  const { last, isBusy, send } = command;

  const sendChange = (name, options) => { setOpen(null); send(name, { key: 'DESTINATIONS_EDIT', options }, status => isPlaceChangeVisible(status.destinations, options, destinations.length)); };
  const describe = ({ title, types }) => [title ?? t('myCar.destinationUnnamed'), ...types.filter(type => TYPES.includes(type)).map(type => t(`myCar.destinationTypes.${type}`))].join(' · ');
  const buttonClass = `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'}`;

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`relative font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.destinations')}<InfoTip text={t('myCar.tips.destinations')} darkMode={darkMode} /></h3>
      {destinations.length === 0 && <p className="text-sm mb-3 text-zinc-500">{t('myCar.destinationsNone')}</p>}
      <ul className="space-y-2 mb-3">
        {destinations.map(destination => (
          <li key={destination.id} className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-sm ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{describe(destination)}</span>
            {commands.DESTINATIONS_DELETE && <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({ remove: destination })}>{t('myCar.delete')}</button>}
          </li>
        ))}
      </ul>
      {commands.DESTINATIONS_EDIT && <button className={buttonClass} disabled={isBusy} onClick={() => setOpen({})}>{t('myCar.destinationAdd')}</button>}
      <CommandMessage last={DESTINATION_ACTIONS.includes(last?.name) ? last : null} darkMode={darkMode} />
      {open?.remove && (
        <CommandDialog
          title={t('myCar.destinationDelete')} text={describe(open.remove)} isRisky darkMode={darkMode}
          onCancel={() => setOpen(null)} onSubmit={() => sendChange('destinationDelete', { remove: open.remove.id })}
        />
      )}
      {open && !open.remove && <DestinationForm darkMode={darkMode} onCancel={() => setOpen(null)} onSend={change => sendChange('destinationAdd', change)} />}
    </section>
  );
}
