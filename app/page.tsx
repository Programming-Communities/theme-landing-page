// app/page.tsx
'use client';

import { useDeviceDetection } from '@/components/device/useDeviceDetection';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import ProfileCards from '@/sections/ProfileCards';
import Integrations from '@/sections/Integrations';
import Faqs from '@/sections/Faqs';
import Footer from '@/sections/Footer';
import ThemeInfo from '@/components/theme/ui/ThemeInfo';
import DarkModeToggle from '@/components/theme/ui/DarkModeToggle';
import FontSelector from '@/components/theme/ui/FontSelector';
import ThemeSettingsButton from '@/components/theme/ui/ThemeSettingsButton';

export default function Home() {
  const deviceType = useDeviceDetection();
  
  return (
    <div className="min-h-screen bg-background text-text-primary transition-colors duration-300">
      {/* Theme controls - positioned based on device */}
      {deviceType === 'desktop' && (
        <>
          <div className="fixed top-4 left-4 z-40">
            <ThemeInfo />
          </div>
          <div className="fixed top-4 right-4 z-40 flex gap-2">
            <DarkModeToggle />
            <FontSelector />
            <ThemeSettingsButton />
          </div>
        </>
      )}
      
      {deviceType === 'laptop' && (
        <>
          <div className="fixed top-4 left-4 z-40">
            <ThemeInfo />
          </div>
          <div className="fixed top-4 right-4 z-40 flex gap-2">
            <DarkModeToggle />
            <ThemeSettingsButton />
          </div>
        </>
      )}
      
      {deviceType === 'tablet' && (
        <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-2">
          <DarkModeToggle />
          <FontSelector />
          <ThemeSettingsButton />
        </div>
      )}
      
      {deviceType === 'mobile' && (
        <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2">
          <ThemeSettingsButton />
        </div>
      )}
      
      {/* Main content */}
      <main>
        <Navbar />
        <Hero />
        <Features />
        <ProfileCards />
        <Integrations />
        <Faqs />
        <Footer />
      </main>
    </div>
  );
}