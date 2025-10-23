'use client';

import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { ComponentSidebar } from '@/components/component-sidebar';
import { Canvas } from '@/components/canvas';
import { CodeGenerator } from '@/components/code-generator';
import { DroppedComponent } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Download, Code } from 'lucide-react';

export default function Home() {
  const [components, setComponents] = useState<DroppedComponent[]>([]);
  const [showCode, setShowCode] = useState(false);

  const handleDrop = (componentId: string, position: { x: number; y: number }, props: Record<string, any>) => {
    const newComponent: DroppedComponent = {
      id: `${componentId}-${Date.now()}`,
      componentId,
      position,
      props,
    };
    setComponents([...components, newComponent]);
  };

  const handleMove = (id: string, position: { x: number; y: number }) => {
    setComponents(
      components.map((comp) =>
        comp.id === id ? { ...comp, position } : comp
      )
    );
  };

  const handleRemove = (id: string) => {
    setComponents(components.filter((comp) => comp.id !== id));
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen w-screen overflow-hidden">
        <ComponentSidebar />

        <div className="flex-1 flex flex-col">
          <div className="h-14 border-b px-4 flex items-center justify-between bg-background">
            <h1 className="text-xl font-bold">Shadcn App Builder</h1>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCode(!showCode)}
              >
                <Code className="h-4 w-4 mr-2" />
                {showCode ? 'Hide Code' : 'Show Code'}
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  const code = CodeGenerator.generateCode(components);
                  const blob = new Blob([code], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'app.tsx';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Code
              </Button>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            <Canvas
              components={components}
              onDrop={handleDrop}
              onMove={handleMove}
              onRemove={handleRemove}
            />

            {showCode && (
              <div className="w-1/3 border-l bg-slate-950 text-white overflow-auto">
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-4">Generated Code</h2>
                  <pre className="text-xs">
                    <code>{CodeGenerator.generateCode(components)}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
