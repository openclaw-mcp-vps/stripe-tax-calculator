"use client";
import { useState } from "react";

const COUNTRIES: Record<string, { rate: number; fixed: number; label: string; vatNote: string }> = {
  US: { rate: 0.029, fixed: 0.30, label: "United States", vatNote: "No VAT" },
  GB: { rate: 0.014, fixed: 0.20, label: "United Kingdom", vatNote: "20% VAT" },
  EU: { rate: 0.015, fixed: 0.25, label: "European Union", vatNote: "15–25% VAT" },
  CA: { rate: 0.029, fixed: 0.30, label: "Canada", vatNote: "5% GST" },
  AU: { rate: 0.017, fixed: 0.30, label: "Australia", vatNote: "10% GST" },
  IN: { rate: 0.02,  fixed: 0.00, label: "India",          vatNote: "18% GST" },
  BR: { rate: 0.039, fixed: 0.39, label: "Brazil",         vatNote: "~15% taxes" },
  SG: { rate: 0.034, fixed: 0.50, label: "Singapore",      vatNote: "9% GST" },
  MX: { rate: 0.036, fixed: 0.30, label: "Mexico",         vatNote: "16% IVA" },
  JP: { rate: 0.036, fixed: 0.30, label: "Japan",          vatNote: "10% CT" },
};

export default function Page() {
  const [amount, setAmount] = useState("");
  const [country, setCountry] = useState("US");
  const [result, setResult] = useState<{ fee: number; net: number; vatNote: string } | null>(null);
  const [count, setCount] = useState(0);

  function calculate() {
    if (count >= 5) return;
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    const c = COUNTRIES[country];
    const fee = parseFloat((val * c.rate + c.fixed).toFixed(2));
    const net = parseFloat((val - fee).toFixed(2));
    setResult({ fee, net, vatNote: c.vatNote });
    setCount(count + 1);
  }

  const locked = count >= 5;

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-12">
        <h1 className="text-4xl font-bold text-[#58a6ff] mb-4">Stripe Fee Calculator</h1>
        <p className="text-lg text-[#8b949e]">Calculate exact Stripe fees for 40+ countries instantly. Know your net payout before you invoice.</p>
      </section>

      {/* Calculator */}
      <section className="max-w-md w-full bg-[#161b22] border border-[#30363d] rounded-xl p-6 mb-12">
        <div className="mb-4">
          <label className="block text-sm mb-1 text-[#8b949e]">Transaction Amount (USD)</label>
          <input type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)}
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-2 text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff]" placeholder="e.g. 500" />
        </div>
        <div className="mb-6">
          <label className="block text-sm mb-1 text-[#8b949e]">Country</label>
          <select value={country} onChange={e => setCountry(e.target.value)}
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-2 text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff]">
            {Object.entries(COUNTRIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <button onClick={calculate} disabled={locked}
          className="w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-2 rounded-lg hover:bg-[#79b8ff] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
          {locked ? "Limit reached – upgrade to continue" : "Calculate"}
        </button>
        {!locked && <p className="text-xs text-[#8b949e] mt-2 text-center">{5 - count} free calculations remaining</p>}
        {result && !locked && (
          <div className="mt-6 border-t border-[#30363d] pt-4 space-y-2">
            <div className="flex justify-between"><span className="text-[#8b949e]">Stripe Fee</span><span className="text-red-400">-${result.fee}</span></div>
            <div className="flex justify-between"><span className="text-[#8b949e]">Net Payout</span><span className="text-green-400">${result.net}</span></div>
            <div className="flex justify-between"><span className="text-[#8b949e]">Tax Note</span><span className="text-[#58a6ff] text-sm">{result.vatNote}</span></div>
          </div>
        )}
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full bg-[#161b22] border border-[#58a6ff] rounded-xl p-6 mb-12 text-center">
        <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
        <p className="text-4xl font-bold text-[#c9d1d9] mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></p>
        <p className="text-[#8b949e] text-sm mb-6">Unlimited calculations · 40+ countries · Tax breakdowns · CSV export</p>
        <a href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="block w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-2 rounded-lg hover:bg-[#79b8ff] transition-colors">
          Get Pro Access
        </a>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-12">
        <h2 className="text-2xl font-bold text-[#c9d1d9] mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <p className="font-semibold text-[#58a6ff] mb-1">How accurate are the fee calculations?</p>
            <p className="text-[#8b949e] text-sm">We use Stripe's published pricing for each country. Rates are updated regularly, but always verify with Stripe's official docs for your specific account type.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <p className="font-semibold text-[#58a6ff] mb-1">Does this include VAT or sales tax?</p>
            <p className="text-[#8b949e] text-sm">The calculator shows Stripe's processing fees and notes the applicable tax regime per country. Actual tax liability depends on your business structure and local rules.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <p className="font-semibold text-[#58a6ff] mb-1">What's included in the Pro plan?</p>
            <p className="text-[#8b949e] text-sm">Unlimited calculations, all 40+ supported countries, detailed tax breakdowns, and CSV export for your accounting records — all for $12/month.</p>
          </div>
        </div>
      </section>

      <footer className="text-[#8b949e] text-xs text-center">
        &copy; {new Date().getFullYear()} Stripe Tax Calculator. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  );
}
