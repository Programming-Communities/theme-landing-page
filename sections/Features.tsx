// sections/Features.tsx
export default function Features() {
  const features = [
    { title: "Programming Courses", description: "Learn web development, TypeScript, Next.js and more" },
    { title: "English Speaking", description: "Improve your communication skills with our English courses" },
    { title: "Community Support", description: "Get help from 601+ programming communities" },
    { title: "Job Opportunities", description: "Find freelance and full-time opportunities" },
    { title: "Live Sessions", description: "Interactive live coding sessions with experts" },
    { title: "Project Based Learning", description: "Learn by building real-world projects" },
  ];

  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Features</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Everything you need to learn programming and advance your career
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-border bg-surface hover:bg-surface/80 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-xl">{index + 1}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}