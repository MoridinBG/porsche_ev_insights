/** Energy from the grid for an amount that reached the battery. The only place where charging losses are applied. */
export const gridEnergy = (batteryEnergy: number, efficiencyPercent: number) => batteryEnergy / (efficiencyPercent / 100);
