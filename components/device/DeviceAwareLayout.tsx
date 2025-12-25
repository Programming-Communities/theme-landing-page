// components/device/DeviceAwareLayout.tsx
'use client';

import { useDeviceDetection, DeviceType } from './DeviceDetector';
import MobileLayout from './MobileLayout';
import TabletLayout from './TabletLayout';
import LaptopLayout from './LaptopLayout';
import DesktopLayout from './DesktopLayout';

export default function DeviceAwareLayout({ children }: { children?: React.ReactNode }) {
  const deviceType = useDeviceDetection();
  
  switch (deviceType) {
    case 'mobile':
      return <MobileLayout>{children}</MobileLayout>;
    case 'tablet':
      return <TabletLayout>{children}</TabletLayout>;
    case 'laptop':
      return <LaptopLayout>{children}</LaptopLayout>;
    case 'desktop':
      return <DesktopLayout>{children}</DesktopLayout>;
    default:
      return <DesktopLayout>{children}</DesktopLayout>;
  }
}