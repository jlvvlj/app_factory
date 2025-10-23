import { DroppedComponent } from '@/lib/types';
import { componentLibrary } from '@/lib/component-library';

export class CodeGenerator {
  static generateCode(components: DroppedComponent[]): string {
    if (components.length === 0) {
      return '// No components added yet\n// Drag and drop components from the sidebar to generate code';
    }

    const imports = this.generateImports(components);
    const componentCode = this.generateComponentCode(components);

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

  private static generateImports(components: DroppedComponent[]): string {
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
          const components = match[1].split(',').map((c) => c.trim());
          const path = match[2];

          if (!importMap.has(path)) {
            importMap.set(path, new Set());
          }
          components.forEach((comp) => importMap.get(path)!.add(comp));
        }
      });
    });

    const imports: string[] = [];
    importMap.forEach((components, path) => {
      const componentList = Array.from(components).sort().join(', ');
      imports.push(`import { ${componentList} } from "${path}";`);
    });

    return imports.join('\n');
  }

  private static generateComponentCode(components: DroppedComponent[]): string {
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
}
