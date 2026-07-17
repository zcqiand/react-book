
async function manualOverride(itemId: string, passed: boolean, reason: string, operator: string) {
  await apiClient.post(`/test-items/${itemId}`, {
    passed, overrideReason: reason, overrideBy: operator,
    overrideAt: new Date().toISOString(),
  });
  setState(s => ({
    ...s,
    testItems: s.testItems.map(t =>
      t.id === itemId ? { ...t, passed, overrideReason: reason } : t
    ),
  }));
}