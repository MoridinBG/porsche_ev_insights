/** GET /api/porsche/vehicles: the cars of the account. */
import { porscheApiRequest, withSession } from './_utils.ts';

export default withSession(['GET'], 'Failed to fetch vehicles', session => porscheApiRequest(session, '/connect/v1/vehicles'));
