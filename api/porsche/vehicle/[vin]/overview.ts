/** GET /api/porsche/vehicle/[vin]/overview: battery, range, location and charging. */
import { OVERVIEW_FIELDS, toQuery } from '../../_fields.ts';
import { vehicleHandler } from '../../_utils.ts';

export default vehicleHandler('Failed to fetch vehicle overview', `?${toQuery(OVERVIEW_FIELDS)}`);
