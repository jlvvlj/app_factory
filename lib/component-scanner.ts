import fs from 'fs';
import path from 'path';

export interface ComponentInfo {
  name: string;
  fileName: string;
  filePath: string;
  code: string;
  exports: string[];
}

/**
 * Scans the components/ui directory and returns information about all available components
 */
export function scanComponents(): ComponentInfo[] {
  const componentsDir = path.join(process.cwd(), 'components', 'ui');

  if (!fs.existsSync(componentsDir)) {
    console.error('Components directory not found:', componentsDir);
    return [];
  }

  const files = fs.readdirSync(componentsDir);
  const components: ComponentInfo[] = [];

  for (const file of files) {
    if (!file.endsWith('.tsx') && !file.endsWith('.ts')) {
      continue;
    }

    const filePath = path.join(componentsDir, file);
    const code = fs.readFileSync(filePath, 'utf-8');

    // Extract component name from file name (e.g., "button.tsx" -> "Button")
    const baseName = file.replace(/\.(tsx|ts)$/, '');
    const componentName = baseName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');

    // Extract all exports from the file
    const exports = extractExports(code);

    components.push({
      name: componentName,
      fileName: file,
      filePath: `components/ui/${file}`,
      code,
      exports,
    });
  }

  return components.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Extracts export names from component code
 */
function extractExports(code: string): string[] {
  const exports: string[] = [];

  // Match named exports: export { Foo, Bar }
  const namedExportMatches = code.matchAll(/export\s*{\s*([^}]+)\s*}/g);
  for (const match of namedExportMatches) {
    const exportList = match[1].split(',').map(e => e.trim().split(/\s+as\s+/)[0]);
    exports.push(...exportList);
  }

  // Match direct exports: export const Foo = ...
  const directExportMatches = code.matchAll(/export\s+(?:const|let|var|function|class)\s+(\w+)/g);
  for (const match of directExportMatches) {
    exports.push(match[1]);
  }

  // Match default exports and try to find the identifier
  const defaultExportMatch = code.match(/export\s+default\s+(\w+)/);
  if (defaultExportMatch) {
    exports.push(defaultExportMatch[1]);
  }

  return [...new Set(exports)]; // Remove duplicates
}

/**
 * Gets the code for specific components by their file names
 */
export function getComponentCode(fileNames: string[]): Map<string, string> {
  const componentsDir = path.join(process.cwd(), 'components', 'ui');
  const codeMap = new Map<string, string>();

  for (const fileName of fileNames) {
    const filePath = path.join(componentsDir, fileName);
    if (fs.existsSync(filePath)) {
      const code = fs.readFileSync(filePath, 'utf-8');
      codeMap.set(fileName, code);
    }
  }

  return codeMap;
}

/**
 * Scans all component dependencies (imports from other ui components)
 */
export function getComponentDependencies(code: string): string[] {
  const dependencies: string[] = [];
  const importMatches = code.matchAll(/import\s+.*?\s+from\s+['"]\.\/(.*?)['"]/g);

  for (const match of importMatches) {
    const depFile = match[1];
    if (!depFile.endsWith('.tsx') && !depFile.endsWith('.ts')) {
      dependencies.push(`${depFile}.tsx`);
    } else {
      dependencies.push(depFile);
    }
  }

  return dependencies;
}
