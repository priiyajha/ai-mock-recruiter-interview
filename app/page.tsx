'use client';

import ModuleLinks from "@/components/ModuleLinks";

export default function LandingPage() {
  return (
      <main className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 flex items-center justify-center">
        {/* Background pattern */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:6rem_4rem]" />

        <section className="w-full px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8 flex flex-col items-center space-y-10 text-center">
          {/* Hero content */}
          <header className="space-y-6">
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              AI Interview Platform
            </h1>
            <p className="max-w-[600px] text-lg text-gray-600 md:text-xl/relaxed xl:text-2xl/relaxed">
              Meet your new AI voice agent interview prep companion that goes beyond conversation - it
              can actually get you hired!
              <br />
              <span className="text-gray-400 text-sm">
              Powered by Vapi & your favourite LLM&apos;s.
            </span>
            </p>
          </header>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 pt-8 max-w-3xl mx-auto">
            {[
              { title: "Fast", description: "Real-time streamed responses" },
              {
                title: "Modern",
                description: "Next.js 15, Tailwind CSS, Firebase",
              },
              { title: "Smart", description: "Powered by Your Favourite LLM's" },
            ].map(({ title, description }) => (
                <div key={title} className="text-center">
                  <div className="text-2xl font-semibold text-gray-900">
                    {title}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{description}</div>
                </div>
            ))}
          </div>

          <ModuleLinks/>
        </section>
      </main>
  );
}
