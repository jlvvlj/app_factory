# Shadcn App Builder

A visual drag-and-drop application builder for creating React applications with shadcn/ui components.

## Features

- **Collapsible Component Sidebar**: Browse and access all shadcn/ui components organized by category
- **Drag and Drop Interface**: Intuitive drag-and-drop functionality to add components to your canvas
- **Smart Positioning**: Automatic non-overlapping positioning system prevents component overlap
- **Live Preview**: See your components rendered in real-time as you build
- **Code Generation**: Generate clean, production-ready React/TypeScript code
- **Export Functionality**: Download your generated application code instantly

## Components Included

- **Form Components**: Button, Input, Checkbox, Switch, Textarea
- **Layout Components**: Card, Separator, Tabs, Accordion
- **Display Components**: Badge, Alert, Avatar, Progress

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## How to Use

1. **Browse Components**: Open the sidebar to see all available shadcn/ui components organized by category
2. **Drag Components**: Click and drag any component from the sidebar onto the canvas
3. **Move Components**: Drag dropped components around the canvas to reposition them
4. **Remove Components**: Hover over a component and click the X button to remove it
5. **View Code**: Click "Show Code" to see the generated React code
6. **Download**: Click "Download Code" to export your application as a `.tsx` file

## Technology Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **shadcn/ui**: High-quality React components
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **react-dnd**: Drag and drop functionality

## Project Structure

```
app/
  ├── page.tsx          # Main application page
  ├── layout.tsx        # Root layout
  └── globals.css       # Global styles
components/
  ├── ui/               # shadcn/ui components
  ├── canvas.tsx        # Drop zone canvas
  ├── component-sidebar.tsx    # Component library sidebar
  ├── dropped-component.tsx    # Individual dropped components
  └── code-generator.tsx       # Code generation utility
lib/
  ├── utils.ts          # Utility functions
  ├── types.ts          # TypeScript types
  └── component-library.ts     # Component definitions
```

## License

MIT
