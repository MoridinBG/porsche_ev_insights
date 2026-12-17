/** GET /api/porsche/vehicle/[vin]/capabilities: which remote commands the car accepts. */
import { COMMANDS, toQuery } from '../../_fields.js';
import { vehicleHandler } from '../../_utils.js';

// Porsche expects at least one field next to the commands
export default vehicleHandler('Failed to fetch capabilities', `?${toQuery(['BATTERY_LEVEL'], COMMANDS)}`);
