# Topskill Brand Colors

This document describes the custom color system extracted from the Topskill logo and implemented using Tailwind CSS v4.

## Color Palette

### Primary Colors
- **Primary**: `#336AEA` (extracted from the logo)
- **Primary Foreground**: `#ffffff` (white text on primary background)

### Secondary Colors
- **Secondary**: `#6366F1` (complementary indigo)
- **Secondary Foreground**: `#ffffff` (white text on secondary background)

### Accent Colors
- **Accent**: `#8B5CF6` (purple for variety)
- **Accent Foreground**: `#ffffff` (white text on accent background)

## Usage

### Basic Colors
```jsx
// Primary colors
<div className="bg-primary text-primary-foreground">Primary background</div>
<div className="text-primary">Primary text</div>

// Secondary colors
<div className="bg-secondary text-secondary-foreground">Secondary background</div>
<div className="text-secondary">Secondary text</div>

// Accent colors
<div className="bg-accent text-accent-foreground">Accent background</div>
<div className="text-accent">Accent text</div>
```

### Color Variations
Each color has a full scale from 50 to 900:

```jsx
// Primary variations
<div className="bg-primary-50">Very light primary</div>
<div className="bg-primary-100">Light primary</div>
<div className="bg-primary-200">Lighter primary</div>
<div className="bg-primary-300">Light primary</div>
<div className="bg-primary-400">Medium light primary</div>
<div className="bg-primary-500">Primary (main color)</div>
<div className="bg-primary-600">Medium dark primary</div>
<div className="bg-primary-700">Dark primary</div>
<div className="bg-primary-800">Darker primary</div>
<div className="bg-primary-900">Very dark primary</div>

// Secondary variations (same pattern)
<div className="bg-secondary-50">Very light secondary</div>
<div className="bg-secondary-500">Secondary (main color)</div>
<div className="bg-secondary-900">Very dark secondary</div>
```

### Common Use Cases

#### Buttons
```jsx
// Primary button
<button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors">
  Primary Button
</button>

// Secondary button
<button className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary-600 transition-colors">
  Secondary Button
</button>

// Outline button
<button className="border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
  Outline Button
</button>
```

#### Cards
```jsx
// Primary card
<div className="bg-primary-50 border border-primary-200 p-6 rounded-lg">
  <h4 className="text-primary font-semibold">Primary Card</h4>
  <p className="text-foreground">Card content</p>
</div>

// Secondary card
<div className="bg-secondary-50 border border-secondary-200 p-6 rounded-lg">
  <h4 className="text-secondary font-semibold">Secondary Card</h4>
  <p className="text-foreground">Card content</p>
</div>
```

#### Text
```jsx
// Primary text
<p className="text-primary">Primary text color</p>
<p className="text-primary-600">Darker primary text</p>

// Secondary text
<p className="text-secondary">Secondary text color</p>
<p className="text-secondary-600">Darker secondary text</p>
```

## Implementation Details

The colors are defined in `styles/globals.css` using Tailwind v4's `@theme` directive:

1. **CSS Custom Properties**: Colors are defined as CSS custom properties in `:root`
2. **Tailwind Integration**: The `@theme inline` directive maps these to Tailwind's color system
3. **Full Color Scale**: Each color has a complete scale from 50-900 for flexibility

## Demo

Visit `/colors` to see a live demonstration of all the colors and their usage examples.

## Logo Integration

The TopskillLogo component now uses the primary color by default:

```jsx
// Uses primary color by default
<TopskillLogo />

// Can still override with custom color
<TopskillLogo fill="#custom-color" />
``` 