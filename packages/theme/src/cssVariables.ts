import type { SemanticTokens } from '@clevrook/tokens';

function flattenColors(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}-${key}` : key;
    if (typeof value === 'string') {
      result[`--color-${path}`] = value;
    } else if (value && typeof value === 'object') {
      Object.assign(result, flattenColors(value as Record<string, unknown>, path));
    }
  }

  return result;
}

export function semanticTokensToCssVariables(semantic: SemanticTokens): Record<string, string> {
  return flattenColors(semantic.color as unknown as Record<string, unknown>);
}
