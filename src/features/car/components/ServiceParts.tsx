import { useState } from 'react';
import { useTranslation } from '../../../shared/i18n';
import { getPartName } from '../carSummary';
import type { Units } from '../../../shared/units';
import { ATTENTION_FROM, type ServicePart } from '../serviceParts';
import { Block } from './Block';
import { toneClass, type Tone } from '../tones';

const URGENCY_TONES: Tone[] = ['quiet', 'good', 'good', 'warn', 'bad', 'bad']; // Urgency 0 to 5
const isKnown = (number?: number | null): number is number => number != null && number >= 0; // -1 means not available

/** Parts that the car watches for wear. Shows the urgent ones, and all of them after a click. parts is null when the car does not report them. */
export function ServiceParts({ parts, units, darkMode }: { parts: ServicePart[] | null; units: Units; darkMode: boolean }) {
  const { t, language } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  if (!parts || parts.length === 0) return null;
  const urgent = parts.filter(part => part.urgency >= ATTENTION_FROM);
  const hasUnknown = parts.some(part => part.urgency === 0);

  const describe = (part: ServicePart) => {
    const left = [
      isKnown(part.percent) && `${part.percent}%`,
      isKnown(part.kilometers) && units.dist(part.kilometers).formatted,
      isKnown(part.days) && t('myCar.partDays', { days: part.days })
    ].filter(Boolean).join(' · ');
    const reset = part.resetTime && Number.isFinite(Date.parse(part.resetTime)) && [
      new Date(part.resetTime).toLocaleDateString(language, { dateStyle: 'medium' }), isKnown(part.resetKilometers) && units.dist(part.resetKilometers).formatted
    ].filter(Boolean).join(', ');
    return [left && t('myCar.partLeft', { left }), reset && t('myCar.partReset', { reset })].filter(Boolean).join(' · ');
  };

  return (
    <Block title={t('myCar.serviceParts')} tip={t('myCar.tips.serviceParts')} darkMode={darkMode}>
      {urgent.length === 0 && <p className="text-sm text-zinc-500">{t(hasUnknown ? 'myCar.partsUnknown' : 'myCar.partsGood', { count: parts.length })}</p>}
      <ul className={`divide-y ${darkMode ? 'divide-zinc-800' : 'divide-zinc-200'}`}>
        {(showAll ? parts : urgent).map(part => (
          <li key={part.id} className="py-2 flex items-baseline justify-between gap-x-4">
            <span>
              <span className={`block text-sm ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{getPartName(part.id, t)}</span>
              <span className="block text-xs text-zinc-500">{describe(part)}</span>
            </span>
            <span className={`text-sm font-medium text-right ${toneClass(URGENCY_TONES[part.urgency], darkMode)}`}>{t(`myCar.urgency.${part.urgency}`)}</span>
          </li>
        ))}
      </ul>
      {parts.length > urgent.length && (
        <button onClick={() => setShowAll(prev => !prev)} className="mt-2 text-sm font-medium text-sky-500 hover:text-sky-600">
          {showAll ? t('myCar.partsLess') : t('myCar.showAllCharges', { count: parts.length })}
        </button>
      )}
    </Block>
  );
}
