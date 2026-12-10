import "../../styles/globals.css";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-gray-900/80">
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
              Transform Your Workflow
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Experience the power of AI-native collaboration with features designed
              for modern teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Generative AI Card */}
            <article className="bg-dark border border-border rounded-2xl p-8 hover:bg-brand-950 transition-colors duration-300 group">
              <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Generative AI</h3>
              <p className="text-gray-400 leading-relaxed">
                Create content, code, and designs instantly with AI assistance. From
                writing marketing copy to generating full functions, our models adapt
                to your style and context.
              </p>
            </article>

            {/* Real-time Collaboration Card */}
            <article className="bg-dark border border-border rounded-2xl p-8 hover:bg-brand-950 transition-colors duration-300 group">
              <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-time Collaboration</h3>
              <p className="text-gray-400 leading-relaxed">
                Work together instantly with live presence editing, cursor tracking,
                and conflict-free concurrent editing. No more merge conflicts.
              </p>
            </article>

            {/* Analytics Card */}
            <article className="bg-dark border border-border rounded-2xl p-8 hover:bg-brand-950 transition-colors duration-300 group">
              <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Analytics & Insights</h3>
              <p className="text-gray-400 leading-relaxed">
                Track usage, performance, and growth metrics with interactive dashboards.
                Monitor key metrics, identify trends, and make data-driven decisions.
              </p>
            </article>

            {/* Security Card */}
            <article className="bg-dark border border-border rounded-2xl p-8 hover:bg-brand-950 transition-colors duration-300 group">
              <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Enterprise Security</h3>
              <p className="text-gray-400 leading-relaxed">
                SOC 2 Type II ready with end-to-end encryption, role-based access
                control, and comprehensive audit logs. Your data is your priority.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
