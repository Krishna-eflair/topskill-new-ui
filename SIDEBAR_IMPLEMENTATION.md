# Sidebar Implementation

## Overview

The sidebar has been refactored to be reusable and maintain its state across navigation. The implementation uses React Context to share state between components and localStorage for persistence.

## Key Features

### 1. State Persistence
- Sidebar expanded/collapsed state is saved to localStorage
- State persists across page navigation and browser refresh
- Uses `sidebarExpanded` key in localStorage

### 2. Reusable Components
- **Sidebar Component**: `components/navigation/Sidebar.tsx`
  - Handles all sidebar UI and interactions
  - Uses shared context for state management
  - Supports different user types (recruiter, talent, admin)

- **Sidebar Context**: `components/layouts/SidebarContext.tsx`
  - Provides global state management
  - Handles localStorage persistence
  - Prevents hydration mismatches

- **Dashboard Layout**: `components/layouts/DashboardLayout.tsx`
  - Uses the sidebar component
  - Adjusts layout margin based on sidebar state
  - Handles breadcrumbs and navigation

### 3. State Management

#### Context Provider
```typescript
const SidebarProvider: React.FC<SidebarProviderProps> = ({ children }) => {
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Load state from localStorage on mount
  // Save state to localStorage when changed
  // Prevent hydration mismatches
}
```

#### Usage in Components
```typescript
const { expanded, setExpanded, mounted } = useSidebar();
```

### 4. Layout Adjustments
The main content area adjusts its margin based on sidebar state:
- Collapsed: `ml-32` (128px)
- Expanded: `ml-58` (232px)

## Implementation Details

### File Structure
```
components/
├── layouts/
│   ├── DashboardLayout.tsx      # Main layout component
│   └── SidebarContext.tsx       # Context provider
├── navigation/
│   └── Sidebar.tsx             # Sidebar component
└── hooks/
    └── useSidebarState.ts      # Reusable hook (optional)
```

### App Integration
The `SidebarProvider` is wrapped around the entire app in `pages/_app.tsx`:

```typescript
export default function App({ Component, pageProps }: AppProps) {
  return (
    <SidebarProvider>
      <Component {...pageProps} />
    </SidebarProvider>
  );
}
```

## Testing

A test page has been created at `/test-sidebar` to verify:
- Sidebar state persistence across navigation
- Proper layout adjustments
- Active menu highlighting
- localStorage functionality

## Benefits

1. **Reusability**: Sidebar can be used in any layout
2. **State Persistence**: User preferences are maintained
3. **Performance**: Context prevents unnecessary re-renders
4. **Maintainability**: Clean separation of concerns
5. **User Experience**: Consistent behavior across navigation

## Usage

### Basic Usage
```typescript
import DashboardLayout from "@/components/layouts/DashboardLayout";

export default function MyPage() {
  return (
    <DashboardLayout userType="recruiter" title="My Page">
      {/* Your content */}
    </DashboardLayout>
  );
}
```

### Custom Sidebar Usage
```typescript
import Sidebar from "@/components/navigation/Sidebar";
import { useSidebar } from "@/components/layouts/SidebarContext";

export default function CustomLayout() {
  const { expanded } = useSidebar();
  
  return (
    <div className={`${expanded ? 'ml-58' : 'ml-32'}`}>
      <Sidebar userType="recruiter" />
      {/* Your content */}
    </div>
  );
}
```

## Migration Notes

The original sidebar implementation in `DashboardLayout.tsx` has been:
1. Extracted into a separate `Sidebar` component
2. State management moved to context
3. Layout logic simplified
4. Added persistence functionality

All existing functionality is preserved while improving reusability and user experience. 