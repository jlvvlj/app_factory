export interface ComponentDefinition {
  id: string;
  name: string;
  category: string;
  defaultProps: Record<string, any>;
  code: (props: any) => string;
  previewCode: (props: any) => string;
  icon: string;
}

export const componentLibrary: ComponentDefinition[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Form',
    icon: '🔘',
    defaultProps: { variant: 'default', size: 'default', children: 'Click me' },
    code: (props) => `<Button variant="${props.variant}" size="${props.size}">${props.children}</Button>`,
    previewCode: (props) => `import { Button } from "@/components/ui/button";\n\n<Button variant="${props.variant}" size="${props.size}">${props.children}</Button>`,
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Form',
    icon: '📝',
    defaultProps: { type: 'text', placeholder: 'Enter text...' },
    code: (props) => `<Input type="${props.type}" placeholder="${props.placeholder}" />`,
    previewCode: (props) => `import { Input } from "@/components/ui/input";\n\n<Input type="${props.type}" placeholder="${props.placeholder}" />`,
  },
  {
    id: 'card',
    name: 'Card',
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
    previewCode: (props) => `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";\n\n<Card>
  <CardHeader>
    <CardTitle>${props.title}</CardTitle>
    <CardDescription>${props.description}</CardDescription>
  </CardHeader>
  <CardContent>
    <p>${props.content}</p>
  </CardContent>
</Card>`,
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Display',
    icon: '🏷️',
    defaultProps: { variant: 'default', children: 'Badge' },
    code: (props) => `<Badge variant="${props.variant}">${props.children}</Badge>`,
    previewCode: (props) => `import { Badge } from "@/components/ui/badge";\n\n<Badge variant="${props.variant}">${props.children}</Badge>`,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Form',
    icon: '☑️',
    defaultProps: { label: 'Accept terms' },
    code: (props) => `<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">${props.label}</Label>
</div>`,
    previewCode: (props) => `import { Checkbox } from "@/components/ui/checkbox";\nimport { Label } from "@/components/ui/label";\n\n<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">${props.label}</Label>
</div>`,
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Form',
    icon: '🔀',
    defaultProps: { label: 'Enable notifications' },
    code: (props) => `<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">${props.label}</Label>
</div>`,
    previewCode: (props) => `import { Switch } from "@/components/ui/switch";\nimport { Label } from "@/components/ui/label";\n\n<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">${props.label}</Label>
</div>`,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'Form',
    icon: '📄',
    defaultProps: { placeholder: 'Type your message here...' },
    code: (props) => `<Textarea placeholder="${props.placeholder}" />`,
    previewCode: (props) => `import { Textarea } from "@/components/ui/textarea";\n\n<Textarea placeholder="${props.placeholder}" />`,
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Display',
    icon: '⚠️',
    defaultProps: { title: 'Heads up!', description: 'You can add components to your app.' },
    code: (props) => `<Alert>
  <AlertTitle>${props.title}</AlertTitle>
  <AlertDescription>${props.description}</AlertDescription>
</Alert>`,
    previewCode: (props) => `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";\n\n<Alert>
  <AlertTitle>${props.title}</AlertTitle>
  <AlertDescription>${props.description}</AlertDescription>
</Alert>`,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'Display',
    icon: '👤',
    defaultProps: { fallback: 'CN' },
    code: (props) => `<Avatar>
  <AvatarFallback>${props.fallback}</AvatarFallback>
</Avatar>`,
    previewCode: (props) => `import { Avatar, AvatarFallback } from "@/components/ui/avatar";\n\n<Avatar>
  <AvatarFallback>${props.fallback}</AvatarFallback>
</Avatar>`,
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'Display',
    icon: '📊',
    defaultProps: { value: 60 },
    code: (props) => `<Progress value={${props.value}} />`,
    previewCode: (props) => `import { Progress } from "@/components/ui/progress";\n\n<Progress value={${props.value}} />`,
  },
  {
    id: 'separator',
    name: 'Separator',
    category: 'Layout',
    icon: '➖',
    defaultProps: {},
    code: () => `<Separator />`,
    previewCode: () => `import { Separator } from "@/components/ui/separator";\n\n<Separator />`,
  },
  {
    id: 'tabs',
    name: 'Tabs',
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
    previewCode: () => `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";\n\n<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
  },
  {
    id: 'accordion',
    name: 'Accordion',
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
    previewCode: () => `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";\n\n<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
  },
];
