/** POST /api/porsche/refresh: exchanges a session for a new one. Body: { sessionId }. */
import { CONFIG, createSessionAnswer, decodeSessionData, withMethods, type Tokens } from './_utils.ts';

export default withMethods(['POST'], async (req, res) => {
  const session = decodeSessionData((req.body as { sessionId?: string } | undefined)?.sessionId);
  if (!session?.refreshToken) return res.status(401).json({ error: 'Invalid session' });

  try {
    const response = await fetch(`https://${CONFIG.AUTHORIZATION_SERVER}/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': CONFIG.USER_AGENT },
      body: new URLSearchParams({ grant_type: 'refresh_token', client_id: CONFIG.CLIENT_ID, refresh_token: session.refreshToken }).toString()
    });
    if (!response.ok) {
      // Only a rejected token ends the session. A Porsche outage must not log the user out.
      const isRejected = response.status >= 400 && response.status < 500 && response.status !== 429;
      return res.status(isRejected ? 401 : 502).json({ error: 'Token refresh failed' });
    }
    const tokens = await response.json() as Tokens;
    res.json(createSessionAnswer({ ...tokens, refresh_token: tokens.refresh_token || session.refreshToken }, session.email));
  } catch (error) {
    console.error('Refresh error:', error);
    res.status(500).json({ error: 'Token refresh failed' });
  }
});
