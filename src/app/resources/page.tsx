
const resources = [
  {
    title: "AI Fundamentals",
    category: "BEGINNER GUIDE",
    description:
      "Understand artificial intelligence and its basic concepts.",
  },
  {
    title: "Prompt Engineering",
    category: "PRACTICAL LEARNING",
    description:
      "Learn how to communicate effectively with AI systems.",
  },
  {
    title: "Responsible AI",
    category: "AI AWARENESS",
    description:
      "Explore AI ethics, privacy, bias and responsible usage.",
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
          Explore.{" "}
          <span className="text-[#91e8f2]">Learn. Grow.</span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl leading-8">
          Explore our workshop proposals and free learning
          resources to develop your understanding of AI.
        </p>

        {/* WORKSHOP PROPOSAL DOWNLOAD */}

        <section className="mt-14 border border-[#91e8f2]/30
          bg-white/3 backdrop-blur-xl p-8">

          <p className="text-[#91e8f2] text-xs tracking-widest">
            OFFICIAL WORKSHOP DOCUMENT
          </p>

          <h2 className="text-2xl font-semibold mt-5">
            AI & Innovation Workshop Proposal
          </h2>

          <p className="text-gray-400 text-sm leading-7 mt-4 max-w-2xl">
            Explore the detailed proposal of Rafat AI Literacy
            Club, including workshop objectives, target audience,
            advanced AI concepts, session structure, activities,
            guided projects and expected learning outcomes.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="/workshop-proposal.docx"
              download="Rafat_AI_Literacy_Club_Workshop_Proposal.docx"
              className="inline-block bg-[#1eb0c0]
                text-[#071017] px-7 py-4 text-xs
                font-bold tracking-widest hover:opacity-80
                transition"
            >
              DOWNLOAD PROPOSAL ↓
            </a>

            <a
              href="/sessions"
              className="inline-block border border-[#91e8f2]/50
                px-7 py-4 text-xs font-bold tracking-widest
                hover:bg-white/5 transition"
            >
              BOOK A SESSION ↗
            </a>
          </div>
        </section>

        {/* OTHER RESOURCES */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">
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
