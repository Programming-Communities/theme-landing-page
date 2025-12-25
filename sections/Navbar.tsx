// sections/Navbar.tsx
'use client';

import Button from "@/components/Button";
import { useDeviceDetection } from "@/components/device/useDeviceDetection";
import { useTheme } from "@/components/theme/contexts/ThemeContext";
import { Settings, Type, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {
  const deviceType = useDeviceDetection();
  const { theme, fontFamily, isDarkMode, toggleDarkMode, setFontFamily } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  // Logo component
  const Logo = () => (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
        <span className="text-white font-bold text-lg">EC</span>
      </div>
      <div>
        <div className="font-bold text-lg leading-tight">English</div>
        <div className="text-sm opacity-75 leading-tight">Communities.pk</div>
      </div>
    </div>
  );

  // Theme controls based on device
  const renderThemeControls = () => {
    switch (deviceType) {
      case 'mobile':
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-surface border border-border"
              title={isDarkMode ? "Light Mode" : "Dark Mode"}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 rounded-full bg-surface border border-border"
              title="Theme Settings"
            >
              <Settings size={20} />
            </button>
          </div>
        );
        
      case 'tablet':
        return (
          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface border border-border text-sm"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span>{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface border border-border text-sm"
            >
              <Type size={16} />
              <span>Font</span>
            </button>
          </div>
        );
        
      case 'laptop':
      case 'desktop':
        return (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-surface border border-border transition-colors"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <div className="text-sm">
                <div className="font-medium">Theme: {theme.replace('-', ' ')}</div>
                <div className="text-xs opacity-75" style={{ fontFamily }}>Font: {fontFamily}</div>
              </div>
            </div>
            
            <Button variant="secondary" className="hidden md:inline-flex">Log In</Button>
            <Button variant="primary" className="hidden md:inline-flex">Sign Up</Button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <nav className="sticky top-0 z-50 py-4 px-4 md:px-8 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Logo />
            
            {/* Navigation Links - Hide on mobile */}
            {deviceType !== 'mobile' && (
              <div className="hidden md:flex gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.label} 
                    href={link.href}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          
          {/* Theme Controls & Auth Buttons */}
          {renderThemeControls()}
          
          {/* Mobile Menu Button */}
          {deviceType === 'mobile' && (
            <button 
              className="p-2 rounded-lg border border-border"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
        
        {/* Mobile Navigation */}
        {(deviceType === 'mobile' && showMobileMenu) && (
          <div className="mt-4 md:hidden">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href}
                  className="block px-4 py-3 rounded-lg bg-surface hover:bg-surface/80 transition-colors"
                  onClick={() => setShowMobileMenu(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Theme Menu Modal */}
      {showThemeMenu && (
        <div className="fixed inset-0 z-50" onClick={() => setShowThemeMenu(false)}>
          <div className="absolute right-4 top-16 bg-surface border border-border rounded-lg shadow-xl p-4 min-w-48"
               onClick={(e) => e.stopPropagation()}>
            <div className="space-y-2">
              <button 
                onClick={() => {
                  toggleDarkMode();
                  setShowThemeMenu(false);
                }}
                className="w-full text-left px-3 py-2 rounded hover:bg-background flex items-center gap-2"
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </button>
              <div className="border-t border-border my-2"></div>
              <div className="px-3 py-1 text-sm text-text-secondary">Font Family</div>
              {['system-ui', 'Inter', 'Roboto', 'Open Sans', 'Montserrat', 'Poppins'].map((font) => (
                <button
                  key={font}
                  onClick={() => {
                    setFontFamily(font);
                    setShowThemeMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded hover:bg-background ${
                    fontFamily === font ? 'bg-primary/20 text-primary' : ''
                  }`}
                  style={{ fontFamily: font }}
                >
                  {font}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}