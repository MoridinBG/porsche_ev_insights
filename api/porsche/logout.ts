/** POST /api/porsche/logout. The server has nothing to delete: the browser removes the session itself. */
import { withMethods } from './_utils.ts';

export default withMethods(['POST'], (req, res) => res.json({ success: true }));
