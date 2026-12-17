import { useSyncExternalStore } from 'react';
import { getStoredSession, subscribeToSession } from '../services/porscheConnect';

const isConnected = () => getStoredSession() !== null;

/** Whether the user is logged in to Porsche. Updates after each login and logout. */
export const useIsConnected = () => useSyncExternalStore(subscribeToSession, isConnected);
