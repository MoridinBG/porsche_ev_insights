/** GET /api/porsche/vehicle/[vin]/pictures: links to pictures of the car. */
import { vehicleHandler } from '../../_utils.js';

export default vehicleHandler('Failed to fetch pictures', '/pictures');
