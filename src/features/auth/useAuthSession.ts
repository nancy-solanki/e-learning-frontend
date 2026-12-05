import { useEffect, useState } from 'react';
import ENDPOINTS from '../../config/endpoints';
import { apiClient } from '../../lib/api';

type Session = { authenticated: boolean; loading: boolean };
let session: Session = { authenticated: false, loading: true };
let sessionLoaded = false;
let sessionRequest: Promise<void> | null = null;
const subscribers = new Set<(value: Session) => void>();

function publish(value: Session) {
  session = value;
  subscribers.forEach((subscriber) => subscriber(value));
}

export function loadAuthSession(force = false) {
  if (sessionLoaded && !force) return Promise.resolve();
  if (sessionRequest && !force) return sessionRequest;
  publish({ ...session, loading: true });
  sessionRequest = apiClient
    .get(ENDPOINTS.USER.ME)
    .then(() => publish({ authenticated: true, loading: false }))
    .catch(() => publish({ authenticated: false, loading: false }))
    .finally(() => {
      sessionLoaded = true;
      sessionRequest = null;
    });
  return sessionRequest;
}

export function clearAuthSession() {
  sessionLoaded = true;
  publish({ authenticated: false, loading: false });
}

export function useAuthSession(enabled = true) {
  const [state, setState] = useState(session);

  useEffect(() => {
    if (!enabled) return;
    subscribers.add(setState);
    void loadAuthSession();
    return () => {
      subscribers.delete(setState);
    };
  }, [enabled]);

  return state;
}
