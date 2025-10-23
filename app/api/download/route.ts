import { NextRequest, NextResponse } from 'next/server';
import { scanComponents, getComponentCode, getComponentDependencies } from '@/lib/component-scanner';
import { buildComponentLibrary } from '@/lib/component-library';
import { DroppedComponent } from '@/lib/types';

/**
 * Generates the main App.tsx code with all dropped components
 */
function generateAppCode(components: DroppedComponent[], componentLibraryData: any[]): string {
  if (components.length === 0) {
    return `// No components added yet
// Drag and drop components from the sidebar to generate code

export default function GeneratedApp() {
  return (
    <div className="min-h-screen p-8">
      <div className="relative w-full h-full">
        {/* Your components will appear here */}
      </div>
    </div>
  );
}
`;
  }

  const library = buildComponentLibrary(componentLibraryData);
  const importMap = new Map<string, Set<string>>();

  components.forEach((component) => {
    const componentDef = library.find((c) => c.id === component.componentId);
    if (!componentDef) return;

    // Extract imports from preview code
    const previewCode = componentDef.previewCode(component.props);
    const importLines = previewCode.split('\n').filter((line) => line.startsWith('import'));

    importLines.forEach((line) => {
      const match = line.match(/import\s+{([^}]+)}\s+from\s+"([^"]+)"/);
      if (match) {
        const componentNames = match[1].split(',').map((c) => c.trim());
        const path = match[2];

        if (!importMap.has(path)) {
          importMap.set(path, new Set());
        }
        componentNames.forEach((comp) => importMap.get(path)!.add(comp));
      }
    });
  });

  const imports: string[] = [];
  importMap.forEach((componentNames, path) => {
    const componentList = Array.from(componentNames).sort().join(', ');
    imports.push(`import { ${componentList} } from "${path}";`);
  });

  const componentCode = components
    .map((component) => {
      const componentDef = library.find((c) => c.id === component.componentId);
      if (!componentDef) return '';

      const code = componentDef.code(component.props);
      const { x, y } = component.position;

      return `        <div style={{ position: 'absolute', left: ${x}, top: ${y} }}>
          ${code}
        </div>`;
    })
    .join('\n\n');

  return `${imports.join('\n')}

export default function GeneratedApp() {
  return (
    <div className="min-h-screen p-8">
      <div className="relative w-full h-full">
${componentCode}
      </div>
    </div>
  );
}
`;
}

/**
 * Collects all component files that are used and their dependencies
 */
function collectUsedComponents(components: DroppedComponent[]): Set<string> {
  const usedFiles = new Set<string>();
  const toProcess: string[] = [];

  // Add all directly used components
  components.forEach((component) => {
    const fileName = `${component.componentId}.tsx`;
    usedFiles.add(fileName);
    toProcess.push(fileName);
  });

  // Process dependencies recursively
  const componentCodeMap = getComponentCode(Array.from(usedFiles));
  const processed = new Set<string>();

  while (toProcess.length > 0) {
    const fileName = toProcess.pop()!;
    if (processed.has(fileName)) continue;
    processed.add(fileName);

    const code = componentCodeMap.get(fileName);
    if (!code) continue;

    const dependencies = getComponentDependencies(code);
    dependencies.forEach((dep) => {
      if (!usedFiles.has(dep)) {
        usedFiles.add(dep);
        toProcess.push(dep);
        // Fetch the dependency code if we haven't already
        const depCodeMap = getComponentCode([dep]);
        depCodeMap.forEach((code, fileName) => {
          componentCodeMap.set(fileName, code);
        });
      }
    });
  }

  return usedFiles;
}

export async function POST(request: NextRequest) {
  try {
    const { components } = await request.json();

    if (!Array.isArray(components)) {
      return NextResponse.json(
        { error: 'Invalid components data' },
        { status: 400 }
      );
    }

    // Scan all available components
    const scannedComponents = scanComponents();

    // Generate the main app code
    const appCode = generateAppCode(components, scannedComponents);

    // Collect all used component files
    const usedComponentFiles = collectUsedComponents(components);
    const componentCodeMap = getComponentCode(Array.from(usedComponentFiles));

    // Build response with all files
    const files: Record<string, string> = {
      'App.tsx': appCode,
    };

    // Add all component files
    componentCodeMap.forEach((code, fileName) => {
      files[`components/ui/${fileName}`] = code;
    });

    // Add a README
    files['README.md'] = `# Generated Shadcn App

This application was generated using the Shadcn App Builder.

## Included Components

${Array.from(usedComponentFiles).map(f => `- ${f}`).join('\n')}

## Setup

1. Copy the components/ui folder to your project
2. Copy App.tsx to your project
3. Ensure you have all required dependencies installed:
   - react
   - react-dom
   - tailwindcss
   - @radix-ui packages (as needed by components)

## Usage

Import and use the App component in your application.
`;

    return NextResponse.json({
      files,
      componentCount: usedComponentFiles.size,
    });
  } catch (error) {
    console.error('Error generating download:', error);
    return NextResponse.json(
      { error: 'Failed to generate download' },
      { status: 500 }
    );
  }
}
