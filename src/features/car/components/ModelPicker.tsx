import { useTranslation } from '../../../shared/i18n';
import { findModel, getModelsByLine, type CarModel } from '../models';

interface ModelPickerProps {
  modelId: string | null;
  /** The caller saves the model and its usable battery. */
  onChange: (model: CarModel | null) => void;
  darkMode: boolean;
}

/** The catalogue of models, grouped by model line. */
export function ModelPicker({ modelId, onChange, darkMode }: ModelPickerProps) {
  const { t } = useTranslation();
  return (
    <select
      aria-label={t('settings.vehicleModel')} value={modelId ?? ''} onChange={event => onChange(findModel(event.target.value))}
      className={`w-full px-3 py-2 rounded-lg text-sm focus:border-sky-500 outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-zinc-50 border-zinc-300 text-zinc-900'} border`}
    >
      <option value="">{t('settings.selectVehicle')}</option>
      {Object.entries(getModelsByLine()).map(([line, models]) => models.length > 0 && (
        <optgroup key={line} label={line}>
          {models.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}
        </optgroup>
      ))}
    </select>
  );
}
