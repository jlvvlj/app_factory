import { DroppedComponent } from '@/lib/types';
import { ComponentDefinition } from '@/lib/component-library';

export class CodeGenerator {
  static generateCode(components: DroppedComponent[], componentLibrary: ComponentDefinition[]): string {
    if (components.length === 0) {
      return '// No components added yet\n// Drag and drop components from the sidebar to generate code';
    }

    const imports = this.generateImports(components, componentLibrary);
    const componentCode = this.generateComponentCode(components, componentLibrary);

    return `${imports}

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

  private static generateImports(components: DroppedComponent[], componentLibrary: ComponentDefinition[]): string {
    const importMap = new Map<string, Set<string>>();

    components.forEach((component) => {
      const componentDef = componentLibrary.find((c) => c.id === component.componentId);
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

    return imports.join('\n');
  }

  private static generateComponentCode(components: DroppedComponent[], componentLibrary: ComponentDefinition[]): string {
    return components
      .map((component) => {
        const componentDef = componentLibrary.find((c) => c.id === component.componentId);
        if (!componentDef) return '';

        const code = componentDef.code(component.props);
        const { x, y } = component.position;

        // Wrap in positioned div
        return `        <div style={{ position: 'absolute', left: ${x}, top: ${y} }}>
          ${code}
        </div>`;
      })
      .join('\n\n');
  }

  static async downloadCode(components: DroppedComponent[]): Promise<void> {
    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ components }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate download');
      }

      const data = await response.json();

      // Create a zip-like structure by creating multiple files
      // For now, we'll download as a single file with all content
      const fileContents = Object.entries(data.files)
        .map(([path, content]) => {
          return `// ===== ${path} =====\n\n${content}\n\n`;
        })
        .join('\n');

      const blob = new Blob([fileContents], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'shadcn-app-export.txt';
      a.click();
      URL.revokeObjectURL(url);

      console.log(`Downloaded ${data.componentCount} components`);
    } catch (error) {
      console.error('Error downloading code:', error);
      alert('Failed to download code. Please try again.');
    }
  }
}
