import type { StoryContext } from '@storybook/react';

function collectComponentImports(code: string, primaryComponent?: string): string[] {
  const imports = new Set<string>();

  if (primaryComponent) {
    imports.add(primaryComponent);
  }

  for (const match of code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)) {
    imports.add(match[1]);
  }

  return [...imports];
}

export function transformSource(code: string, context: StoryContext): string {
  if (!code?.trim()) {
    return code;
  }

  if (code.includes("@clevrook/web")) {
    return code.trim();
  }

  const componentName =
    context.component?.displayName ?? context.component?.name ?? undefined;
  const importNames = collectComponentImports(code, componentName);

  if (importNames.length === 0) {
    return code.trim();
  }

  const importLine = `import { ${importNames.join(', ')} } from '@clevrook/web';`;
  return `${importLine}\n\n${code.trim()}`;
}
