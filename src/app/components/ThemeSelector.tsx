// app/components/ThemeSelector.tsx
"use client"

import { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

// 1. Define an icon for each of your themes
const SunIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const WaveIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6c3 0 3 4 6 4s3-4 6-4 3 4 6 4"></path><path d="M3 12c3 0 3 4 6 4s3-4 6-4 3 4 6 4"></path><path d="M3 18c3 0 3 4 6 4s3-4 6-4 3 4 6 4"></path></svg>;
const LeafIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8z"></path><path d="M12 2a4 4 0 0 0-4 4v0a4 4 0 0 0 4 4 4 4 0 0 0 4-4v0a4 4 0 0 0-4-4z"></path></svg>;

// 2. Create a map from theme name to icon component
const themeIcons: { [key: string]: JSX.Element } = {
  light: <SunIcon />,
  ocean: <WaveIcon />,
  forest: <LeafIcon />,
};

export default function ThemeSelector() {
  const { theme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Effect to ensure the component is mounted before rendering UI that depends on the theme
  useEffect(() => setMounted(true), []);

  // Effect to close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  if (!mounted) {
    return null; // Don't render anything until the component is mounted
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* The main button that shows the current theme icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-background text-foreground shadow-lg hover:bg-muted transition-colors"
        aria-label="Toggle theme"
      >
        {themeIcons[theme as string]}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 w-40 bg-background rounded-lg shadow-lg py-1 transition-all duration-300">
          {/* 3. Dynamically create a button for each available theme */}
          {themes.map((themeName) => (
            <button
              key={themeName}
              onClick={() => { setTheme(themeName); setIsOpen(false); }}
              className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-gray-200 hover:text-primary-foreground flex items-center gap-3 capitalize"
            >
              {themeIcons[themeName]} {themeName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}