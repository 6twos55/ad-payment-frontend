"use client";

import { useState } from "react";
import { 
  FiMail, 
  FiCode, 
  FiCopy, 
  FiCheck,
  FiBookOpen,
  FiDatabase,
  FiSend
} from "react-icons/fi";

export default function ContactPage() {
  const [copyCodeSuccess, setCopyCodeSuccess] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);

  const apiSnippet = `// Example AdPay Backend API Integration (Node.js/Express)
const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/payments/create-link', async (req, res) => {
  const { 
    customerName, 
    customerEmail, 
    customerPhone, 
    amount,
    category,
    format
  } = req.body;

  try {
    // 1. Initialize transaction with your payment provider (e.g. Paystack, Stripe)
    const transaction = await paymentGateway.initialize({
      email: customerEmail,
      amount: parseFloat(amount) * 100, // Amount in kobo/cents
      metadata: { customerName, customerPhone, category, format }
    });

    // 2. Return the checkout link
    res.status(200).json({ 
      paymentLink: transaction.checkoutUrl 
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to initialize payment" });
  }
});`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(apiSnippet);
      setCopyCodeSuccess(true);
      setTimeout(() => setCopyCodeSuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy code snippet", err);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    setTimeout(() => {
      setContactLoading(false);
      setContactSubmitted(true);
    }, 1200);
  };

  return (
    <div className="relative min-h-[calc(100vh-170px)] grid-bg py-12 px-4 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* Header */}
        <div className="mb-12 text-center md:text-left" data-aos="fade-down">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400 mb-3">
            <FiBookOpen className="h-3 w-3" />
            <span>Developer Hub</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white glow-text">
            API Documentation & Support
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl">
            Integrate the AdPay generator with your local ad-backend or reach out for deployment assistance.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: API Docs */}
          <div className="lg:col-span-7 space-y-6 animate-in fade-in slide-in-from-left duration-300">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-violet-600 to-indigo-500"></div>
              
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FiCode className="text-violet-400" />
                  Backend Integration
                </h2>
                
                <button
                  onClick={handleCopyCode}
                  className="rounded-lg p-2 border border-slate-800 hover:border-slate-700 bg-slate-900/50 hover:bg-slate-900 transition-colors text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
                  title="Copy snippet"
                >
                  {copyCodeSuccess ? (
                    <FiCheck className="h-4 w-4 text-emerald-400 animate-scale" />
                  ) : (
                    <FiCopy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 mb-4 leading-relaxed">
                The AdPay Generator sends a standard JSON POST request containing the campaign payload to the backend configured at <code className="bg-slate-900 px-1.5 py-0.5 rounded text-violet-400 font-mono text-xs">process.env.NEXT_PUBLIC_BACKEND_URL</code>. Write an endpoint matching the format below:
              </p>

              {/* Code Snippet */}
              <div className="relative rounded-2xl border border-slate-900 bg-slate-950 p-4.5 overflow-x-auto max-h-[360px] scrollable">
                <pre className="text-xs font-mono text-slate-300 leading-5">
                  <code>{apiSnippet}</code>
                </pre>
              </div>

              {/* Quick Checklist */}
              <div className="mt-6 space-y-3.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  Payload Fields Required
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 rounded-xl bg-slate-900/55 p-3 border border-slate-900">
                    <FiDatabase className="text-violet-400 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">customerName</p>
                      <p className="text-slate-500">String (Required)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-900/55 p-3 border border-slate-900">
                    <FiDatabase className="text-violet-400 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">customerEmail</p>
                      <p className="text-slate-500">String (Required)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-900/55 p-3 border border-slate-900">
                    <FiDatabase className="text-violet-400 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">amount</p>
                      <p className="text-slate-500">Number (Required)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-900/55 p-3 border border-slate-900">
                    <FiDatabase className="text-violet-400 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">category</p>
                      <p className="text-slate-500">String (Required)</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Column 2: Support Request */}
          <div className="lg:col-span-5 animate-in fade-in slide-in-from-right duration-300">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative">
              <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <FiMail className="text-violet-400" />
                Contact Developer Support
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                Need help connecting your database or launching production instances? Send us a ticket and our engineering team will get back to you shortly.
              </p>

              {contactSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 mb-1">
                    <FiCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-white text-sm">Message Sent Successfully!</h3>
                  <p className="text-xs text-slate-400">
                    We have received your support request. Expect a reply within 24 hours.
                  </p>
                  <button 
                    onClick={() => setContactSubmitted(false)}
                    className="text-xs text-violet-400 hover:text-white font-medium underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-400 uppercase tracking-widest">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Production Setup Help"
                      className="w-full rounded-xl border bg-slate-950/40 border-slate-800/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-400 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="dev@yourcompany.com"
                      className="w-full rounded-xl border bg-slate-950/40 border-slate-800/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-400 uppercase tracking-widest">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your issue or custom setup requests here..."
                      className="w-full rounded-xl border bg-slate-950/40 border-slate-800/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactLoading}
                    className="w-full rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition-all hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {contactLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FiSend className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
