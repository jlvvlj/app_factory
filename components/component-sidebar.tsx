'use client';

import { useState } from 'react';
import { useDrag } from 'react-dnd';
import { componentLibrary, ComponentDefinition } from '@/lib/component-library';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';

interface DraggableComponentProps {
  component: ComponentDefinition;
}

function DraggableComponent({ component }: DraggableComponentProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'COMPONENT',
    item: { componentId: component.id, props: component.defaultProps },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`p-3 mb-2 rounded-md border bg-card hover:bg-accent cursor-move transition-colors ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-2xl">{component.icon}</span>
        <span className="text-sm font-medium">{component.name}</span>
      </div>
    </div>
  );
}

export function ComponentSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const categories = Array.from(
    new Set(componentLibrary.map((c) => c.category))
  );

  if (collapsed) {
    return (
      <div className="w-12 border-r bg-background flex flex-col items-center py-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(false)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="w-64 border-r bg-background flex flex-col">
      <div className="h-14 border-b px-4 flex items-center justify-between">
        <h2 className="font-semibold">Components</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(true)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4">
        <Accordion type="multiple" defaultValue={categories} className="w-full">
          {categories.map((category) => (
            <AccordionItem key={category} value={category}>
              <AccordionTrigger className="text-sm font-medium">
                {category}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {componentLibrary
                    .filter((c) => c.category === category)
                    .map((component) => (
                      <DraggableComponent
                        key={component.id}
                        component={component}
                      />
                    ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollArea>

      <div className="p-4 border-t text-xs text-muted-foreground">
        Drag components to the canvas
      </div>
    </div>
  );
}
