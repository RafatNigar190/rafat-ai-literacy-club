
const resources = [
  {
    title: "AI Fundamentals",
    category: "BEGINNER GUIDE",
    description: "Understand artificial intelligence and its basic concepts.",
  },
  {
    title: "Prompt Engineering",
    category: "PRACTICAL LEARNING",
    description: "Learn how to communicate effectively with AI systems.",
  },
  {
    title: "Responsible AI",
    category: "AI AWARENESS",
    description: "Explore AI ethics, privacy, bias and responsible usage.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#080b11] text-white px-6 py-16">
      <a href="/" className="text-[#91e8f2] text-sm">
        ← Back to Home
      </a>

      <div className="max-w-5xl mx-auto mt-24">
        <p className="text-[#91e8f2] tracking-[4px] text-xs">
          RAFAT AI LITERACY CLUB / LIBRARY
        </p>

        <h1 className="text-5xl font-bold mt-6">
          Explore. <span className="text-[#91e8f2]">Learn. Grow.</span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl leading-8">
          A growing collection of free learning materials
          to help you understand artificial intelligence.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {resources.map((resource) => (
            <article
              key={resource.title}
              className="border border-white/10 bg-white/3
                backdrop-blur-xl p-7"
            >
              <p className="text-[#91e8f2] text-xs tracking-widest">
                {resource.category}
              </p>

              <h2 className="text-xl font-semibold mt-6">
                {resource.title}
              </h2>

              <p className="text-gray-400 text-sm leading-7 mt-4">
                {resource.description}
              </p>

              <span className="inline-block mt-8 text-gray-500 text-xs">
                RESOURCE COMING SOON
              </span>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
