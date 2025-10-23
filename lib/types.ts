export interface DroppedComponent {
  id: string;
  componentId: string;
  position: { x: number; y: number };
  props: Record<string, any>;
}
