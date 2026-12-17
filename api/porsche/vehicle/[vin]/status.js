/** GET /api/porsche/vehicle/[vin]/status: every value that the app can show. */
import { STATUS_FIELDS, toQuery } from '../../_fields.js';
import { vehicleHandler } from '../../_utils.js';

export default vehicleHandler('Failed to fetch vehicle status', `?${toQuery(STATUS_FIELDS)}`);
