const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setStateReact] = useState<AuthState>(store.state);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const unsub = subscribe(setStateReact);
    void hydrateAuth();
    return () => {
      unsub();
      mounted.current = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      login: doLogin,
      setSession: doSetSession,
      logout: doLogout,
      refresh: doRefresh,
      switchTenant: doSwitchTenant,
      hasPermission: doHasPermission,
    }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}