'use client';

import { useRef } from 'react';
import { useDrag } from 'react-dnd';
import { DroppedComponent as DroppedComponentType } from '@/lib/types';
import { componentLibrary } from '@/lib/component-library';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { X } from 'lucide-react';

interface DroppedComponentProps {
  component: DroppedComponentType;
  onMove: (id: string, position: { x: number; y: number }) => void;
  onRemove: (id: string) => void;
}

export function DroppedComponent({ component, onMove, onRemove }: DroppedComponentProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'DROPPED_COMPONENT',
    item: () => {
      return { id: component.id, position: component.position };
    },
    end: (item, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      if (delta && item) {
        const newPosition = {
          x: Math.max(0, component.position.x + delta.x),
          y: Math.max(0, component.position.y + delta.y),
        };
        onMove(item.id, newPosition);
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  drag(ref);

  const componentDef = componentLibrary.find((c) => c.id === component.componentId);
  if (!componentDef) return null;

  const renderComponent = () => {
    const props = component.props;

    switch (component.componentId) {
      case 'button':
        return <Button variant={props.variant as any} size={props.size as any}>{props.children}</Button>;

      case 'input':
        return <Input type={props.type} placeholder={props.placeholder} />;

      case 'card':
        return (
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>{props.title}</CardTitle>
              <CardDescription>{props.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{props.content}</p>
            </CardContent>
          </Card>
        );

      case 'badge':
        return <Badge variant={props.variant as any}>{props.children}</Badge>;

      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox id={component.id} />
            <Label htmlFor={component.id}>{props.label}</Label>
          </div>
        );

      case 'switch':
        return (
          <div className="flex items-center space-x-2">
            <Switch id={component.id} />
            <Label htmlFor={component.id}>{props.label}</Label>
          </div>
        );

      case 'textarea':
        return <Textarea placeholder={props.placeholder} />;

      case 'alert':
        return (
          <Alert className="w-[350px]">
            <AlertTitle>{props.title}</AlertTitle>
            <AlertDescription>{props.description}</AlertDescription>
          </Alert>
        );

      case 'avatar':
        return (
          <Avatar>
            <AvatarFallback>{props.fallback}</AvatarFallback>
          </Avatar>
        );

      case 'progress':
        return <Progress value={props.value} className="w-[250px]" />;

      case 'separator':
        return <Separator className="w-[250px]" />;

      case 'tabs':
        return (
          <Tabs defaultValue="account" className="w-[400px]">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">Make changes to your account here.</TabsContent>
            <TabsContent value="password">Change your password here.</TabsContent>
          </Tabs>
        );

      case 'accordion':
        return (
          <Accordion type="single" collapsible className="w-[350px]">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        );

      default:
        return <div>Unknown component</div>;
    }
  };

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        left: component.position.x,
        top: component.position.y,
        cursor: 'move',
        opacity: isDragging ? 0.5 : 1,
      }}
      className="group"
    >
      <div className="relative">
        <Button
          variant="destructive"
          size="icon"
          className="absolute -right-2 -top-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
          onClick={() => onRemove(component.id)}
        >
          <X className="h-3 w-3" />
        </Button>
        <div className="border-2 border-dashed border-transparent group-hover:border-blue-400 rounded-md p-2 transition-colors">
          {renderComponent()}
        </div>
      </div>
    </div>
  );
}
