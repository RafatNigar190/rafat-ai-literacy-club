
const BOOKING_FORM = "https://forms.gle/ZEYni9oTMPDNmPFj6";

export default function SessionsPage() {
  return (
    <main className="min-h-screen bg-[#080b11] text-white px-6 py-16">
      <a href="/" className="text-[#91e8f2] text-sm">
        ← Back to Home
      </a>

      <div className="max-w-4xl mx-auto mt-24">
        <p className="text-[#91e8f2] tracking-[4px] text-xs">
          RAFAT AI LITERACY CLUB / SESSIONS
        </p>

        <h1 className="text-5xl font-bold mt-6">
          Learn AI.{" "}
          <span className="text-[#91e8f2]">Build the Future.</span>
        </h1>

        <p className="text-gray-400 mt-6 leading-8 max-w-2xl">
          Explore artificial intelligence through practical
          learning, advanced concepts, live demonstrations
          and guided team projects.
        </p>

        <div className="mt-16 border border-white/10
          bg-white/3 backdrop-blur-xl p-8">

          <p className="text-[#91e8f2] text-xs tracking-widest">
            FEATURED WORKSHOP
          </p>

          <h2 className="text-2xl font-semibold mt-4">
            Artificial Intelligence & Innovation Workshop
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            A practical, responsible and project-based
            introduction to modern AI.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <div>
              <p className="text-[#91e8f2] text-xs tracking-widest">
                TARGET AUDIENCE
              </p>
              <p className="mt-2 text-gray-300">
                Students of Classes VIII–XII
              </p>
            </div>

            <div>
              <p className="text-[#91e8f2] text-xs tracking-widest">
                DURATION
              </p>
              <p className="mt-2 text-gray-300">
               45 minutes - 1 hours
              </p>
            </div>

            <div>
              <p className="text-[#91e8f2] text-xs tracking-widest">
                FORMAT
              </p>
              <p className="mt-2 text-gray-300">
                Interactive sessions and live demonstrations
              </p>
            </div>

            <div>
              <p className="text-[#91e8f2] text-xs tracking-widest">
                PROJECTS
              </p>
              <p className="mt-2 text-gray-300">
                Two guided AI projects
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="font-semibold text-lg">
              What will you explore?
            </h3>

            <ul className="text-gray-400 text-sm leading-8 mt-4 list-disc pl-5">
              <li>AI foundations and generative AI</li>
              <li>Prompt engineering and advanced AI concepts</li>
              <li>Responsible AI and critical thinking</li>
              <li>AI Study Companion project</li>
              <li>Smart Waste Sorting Prototype</li>
            </ul>
          </div>

          <a
            href={BOOKING_FORM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-10 bg-[#20d0e4]
              text-[#000000] px-8 py-4 text-xs
              tracking-widest font-bold hover:opacity-80
              transition"
          >
            BOOK YOUR SESSION ↗
          </a>

          <p className="text-gray-500 text-xs mt-4">
            Complete the booking form to submit your request.
          </p>
        </div>
      </div>
    </main>
  );
}
