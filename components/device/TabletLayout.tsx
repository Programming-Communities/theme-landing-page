// components/device/TabletLayout.tsx
export default function TabletLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tablet-layout min-h-screen bg-background text-text-primary">
      {children}
    </div>
  );
}