/** GET /api/porsche/vehicle/[vin]/trips: trip statistics. */
import { TRIP_FIELDS, toQuery } from '../../_fields.ts';
import { vehicleHandler } from '../../_utils.ts';

export default vehicleHandler('Failed to fetch trips', `?${toQuery(TRIP_FIELDS)}`);
