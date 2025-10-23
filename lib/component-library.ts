import { ComponentInfo } from './component-scanner';

export interface ComponentDefinition {
  id: string;
  name: string;
  category: string;
  defaultProps: Record<string, any>;
  code: (props: any) => string;
  previewCode: (props: any) => string;
  icon: string;
  fileName: string;
  filePath: string;
}

/**
 * Maps component names to their categories and default configurations
 */
const componentConfigs: Record<string, {
  category: string;
  icon: string;
  defaultProps?: Record<string, any>;
  code?: (props: any) => string;
  previewCode?: (props: any) => string;
}> = {
  'Accordion': {
    category: 'Layout',
    icon: '🪗',
    defaultProps: {},
    code: () => `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    previewCode: () => `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
  },
  'Alert': {
    category: 'Display',
    icon: '⚠️',
    defaultProps: { title: 'Heads up!', description: 'You can add components to your app.' },
    code: (props) => `<Alert>
  <AlertTitle>${props.title}</AlertTitle>
  <AlertDescription>${props.description}</AlertDescription>
</Alert>`,
    previewCode: (props) => `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert>
  <AlertTitle>${props.title}</AlertTitle>
  <AlertDescription>${props.description}</AlertDescription>
</Alert>`,
  },
  'Avatar': {
    category: 'Display',
    icon: '👤',
    defaultProps: { fallback: 'CN' },
    code: (props) => `<Avatar>
  <AvatarFallback>${props.fallback}</AvatarFallback>
</Avatar>`,
    previewCode: (props) => `import { Avatar, AvatarFallback } from "@/components/ui/avatar";

<Avatar>
  <AvatarFallback>${props.fallback}</AvatarFallback>
</Avatar>`,
  },
  'Badge': {
    category: 'Display',
    icon: '🏷️',
    defaultProps: { variant: 'default', children: 'Badge' },
    code: (props) => `<Badge variant="${props.variant}">${props.children}</Badge>`,
    previewCode: (props) => `import { Badge } from "@/components/ui/badge";

<Badge variant="${props.variant}">${props.children}</Badge>`,
  },
  'Button': {
    category: 'Form',
    icon: '🔘',
    defaultProps: { variant: 'default', size: 'default', children: 'Click me' },
    code: (props) => `<Button variant="${props.variant}" size="${props.size}">${props.children}</Button>`,
    previewCode: (props) => `import { Button } from "@/components/ui/button";

<Button variant="${props.variant}" size="${props.size}">${props.children}</Button>`,
  },
  'Card': {
    category: 'Layout',
    icon: '🃏',
    defaultProps: { title: 'Card Title', description: 'Card description', content: 'Card content goes here' },
    code: (props) => `<Card>
  <CardHeader>
    <CardTitle>${props.title}</CardTitle>
    <CardDescription>${props.description}</CardDescription>
  </CardHeader>
  <CardContent>
    <p>${props.content}</p>
  </CardContent>
</Card>`,
    previewCode: (props) => `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>${props.title}</CardTitle>
    <CardDescription>${props.description}</CardDescription>
  </CardHeader>
  <CardContent>
    <p>${props.content}</p>
  </CardContent>
</Card>`,
  },
  'Checkbox': {
    category: 'Form',
    icon: '☑️',
    defaultProps: { label: 'Accept terms' },
    code: (props) => `<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">${props.label}</Label>
</div>`,
    previewCode: (props) => `import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">${props.label}</Label>
</div>`,
  },
  'Input': {
    category: 'Form',
    icon: '📝',
    defaultProps: { type: 'text', placeholder: 'Enter text...' },
    code: (props) => `<Input type="${props.type}" placeholder="${props.placeholder}" />`,
    previewCode: (props) => `import { Input } from "@/components/ui/input";

<Input type="${props.type}" placeholder="${props.placeholder}" />`,
  },
  'Label': {
    category: 'Form',
    icon: '🏷',
    defaultProps: { text: 'Label Text' },
    code: (props) => `<Label>${props.text}</Label>`,
    previewCode: (props) => `import { Label } from "@/components/ui/label";

<Label>${props.text}</Label>`,
  },
  'Progress': {
    category: 'Display',
    icon: '📊',
    defaultProps: { value: 60 },
    code: (props) => `<Progress value={${props.value}} />`,
    previewCode: (props) => `import { Progress } from "@/components/ui/progress";

<Progress value={${props.value}} />`,
  },
  'ScrollArea': {
    category: 'Layout',
    icon: '📜',
    defaultProps: { content: 'Scrollable content here...' },
    code: (props) => `<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  ${props.content}
</ScrollArea>`,
    previewCode: (props) => `import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  ${props.content}
</ScrollArea>`,
  },
  'Separator': {
    category: 'Layout',
    icon: '➖',
    defaultProps: {},
    code: () => `<Separator />`,
    previewCode: () => `import { Separator } from "@/components/ui/separator";

<Separator />`,
  },
  'Switch': {
    category: 'Form',
    icon: '🔀',
    defaultProps: { label: 'Enable notifications' },
    code: (props) => `<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">${props.label}</Label>
</div>`,
    previewCode: (props) => `import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">${props.label}</Label>
</div>`,
  },
  'Tabs': {
    category: 'Layout',
    icon: '📑',
    defaultProps: {},
    code: () => `<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
    previewCode: () => `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
  },
  'Textarea': {
    category: 'Form',
    icon: '📄',
    defaultProps: { placeholder: 'Type your message here...' },
    code: (props) => `<Textarea placeholder="${props.placeholder}" />`,
    previewCode: (props) => `import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="${props.placeholder}" />`,
  },
};

/**
 * Converts scanned component info into a ComponentDefinition with default config
 */
export function buildComponentDefinition(componentInfo: ComponentInfo): ComponentDefinition {
  const config = componentConfigs[componentInfo.name] || {
    category: 'Other',
    icon: '🧩',
    defaultProps: {},
    code: (props: any) => `<${componentInfo.name} {...${JSON.stringify(props)}} />`,
    previewCode: (props: any) => `import { ${componentInfo.name} } from "@/components/ui/${componentInfo.fileName.replace('.tsx', '')}";

<${componentInfo.name} {...${JSON.stringify(props)}} />`,
  };

  return {
    id: componentInfo.fileName.replace(/\.(tsx|ts)$/, ''),
    name: componentInfo.name,
    category: config.category,
    icon: config.icon,
    fileName: componentInfo.fileName,
    filePath: componentInfo.filePath,
    defaultProps: config.defaultProps || {},
    code: config.code || ((props: any) => `<${componentInfo.name} {...${JSON.stringify(props)}} />`),
    previewCode: config.previewCode || ((props: any) => `import { ${componentInfo.name} } from "@/components/ui/${componentInfo.fileName.replace('.tsx', '')}";

<${componentInfo.name} {...${JSON.stringify(props)}} />`),
  };
}

/**
 * Builds the complete component library from scanned components
 */
export function buildComponentLibrary(components: ComponentInfo[]): ComponentDefinition[] {
  return components.map(buildComponentDefinition);
}
