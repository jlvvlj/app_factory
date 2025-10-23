'use client';

import { useRef, useState } from 'react';
import { useDrop } from 'react-dnd';
import { DroppedComponent as DroppedComponentType } from '@/lib/types';
import { DroppedComponent } from '@/components/dropped-component';

interface CanvasProps {
  components: DroppedComponentType[];
  onDrop: (componentId: string, position: { x: number; y: number }, props: Record<string, any>) => void;
  onMove: (id: string, position: { x: number; y: number }) => void;
  onRemove: (id: string) => void;
}

export function Canvas({ components, onDrop, onMove, onRemove }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'COMPONENT',
    drop: (item: { componentId: string; props: Record<string, any> }, monitor) => {
      const offset = monitor.getClientOffset();
      if (offset && canvasRef.current) {
        const canvasRect = canvasRef.current.getBoundingClientRect();
        let x = offset.x - canvasRect.left;
        let y = offset.y - canvasRect.top;

        // Apply non-overlapping logic
        const adjustedPosition = findNonOverlappingPosition(
          { x, y },
          components,
          200, // Estimated component width
          100  // Estimated component height
        );

        onDrop(item.componentId, adjustedPosition, item.props);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  // Function to find a non-overlapping position
  const findNonOverlappingPosition = (
    targetPos: { x: number; y: number },
    existingComponents: DroppedComponentType[],
    width: number,
    height: number
  ) => {
    let { x, y } = targetPos;
    const spacing = 20;

    // Check if position overlaps with any existing component
    const hasOverlap = () => {
      return existingComponents.some((comp) => {
        const compX = comp.position.x;
        const compY = comp.position.y;
        return !(
          x + width < compX ||
          x > compX + width ||
          y + height < compY ||
          y > compY + height
        );
      });
    };

    // If overlapping, try to find a nearby non-overlapping position
    if (hasOverlap()) {
      const maxAttempts = 100;
      let attempts = 0;
      let found = false;

      // Try positions in a spiral pattern
      while (attempts < maxAttempts && !found) {
        const angle = (attempts / maxAttempts) * Math.PI * 2;
        const radius = spacing * (1 + Math.floor(attempts / 8));
        x = targetPos.x + Math.cos(angle) * radius;
        y = targetPos.y + Math.sin(angle) * radius;

        // Ensure within bounds
        if (canvasRef.current) {
          x = Math.max(0, Math.min(x, canvasRef.current.clientWidth - width));
          y = Math.max(0, Math.min(y, canvasRef.current.clientHeight - height));
        }

        if (!hasOverlap()) {
          found = true;
        }
        attempts++;
      }
    }

    return { x, y };
  };

  const handleComponentMove = (id: string, newPosition: { x: number; y: number }) => {
    // Apply non-overlapping logic when moving
    const component = components.find((c) => c.id === id);
    if (!component) return;

    const otherComponents = components.filter((c) => c.id !== id);
    const adjustedPosition = findNonOverlappingPosition(
      newPosition,
      otherComponents,
      200,
      100
    );

    onMove(id, adjustedPosition);
  };

  const setRefs = (node: HTMLDivElement | null) => {
    canvasRef.current = node;
    drop(node);
  };

  return (
    <div
      ref={setRefs}
      className={`flex-1 relative bg-slate-50 overflow-auto ${
        isOver ? 'bg-blue-50' : ''
      }`}
    >
      {components.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <p className="text-lg font-medium">Drop components here</p>
            <p className="text-sm">Drag components from the sidebar to start building</p>
          </div>
        </div>
      )}

      {components.map((component) => (
        <DroppedComponent
          key={component.id}
          component={component}
          onMove={handleComponentMove}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
