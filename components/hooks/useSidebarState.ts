import { useEffect, useState } from 'react';

export const useSidebarState = () => {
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

  const toggleExpanded = () => {
    setExpanded(prev => !prev);
  };

  return {
    expanded,
    setExpanded,
    toggleExpanded,
    mounted,
  };
}; 