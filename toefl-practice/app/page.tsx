import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            TOEFL iBT Practice Test
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Practice for the Test of English as a Foreign Language with realistic exam sections
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Choose Your Practice Mode
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Link
              href="/reading"
              className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">📖 Reading</h3>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                  54-72 min
                </span>
              </div>
              <p className="text-blue-100">
                Read academic passages and answer comprehension questions
              </p>
              <div className="mt-4 text-sm text-blue-100">
                • 2 passages • 10 questions each • Score: 0-30
              </div>
            </Link>

            <Link
              href="/listening"
              className="group bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">🎧 Listening</h3>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                  41-57 min
                </span>
              </div>
              <p className="text-green-100">
                Listen to conversations and lectures, then answer questions
              </p>
              <div className="mt-4 text-sm text-green-100">
                • 2 audio clips • 6 questions each • Score: 0-30
              </div>
            </Link>

            <Link
              href="/speaking"
              className="group bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white p-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">🎤 Speaking</h3>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                  17 min
                </span>
              </div>
              <p className="text-purple-100">
                Respond to questions by speaking into your microphone
              </p>
              <div className="mt-4 text-sm text-purple-100">
                • 4 tasks • Timed responses • Score: 0-30
              </div>
            </Link>

            <Link
              href="/writing"
              className="group bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white p-6 rounded-xl transition-all transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">✍️ Writing</h3>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                  50 min
                </span>
              </div>
              <p className="text-orange-100">
                Write essays in response to reading and listening tasks
              </p>
              <div className="mt-4 text-sm text-orange-100">
                • 2 tasks • Integrated & Independent • Score: 0-30
              </div>
            </Link>
          </div>

          <div className="border-t pt-6">
            <Link
              href="/full-test"
              className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-center py-4 rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-lg"
            >
              🎯 Take Full Practice Test (All Sections)
            </Link>
            <p className="text-center text-gray-600 mt-3 text-sm">
              Complete all four sections for a total score out of 120
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About the TOEFL iBT Test
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              The TOEFL iBT (Internet-Based Test) measures your ability to use and understand
              English at the university level. It evaluates how well you combine your reading,
              listening, speaking, and writing skills to perform academic tasks.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">Test Format</h3>
                <ul className="text-sm space-y-1">
                  <li>• Duration: About 3 hours</li>
                  <li>• Sections: 4 (Reading, Listening, Speaking, Writing)</li>
                  <li>• Score Range: 0-120</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-green-900 mb-2">Scoring</h3>
                <ul className="text-sm space-y-1">
                  <li>• Each section: 0-30 points</li>
                  <li>• Total: Sum of all sections</li>
                  <li>• Results available in 4-8 days</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
