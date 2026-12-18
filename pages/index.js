import { useState, useEffect } from 'react'

export default function Cryptoaulies() {
  const [tools, setTools] = useState([
    { key: 'dashboard', title: 'Dashboard', description: 'Overview of your bots and portfolio' },
    { key: 'bot_builder', title: 'Bot Builder', description: 'Visual bot builder with Deriv tools' },
    { key: 'free_bots', title: 'Free Bots', description: 'Download free trading bots' },
    { key: 'premium_bots', title: 'Premium Bots', description: 'AI-powered premium bots' },
    { key: 'quick_bot', title: 'Quick Bot', description: 'Configure trade parameters quickly' },
    { key: 'signal_ai', title: 'Signal AI', description: 'Market scanner with confidence signals' },
    { key: 'bulk_trader', title: 'Bulk Trader', description: 'Bulk trade Even/Odd contracts' },
    { key: 'trader', title: 'Trader', description: 'Integrated Deriv trading platform' },
    { key: 'copy_trading', title: 'Copy Trading', description: 'Follow trade schemes and strategies' },
    { key: 'charts', title: 'Charts', description: 'Live charts and market analysis' },
    { key: 'analysis_tools', title: 'Analysis Tools', description: 'Technical analysis and Deriv academy' },
    { key: 'auto_trader', title: 'Auto Trader', description: 'High-frequency speed trading' },
    { key: 'signals', title: 'Signals', description: 'Live digit frequency and matches' },
    { key: 'risk_calculator', title: 'Risk Calculator', description: 'Stake sizing and session planning' },
  ])

  return (
    <main className="min-h-screen bg-primary text-fg font-sans antialiased">
      {/* Header */}
      <header className="border-b border-[var(--border-disabled)] bg-[var(--surface)] text-[var(--fg)]">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tighter">
            <span className="relative inline-block pl-1">
              <span className="bg-[var(--accent)] text-[var(--primary)] text-xs font-medium px-2 py-0.5 rounded">CRYPTOAULIES</span>
              HUB
            </span>
          </h1>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tools" className="text-sm hover:text-[var(--accent)] transition-colors">Tools</a>
            <a href="#about" className="text-sm hover:text-[var(--accent)] transition-colors">About</a>
          </nav>
          <div className="hidden md:block flex items-center gap-4">
            <a href="https://www.cryptoaulies.com" className="text-sm hover:underline">cryptoaulies.com</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-12 pb-8 md:pb-12">
        <div className="max-w-[1440px] mx-auto px-4 text-center">
          <p className="text-[var(--fg-muted)] text-base md:text-lg mb-6">
            Trade on Deriv with free bots, charts, and automated strategies at cryptoaulies.com
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Automated Deriv Trading Tools
          </h2>
          <p className="text-[var(--fg-muted)] text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Build automated bots, scan markets with AI confidence signals, and execute
            strategies with our complete suite of Deriv trading tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/tools/dashboard" className="inline-block bg-[var(--primary)] text-[var(--primary)] text-sm font-medium px-6 py-3 rounded hover:bg-[var(--primary-hover)] transition-colors">
              Get Started
            </a>
            <a href="#features" className="inline-block bg-transparent border border-[var(--accent)] text-[var(--accent)] text-sm font-medium px-6 py-3 rounded hover:bg-[var(--accent)] hover:text-[var(--primary)] transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="py-12 bg-[var(--surface-light)]">
        <div className="max-w-[1440px] mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Trading Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map(tool => (
              <div
                key={tool.key}
                className="group rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                style={{ border: '1px solid var(--border-normal)' }}
              >
                <div className="p-6 flex flex-col min-h-[200px]">
                  <h3 className="text-lg font-medium mb-2">{tool.title}</h3>
                  <p className="text-[var(--fg-muted)] text-sm flex-1">{tool.description}</p>
                  <svg className="mt-3 w-5 h-5 text-[var(--accent)] group-hover:text-[var(--primary)] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-12 bg-[var(--primary)] text-[var(--surface-light)]">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">CRYPTOAULIES</h4>
              <p className="text-[var(--fg-muted)] text-sm">Automated Deriv trading tools and bots</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Tools</h4>
              <ul className="space-y-2 text-sm">
                {tools.slice(0, 6).map(t => (
                  <li key={t.key}>
                    <a href={`/tools/${t.key}`} className="hover:text-[var(--accent)] transition-colors">{t.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#tools" className="hover:text-[var(--accent)] transition-colors">Dashboard</a></li>
                <li><a href="#features" className="hover:text-[var(--accent)] transition-colors">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#!" className="hover:text-[var(--accent)] transition-colors">Privacy</a></li>
                <li><a href="#!" className="hover:text-[var(--accent)] transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-[var(--border-disabled)] text-sm text-[var(--fg-muted)]">
            <p>2026 | <a href="#!" className="hover:text-[var(--accent)] transition-colors">cryptoaulies.com</a></p>
          </div>
        </div>
      </footer>
    </main>
  )
}
