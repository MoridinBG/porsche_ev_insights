/** Names for "your car" texts. */
export function getVehicleDisplayName(vehicleModel, t) {
  const model = vehicleModel || 'Porsche';
  const baseModel = model.split(' ')[0];
  // Use translation keys for proper localization
  const yourLabel = baseModel === 'Taycan' ? t('benchmark.yourTaycan') :
                    baseModel === 'Porsche' ? t('benchmark.yourPorsche') :
                    `${t('benchmark.yourVehicle').split(' ')[0]} ${baseModel}`;
  return {
    full: yourLabel,
    short: yourLabel,
    modelFull: model,
    modelShort: baseModel,
    avgLabel: `${baseModel} ${t('benchmark.avg')}`
  };
}
