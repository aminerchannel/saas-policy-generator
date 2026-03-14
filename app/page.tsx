"use client"

import Link from "next/link"
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* HERO */}
      <section className="text-center py-24 px-6 bg-gradient-to-b from-white to-gray-100">
        <h1 className="text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Generate a Privacy Policy for your SaaS in{" "}
          <span className="text-blue-600">30 seconds</span>
        </h1>

        <p className="text-gray-600 text-lg mt-6 max-w-xl mx-auto">
          No lawyer needed. Perfect for indie developers, startups and SaaS founders.
        </p>

        <Link
          href="/generate"
          className="mt-10 bg-black text-white px-8 py-4 rounded-lg text-lg hover:bg-gray-800 transition inline-block"
        >
          Generate my policy
        </Link>
      </section>

      {/* FEATURES */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">
            ⚡ Instant Generation
          </h3>
          <p className="text-gray-600">
            Generate a complete privacy policy in seconds using our smart template system.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">
            🛡️ Legal Structure
          </h3>
          <p className="text-gray-600">
            Built using industry-standard privacy policy sections used by SaaS companies.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">
            📄 Easy Export
          </h3>
          <p className="text-gray-600">
            Copy your policy instantly or download it as a document ready to publish.
          </p>
        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">

        <h2 className="text-3xl font-bold mb-10">
          How it works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-gray-700">

          <div>
            <div className="text-3xl mb-3">1️⃣</div>
            Fill basic information about your website
          </div>

          <div>
            <div className="text-3xl mb-3">2️⃣</div>
            Generate your privacy policy instantly
          </div>

          <div>
            <div className="text-3xl mb-3">3️⃣</div>
            Copy or download the document
          </div>

        </div>

      </section>

      {/* PRICING */}
      <section className="max-w-4xl mx-auto px-6 pb-24 text-center">

        <h2 className="text-3xl font-bold mb-10">
          Simple Pricing
        </h2>

        <div className="bg-white shadow-lg rounded-xl p-8 max-w-sm mx-auto">

          <h3 className="text-xl font-semibold mb-3">
            Starter
          </h3>

          <p className="text-4xl font-bold mb-4">
            $5
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Generate privacy policy</li>
            <li>✔ Copy full document</li>
            <li>✔ Download as text</li>
          </ul>

          <div className="flex gap-4 justify-center mt-6">

            <Link href="/generate">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Generate Policy
              </button>
            </Link>

            <Link href="/dashboard">
              <button className="border px-6 py-3 rounded-lg hover:bg-gray-100">
                View Dashboard
              </button>
            </Link>

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Free preview available
          </p>

        </div>

      </section>

    </main>
  );
}