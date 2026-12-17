/** GET /api/porsche/vehicle/[vin]/pictures: links to pictures of the car. Size 5 is 1920 pixels wide, the default is 640. */
import { vehicleHandler } from '../../_utils.ts';

export default vehicleHandler('Failed to fetch pictures', '/pictures?size=5');
