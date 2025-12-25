// sections/Integrations.tsx
export default function Integrations() {
  const integrations = [
    { name: "GitHub", description: "Code collaboration and version control" },
    { name: "Discord", description: "Community communication platform" },
    { name: "Zoom", description: "Live sessions and meetings" },
    { name: "Notion", description: "Course materials and documentation" },
    { name: "Google Meet", description: "Video conferencing for classes" },
    { name: "Slack", description: "Team communication and support" },
  ];

  return (
    <section id="integrations" className="py-20 px-4 bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Integrations</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Seamlessly integrated with popular tools and platforms
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-background text-center hover:bg-surface transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-lg font-bold">{integration.name.charAt(0)}</span>
              </div>
              <h3 className="font-bold mb-2">{integration.name}</h3>
              <p className="text-sm text-text-secondary">{integration.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}