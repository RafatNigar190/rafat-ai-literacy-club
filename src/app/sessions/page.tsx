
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
          Learn AI. <span className="text-[#91e8f2]">Explore More.</span>
        </h1>

        <p className="text-gray-400 mt-6 leading-8 max-w-2xl">
          Explore our AI literacy sessions, discover new
          technologies and develop a better understanding
          of artificial intelligence.
        </p>

        <div className="mt-16 border border-white/10
          bg-white/3 backdrop-blur-xl p-8">
          <p className="text-[#91e8f2] text-xs tracking-widest">
            SESSION INFORMATION
          </p>

          <h2 className="text-2xl font-semibold mt-4">
            AI Literacy Sessions
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            Details about upcoming sessions, topics,
            duration, audience and availability will
            appear here.
          </p>

          <p className="text-gray-500 text-sm mt-6">
            Booking information will be announced soon.
          </p>

          <button
            disabled
            className="mt-8 bg-gray-700 text-gray-300
              px-7 py-4 text-xs tracking-widest cursor-not-allowed"
          >
            BOOKING LINK COMING SOON
          </button>
        </div>
      </div>
    </main>
  );
}
