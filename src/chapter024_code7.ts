function withErrorBoundary<P>(
  Component: React.ComponentType<P>,
  fallback: React.ReactNode | ((props: FallbackProps) => React.ReactNode),
  onError?: (error: Error, info: ErrorInfo) => void
): React.ComponentType<P>;