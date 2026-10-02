// ……（省略：import 区与 ADR-0012 注释，见仓库原文 1-19 行）……

  installHttpClient(() => {
    try {
      const raw = window.localStorage.getItem("saas.tenant");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const t = parsed.accessToken;
      return typeof t === "string" && t.length > 0 ? t : null;
    } catch {
      return null;
    }
  });

  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: 5_000 } },
  });
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <TenantProvider>
          <SelectionProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </SelectionProvider>
        </TenantProvider>
      </QueryClientProvider>
    </React.StrictMode>,
  );