export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          SLA Compliance Reports<br />
          <span className="text-[#58a6ff]">Your Clients Will Trust</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Automatically monitor your API endpoints, track uptime and response times, and generate professional SLA compliance reports for enterprise clients — in minutes, not hours.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Monitoring — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
          {[
            { title: "Automated Checks", desc: "Scheduled endpoint monitoring every minute with instant alerting on failures." },
            { title: "SLA Dashboards", desc: "Real-time uptime percentages, P95 response times, and incident timelines." },
            { title: "PDF Reports", desc: "Branded, client-ready SLA compliance reports generated with one click." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to impress enterprise clients</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 50 monitored endpoints",
              "1-minute check intervals",
              "Unlimited SLA PDF reports",
              "Email & Slack alerting",
              "99.9% uptime SLA on the tool itself",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "What APIs can I monitor?",
              a: "Any HTTP/HTTPS endpoint — REST APIs, GraphQL, webhooks, or plain health-check URLs. Just paste the URL and we handle the rest."
            },
            {
              q: "How are SLA reports generated?",
              a: "We aggregate uptime percentage, average and P95 response times, and incident logs over any date range you choose, then render a branded PDF you can send directly to clients."
            },
            {
              q: "Can I white-label the reports?",
              a: "Yes. Upload your logo and set your brand colors in the settings panel. Reports will display your company identity, not ours."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} API Uptime SLA Reporter. All rights reserved.
      </footer>
    </main>
  )
}
