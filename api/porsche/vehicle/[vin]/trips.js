/** GET /api/porsche/vehicle/[vin]/trips: trip statistics. */
import { TRIP_FIELDS, toQuery } from '../../_fields.js';
import { vehicleHandler } from '../../_utils.js';

export default vehicleHandler('Failed to fetch trips', `?${toQuery(TRIP_FIELDS)}`);
