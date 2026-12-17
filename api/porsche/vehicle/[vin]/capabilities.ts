/** GET /api/porsche/vehicle/[vin]/capabilities: which remote commands the car accepts. */
import { COMMANDS, toQuery } from '../../_fields.ts';
import { vehicleHandler } from '../../_utils.ts';

// Porsche expects at least one field next to the commands
export default vehicleHandler('Failed to fetch capabilities', `?${toQuery(['BATTERY_LEVEL'], COMMANDS)}`);
