
function autoEvaluate(value: string, requirement: string, op: 'gte' | 'lte' | 'eq'): boolean {
  const numeric = parseFloat(value);
  if (Number.isNaN(numeric)) return false;
  const threshold = parseFloat(requirement);
  if (op === 'gte') return numeric >= threshold;
  if (op === 'lte') return numeric <= threshold;
  return numeric === threshold;
}

function autoEvaluateAll(items: TestItem[]): TestItem[] {
  return items.map(item => {
    if (item.requirement && item.value !== '') {
      const passed = autoEvaluate(item.value, item.requirement, item.operator);
      return { ...item, autoPassed: passed, passed };
    }
    return item;
  });
}