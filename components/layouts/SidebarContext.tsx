import React, { createContext, useContext, useEffect, useState } from 'react';

interface SidebarContextType {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  mounted: boolean;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

interface SidebarProviderProps {
  children: React.ReactNode;
}

export const SidebarProvider: React.FC<SidebarProviderProps> = ({ children }) => {
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const savedExpanded = localStorage.getItem("sidebarExpanded");
      if (savedExpanded !== null) {
        setExpanded(JSON.parse(savedExpanded));
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sidebarExpanded", JSON.stringify(expanded));
    }
  }, [expanded, mounted]);

  const value = {
    expanded,
    setExpanded,
    mounted,
  };

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
}; 