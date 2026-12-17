/** GET /api/porsche/vehicle/[vin]/status: every value that the app can show. */
import { STATUS_FIELDS, toQuery } from '../../_fields.ts';
import { vehicleHandler } from '../../_utils.ts';

export default vehicleHandler('Failed to fetch vehicle status', `?${toQuery(STATUS_FIELDS)}`);
