/** GET /api/porsche/vehicle/[vin]/overview: battery, range, location and charging. */
import { OVERVIEW_FIELDS, toQuery } from '../../_fields.js';
import { vehicleHandler } from '../../_utils.js';

export default vehicleHandler('Failed to fetch vehicle overview', `?${toQuery(OVERVIEW_FIELDS)}`);
