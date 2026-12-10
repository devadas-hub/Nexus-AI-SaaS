import "../../styles/globals.css";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-900/80 backdrop-blur-lg">
      <nav className="border-b border-gray-800/50 bg-gray-900/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
              </svg>
            </div>
            <span className="text-xl font-bold">Nexus AI</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Profile</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Settings</a>
          </div>
          <button className="md:hidden bg-brand-600 py-2 px-4 rounded-full text-white font-medium">
            Menu
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-8 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* KPI Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-dark border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-400">Active Projects</h3>
                <span className="text-brand-500 font-semibold">12</span>
              </div>
              <p className="text-3xl font-bold">12</p>
            </div>
            <div className="bg-dark border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-400">Monthly Revenue</h3>
                <span className="text-brand-500 font-semibold">$47,820</span>
              </div>
              <p className="text-3xl font-bold">$47.8k</p>
            </div>
            <div className="bg-dark border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-400">Team Members</h3>
                <span className="text-brand-500 font-semibold">47</span>
              </div>
              <p className="text-3xl font-bold">47</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="bg-dark border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Sarah uploaded new design system</p>
                    <p className="text-xs text-gray-400">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">New AI model deployed</p>
                    <p className="text-xs text-gray-400">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2v-6l2-3v6l2 3v-6l2zm2-6h10m-10 0h10m-7-3h7m-7 3H5m7 3v9m-9 3v-9"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Database optimized for performance</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
