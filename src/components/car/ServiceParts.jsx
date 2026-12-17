import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { ATTENTION_FROM, KNOWN_PARTS } from '../../utils/serviceParts';
import { InfoTip } from '../common/InfoTip';

// Colors for urgency 0 to 5, as [light, dark]
const TONES = [
  ['text-zinc-500', 'text-zinc-400'], ['text-emerald-600', 'text-emerald-400'], ['text-emerald-600', 'text-emerald-400'],
  ['text-amber-600', 'text-amber-400'], ['text-red-600', 'text-red-400'], ['text-red-600', 'text-red-400']
];
const isKnown = number => number != null && number >= 0; // -1 means not available

/** Parts that the car watches for wear. Shows the urgent ones, and all of them after a click. parts is null when the car does not report them. */
export function ServiceParts({ parts, units, darkMode }) {
  const { t, language } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  if (!parts || parts.length === 0) return null;
  const urgent = parts.filter(part => part.urgency >= ATTENTION_FROM);
  const hasUnknown = parts.some(part => part.urgency === 0);

  const describe = part => {
    const left = [
      isKnown(part.percent) && `${part.percent}%`,
      isKnown(part.kilometers) && units.dist(part.kilometers).formatted,
      isKnown(part.days) && t('myCar.partDays', { days: part.days })
    ].filter(Boolean).join(' · ');
    const reset = Number.isFinite(Date.parse(part.resetTime)) && [
      new Date(part.resetTime).toLocaleDateString(language, { dateStyle: 'medium' }), isKnown(part.resetKilometers) && units.dist(part.resetKilometers).formatted
    ].filter(Boolean).join(', ');
    return [left && t('myCar.partLeft', { left }), reset && t('myCar.partReset', { reset })].filter(Boolean).join(' · ');
  };

  return (
    <section className={`p-4 rounded-xl border ${darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <h3 className={`relative font-medium mb-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('myCar.serviceParts')}<InfoTip text={t('myCar.tips.serviceParts')} darkMode={darkMode} /></h3>
      {urgent.length === 0 && <p className="text-sm text-zinc-500">{t(hasUnknown ? 'myCar.partsUnknown' : 'myCar.partsGood', { count: parts.length })}</p>}
      <ul className={`divide-y ${darkMode ? 'divide-zinc-800' : 'divide-zinc-200'}`}>
        {(showAll ? parts : urgent).map(part => (
          <li key={part.id} className="py-2 flex items-baseline justify-between gap-x-4">
            <span>
              <span className={`block text-sm ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{KNOWN_PARTS.includes(part.id) ? t(`myCar.partNames.${part.id}`) : t('myCar.partUnnamed', { id: part.id })}</span>
              <span className="block text-xs text-zinc-500">{describe(part)}</span>
            </span>
            <span className={`text-sm font-medium text-right ${TONES[part.urgency][darkMode ? 1 : 0]}`}>{t(`myCar.urgency.${part.urgency}`)}</span>
          </li>
        ))}
      </ul>
      {parts.length > urgent.length && (
        <button onClick={() => setShowAll(prev => !prev)} className="mt-2 text-sm font-medium text-sky-500 hover:text-sky-600">
          {showAll ? t('myCar.partsLess') : t('myCar.showAllCharges', { count: parts.length })}
        </button>
      )}
    </section>
  );
}
