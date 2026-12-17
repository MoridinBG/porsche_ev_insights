/** GET /api/porsche/health: tells the app and the container that the server runs. */
import { withMethods } from './_utils.ts';

export default withMethods(['GET'], (req, res) => res.json({ status: 'ok' }));
