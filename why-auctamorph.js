import Head from 'next/head';

export default function WhyAuctaMorph() {
  const tiles = [
    { id:'faster-time-to-value', h:'Faster Time-to-Value', p:'Baseline first, pilot quickly, and scale with confidence.' },
    { id:'lower-tco', h:'Lower TCO', p:'Right-fit platforms, reusable components, and COE guardrails.' },
    { id:'operations-grade', h:'Operations-Grade', p:'Runbooks, SLOs, and observability from day one.' },
    { id:'global-delivery', h:'Global Delivery', p:'ANZ, Middle East, Europe, and US time zone coverage.' },
  ];
  return (
    <>
      <Head><title>Why AuctaMorph</title></Head>
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-primary mb-6">Why AuctaMorph</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiles.map(t => (
            <a key={t.id} href={`#${t.id}`} className="rounded-2xl border border-white/10 p-6 bg-white/5 hover:bg-white/10">
              <h2 className="text-xl font-semibold mb-2">{t.h}</h2>
              <p className="text-gray-300">{t.p}</p>
            </a>
          ))}
        </div>

        {tiles.map(t => (
          <section key={t.id} id={t.id} className="mt-12 rounded-2xl border border-white/10 p-6 bg-white/5">
            <h2 className="text-2xl font-semibold mb-2">{t.h}</h2>
            <p className="text-gray-300 mb-3">{t.p}</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Playbooks and templates reduce time and risk</li>
              <li>KPIs we track: throughput, STP%, case age, cost-to-serve</li>
              <li>Governance: reviews, change control, approvals</li>
              <li>Delivery hubs and onshore/offshore mix per region</li>
            </ul>
          </section>
        ))}
      </section>
    </>
  );
}
