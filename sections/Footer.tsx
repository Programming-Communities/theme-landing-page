// sections/Footer.tsx
export default function Footer() {
  const footerLinks = [
    { href: "#", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms & Conditions" },
    { href: "#", label: "About Us" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Blog" },
  ];

  return (
    <footer className="py-12 px-4 border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-secondary"></div>
              <div>
                <div className="font-bold text-lg">English</div>
                <div className="text-sm opacity-75">Communities.pk</div>
              </div>
            </div>
            <p className="text-text-secondary text-sm">
              Learn programming, connect with communities, and grow your career.
            </p>
          </div>
          
          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-text-secondary text-sm">
          <p>© {new Date().getFullYear()} English Communities. All rights reserved.</p>
          <p className="mt-2">Member of 601+ Programming Communities Worldwide</p>
        </div>
      </div>
    </footer>
  );
}   