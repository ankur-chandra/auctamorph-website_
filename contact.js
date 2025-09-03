import { useState } from 'react';
import Head from 'next/head';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault();
    setStatus('Sending...');
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, company, message })
    });
    const data = await res.json();
    if (data.ok) setStatus('Thanks! We will get back within 1 business day.');
    else setStatus(`Error: ${data.error || 'Something went wrong'}`);
  }

  return (
    <>
      <Head><title>Contact | AuctaMorph</title></Head>
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-primary mb-4">Contact</h1>
        <p className="text-gray-300 mb-6">Tell us about your goals—we’ll send a quick plan with effort, timeline, and ROI.</p>
        <form onSubmit={submit} className="rounded-2xl border border-white/10 p-6 bg-white/5 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Your Email *</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-gray-900 border border-white/10 rounded-xl px-3 py-2" placeholder="you@company.com" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Company</label>
            <input value={company} onChange={e=>setCompany(e.target.value)} className="w-full bg-gray-900 border border-white/10 rounded-xl px-3 py-2" placeholder="Acme Inc." />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">How can we help? *</label>
            <textarea rows="6" value={message} onChange={e=>setMessage(e.target.value)} className="w-full bg-gray-900 border border-white/10 rounded-xl px-3 py-2" placeholder="Briefly describe your use case" />
          </div>
          <button className="px-5 py-2 rounded-xl bg-primary text-black font-semibold hover:opacity-90">Send</button>
          <div className="text-sm text-gray-400">{status}</div>
        </form>
      </section>
    </>
  );
}
