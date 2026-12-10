import "../styles/globals.css";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-900 via-dark:bg-dark via-dark from-50 to-transparent flex items-center justify-center px-4">
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
          AI-Powered<br />
          Collaboration Platform
        </h1>
        <p className="text-lg md:text-xl text-brand-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          Build, iterate, and ship faster with intelligent assistance. From code generation to design systems, Nexus AI adapts to your workflow.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/dashboard" className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-lg shadow-brand-600/20">
            Start Building
          </a>
          <a href="#features" className="inline-block border-2 border-white hover:bg-brand-900/20 text-white font-medium py-3 px-8 rounded-full transition-colors">
            Watch Demo
          </a>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="bg-dark border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16Ha7 7 0 007 7v1a4 4 0 01-4 4H5a4 4 0 01-4-4v-1a7 7 0 007-7zm-3-3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-3m-3-3v12"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Generative AI</h3>
            <p className="text-sm text-muted">Create content, code, and designs with AI assistance</p>
          </div>
          <div className="bg-dark border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2 3zm-3-3h3m-3-3v3m3.96-4.08a7.962 7.962 0 01-1.48-.67Q11.99 6.06 11 6a4.982 4.982 0 00-4.991 5 4.985 4.985 0 005 4.994 4.982 4.982 0 01-1.49.67m-5.36 0a7.957 7.957 0 01-1.48.67Q6.67 13.94 6 14a4.98 4.98 0 004.99 5 4.98 4.98 0 005-4.994 4.98 4.98 0 001.49-.67m5.36 0a7.956 7.956 0 011.48.67q8.31 1.55 11 1.55t2.63 0 0-3.58z"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Collaboration</h3>
            <p className="text-sm text-muted">Work together instantly with live presence</p>
          </div>
          <div className="bg-dark border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Analytics & Insights</h3>
            <p className="text-sm text-muted">Track usage, performance, and growth metrics</p>
          </div>
          <div className="bg-dark border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-brand-950 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7l-1 3h12l1-3h-7v7m0 0v-3m3 3h-3M5 10v3h14v-3H5z"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Security & Compliance</h3>
            <p className="text-sm text-muted">Enterprise-grade security and SOC 2 readiness</p>
          </div>
        </div>
      </div>
    </main>
  );
}
