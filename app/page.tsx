import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold">🚀 Social Autopost</div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in" className="text-sm text-gray-600 hover:text-gray-900">
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1 rounded-full mb-6">
          🦊 Browser-based — no API costs
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          AI posts to social media
          <br />
          <span className="text-blue-600">so you don&apos;t have to</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Write one idea. AI adapts it for X, Instagram, Facebook, LinkedIn, and
          YouTube. Auto-posts at the best time. Zero ongoing effort.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/sign-up"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition"
          >
            Start Free →
          </Link>
          <a
            href="#how-it-works"
            className="border border-gray-300 px-8 py-3 rounded-lg font-medium text-lg hover:bg-gray-50 transition"
          >
            How It Works
          </a>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500 mb-4">Works with all major platforms</p>
          <div className="flex justify-center gap-8 text-3xl">
            <span title="X (Twitter)">🐦</span>
            <span title="Instagram">📸</span>
            <span title="Facebook">📘</span>
            <span title="LinkedIn">💼</span>
            <span title="YouTube">🎬</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="font-semibold mb-2">1. Connect Accounts</h3>
            <p className="text-sm text-gray-600">
              Log in to each platform once. Your sessions are encrypted and
              stored securely.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="font-semibold mb-2">2. Generate Content</h3>
            <p className="text-sm text-gray-600">
              Tell AI what to post about. It creates platform-optimized content
              in seconds.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="font-semibold mb-2">3. Auto-Post</h3>
            <p className="text-sm text-gray-600">
              Schedule or post immediately. AI picks the best time. Your
              audience grows on autopilot.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🤖",
                title: "AI Content Generation",
                desc: "5 AI providers including free Ollama. Generates posts, comments, and hashtags.",
              },
              {
                icon: "🦊",
                title: "Anti-Detect Browser",
                desc: "Camoufox (Firefox-based) bypasses bot detection. No API keys needed.",
              },
              {
                icon: "📱",
                title: "5 Platforms",
                desc: "X, Instagram, Facebook, LinkedIn, YouTube — all from one dashboard.",
              },
              {
                icon: "📅",
                title: "Smart Scheduling",
                desc: "AI picks optimal posting times based on your audience.",
              },
              {
                icon: "🚀",
                title: "Growth Automation",
                desc: "Auto-like, comment, and follow to grow your audience organically.",
              },
              {
                icon: "🔒",
                title: "Privacy First",
                desc: "Self-host on your own server. Use Ollama for 100% private AI.",
              },
            ].map((feature) => (
              <div key={feature.title} className="border rounded-lg p-6 bg-white">
                <div className="text-2xl mb-2">{feature.icon}</div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
        <p className="text-center text-gray-600 mb-12">
          Start free. Upgrade when you need more.
        </p>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              name: "Free",
              price: "$0",
              period: "/mo",
              features: [
                "1 account per platform",
                "30 posts/month",
                "10 AI generations",
                "Basic scheduling",
              ],
              cta: "Start Free",
              highlighted: false,
            },
            {
              name: "Starter",
              price: "$15",
              period: "/mo",
              features: [
                "3 accounts per platform",
                "300 posts/month",
                "100 AI generations",
                "Smart scheduling",
                "All cloud AI models",
              ],
              cta: "Start Trial",
              highlighted: false,
            },
            {
              name: "Pro",
              price: "$39",
              period: "/mo",
              features: [
                "10 accounts per platform",
                "Unlimited posts",
                "Unlimited AI",
                "Growth automation",
                "Analytics & insights",
                "Voice cloning",
                "Priority support",
              ],
              cta: "Start Trial",
              highlighted: true,
            },
            {
              name: "Agency",
              price: "$99",
              period: "/mo",
              features: [
                "Unlimited accounts",
                "Everything in Pro",
                "Team members (10)",
                "White-label reports",
                "API access",
                "Dedicated support",
              ],
              cta: "Contact Us",
              highlighted: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`border rounded-lg p-6 ${
                plan.highlighted
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500"
                  : "bg-white"
              }`}
            >
              <h3 className="font-semibold text-lg mb-1">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm flex items-start gap-2">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/sign-up"
                className={`block text-center py-2 rounded-lg font-medium text-sm transition ${
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to automate your social media?
          </h2>
          <p className="text-blue-100 mb-8">
            Join creators who let AI handle their posting.
          </p>
          <Link
            href="/sign-up"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium text-lg hover:bg-blue-50 transition"
          >
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between text-sm text-gray-500">
          <div>© 2026 Social Autopost. MIT License.</div>
          <div className="flex gap-4">
            <a href="https://github.com/azaharonline24/social-autopost" className="hover:text-gray-900">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
