// components/device/MobileLayout.tsx
export default function MobileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mobile-layout min-h-screen bg-background text-text-primary">
      {children}
    </div>
  );
}