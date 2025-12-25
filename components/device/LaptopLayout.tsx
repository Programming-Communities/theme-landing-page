// components/device/LaptopLayout.tsx
export default function LaptopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="laptop-layout min-h-screen bg-background text-text-primary">
      {children}
    </div>
  );
}