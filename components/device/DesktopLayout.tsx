// components/device/DesktopLayout.tsx
'use client';

import ThemeSettingsButton from '@/components/theme/ui/ThemeSettingsButton';
import FontSelector from '@/components/theme/ui/FontSelector';
import DarkModeToggle from '@/components/theme/ui/DarkModeToggle';
import ThemeInfo from '@/components/theme/ui/ThemeInfo';

export default function DesktopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-text-primary transition-colors duration-300">
      {/* Theme info bar at top */}
      <div className="fixed top-4 left-4 z-40">
        <ThemeInfo />
      </div>
      
      {/* Theme controls positioned in corners */}
      <div className="fixed top-4 right-4 z-40 flex gap-2">
        <DarkModeToggle />
        <FontSelector />
        <ThemeSettingsButton />
      </div>
      
      {/* Main content */}
      <main className="pt-4">
        {children}
      </main>
    </div>
  );
}