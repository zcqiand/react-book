import { useState, useDeferredValue, useMemo } from 'react';

function SearchResults({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(
    () => performExpensiveFilter(deferredQuery),
    [deferredQuery]
  );
  return <ul>{results.map(r => <li key={r}>{r}</li>)}</ul>;
}