const IDLE: AuthState = { kind: "idle", value: { kind: "idle" } };
const ANON: AuthState = { kind: "anonymous", value: { kind: "anonymous" } };

interface Store {
  state: AuthState;
  listeners: Set<(s: AuthState) => void>;
}

const store: Store = { state: IDLE, listeners: new Set() };

function setState(next: AuthState): void {
  store.state = next;
  for (const l of store.listeners) l(next);
}

function subscribe(handler: (s: AuthState) => void): UnsubscribeFn {
  store.listeners.add(handler);
  return () => store.listeners.delete(handler);
}