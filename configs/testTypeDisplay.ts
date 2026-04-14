/**
 * Backend stores human-readable strings in validate_services.test_type
 * (see sengine-backend src/helpers/TestTypes.js). Short labels keep charts
 * and guild rows readable; full string stays in title tooltip where used.
 */

export const TEST_TYPE_SHORT_LABELS: Record<string, string> = {
  'Node is correctly marked as full': 'Full node',
  'Hyperion Health was found': 'Health',
  'Hyperion services are ok': 'Services',
  'No missing blocks': 'Missing blocks',
  'Hyperion indexer is near chain head': 'Indexer near head',
  'Get transaction test': 'Get transaction',
  'Get actions test': 'Get actions',
  'Get key accounts test': 'Get key accounts',
  'Get controlled accounts test': 'Get controlled accounts',
  'Partial Hyperion test': 'Partial history',
  'HTTP is available': 'HTTP',
  'HTTPS is available': 'HTTPS',
  'CORS is configured correctly': 'CORS',
};

/** Order matches hyperionTest.js roughly; unknown types sort last. */
export const HYPERION_METRIC_ORDER: string[] = [
  'Node is correctly marked as full',
  'HTTP is available',
  'Hyperion Health was found',
  'CORS is configured correctly',
  'Hyperion services are ok',
  'No missing blocks',
  'Hyperion indexer is near chain head',
  'HTTPS is available',
  'Get transaction test',
  'Get actions test',
  'Get key accounts test',
  'Partial Hyperion test',
];

export function getTestTypeDisplayLabel(testType: string): string {
  return TEST_TYPE_SHORT_LABELS[testType] ?? testType;
}

export function sortServiceStatMetrics(serviceName: string, metrics: string[]): string[] {
  if (serviceName !== 'hyperion') {
    return [...metrics].sort((a, b) => a.localeCompare(b));
  }
  return [...metrics].sort((a, b) => {
    const ia = HYPERION_METRIC_ORDER.indexOf(a);
    const ib = HYPERION_METRIC_ORDER.indexOf(b);
    const ra = ia === -1 ? Number.MAX_SAFE_INTEGER : ia;
    const rb = ib === -1 ? Number.MAX_SAFE_INTEGER : ib;
    if (ra !== rb) return ra - rb;
    return a.localeCompare(b);
  });
}
