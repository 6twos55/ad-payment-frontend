"use client";

import { ChangeEvent, FormEvent, useState, useEffect } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLayout,
  FiPenTool,
  FiShare2,
  FiVideo,
  FiCopy,
  FiCheck,
  FiExternalLink,
  FiX,
  FiCheckCircle,
  FiShield,
  FiInfo,
  FiZap,
} from "react-icons/fi";

type AdRequestForm = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  category: string;
  format: string;
  size: string;
  description: string;
  amount: string;
  createdByEmail: string;
};

export default function AdRequestPage() {
  const [form, setForm] = useState<AdRequestForm>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    category: "Standard Ads",
    format: "",
    size: "",
    description: "",
    amount: "",
    createdByEmail: "",
  });

  const [loading, setLoading] = useState(false);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Custom aspect ratio calculation for the live visualizer
  const [aspectRatioClass, setAspectRatioClass] = useState("aspect-video");

  useEffect(() => {
    if (!form.size) {
      setAspectRatioClass("aspect-video");
      return;
    }

    // Attempt to parse standard dimensions like "1080x1080" or "728 x 90"
    const dimensions = form.size.toLowerCase().match(/(\d+)\s*[\*x]\s*(\d+)/);
    if (dimensions && dimensions.length === 3) {
      const width = parseInt(dimensions[1]);
      const height = parseInt(dimensions[2]);
      const ratio = width / height;

      if (Math.abs(ratio - 1) < 0.15) {
        setAspectRatioClass("aspect-square max-w-[200px]"); // 1:1
      } else if (ratio > 2.5) {
        setAspectRatioClass("h-16 w-full"); // Leaderboard banner style
      } else if (ratio < 0.6) {
        setAspectRatioClass("aspect-[9/16] max-w-[150px]"); // Story/reels style
      } else {
        setAspectRatioClass("aspect-video w-full");
      }
    } else {
      setAspectRatioClass("aspect-video w-full");
    }
  }, [form.size]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectCategory = (categoryName: string) => {
    setForm((prev) => ({
      ...prev,
      category: categoryName,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        "https://ad-payment-backend.onrender.com";
      const res = await fetch(`${backendUrl}/api/payments/create-link`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      // Try to parse the body regardless of status so we can surface
      // any descriptive error message the server may have included.
      let data: { paymentLink?: string; message?: string; error?: string } = {};
      try {
        data = await res.json();
      } catch {
        // Body was not valid JSON — ignore
      }

      if (!res.ok) {
        const serverMsg =
          data.message || data.error || `HTTP ${res.status} ${res.statusText}`;
        throw new Error(serverMsg);
      }

      if (data.paymentLink) {
        setGeneratedLink(data.paymentLink);
      } else {
        throw new Error("No paymentLink returned in API response.");
      }
    } catch (error) {
      console.error(error);
      const errMsg = error instanceof Error ? error.message : String(error);
      setErrorMessage(
        `Request failed: ${errMsg}`,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const categories = [
    {
      id: "Standard Ads",
      label: "Standard Ads",
      icon: FiLayout,
      desc: "Banner, Sidebar, Display",
    },
    {
      id: "Branded Content",
      label: "Branded Content",
      icon: FiPenTool,
      desc: "Sponsored Posts, Reviews",
    },
    {
      id: "Social Media",
      label: "Social Media",
      icon: FiShare2,
      desc: "Instagram, Twitter Feed",
    },
    {
      id: "Video Advert",
      label: "Video Advert",
      icon: FiVideo,
      desc: "Pre-rolls, Stories, Reels",
    },
  ];

  // Formatting helper
  const formatCurrency = (val: string) => {
    if (!val) return "0.00";
    const num = parseFloat(val);
    return isNaN(num)
      ? "0.00"
      : num.toLocaleString("en-NG", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
  };

  // Tax/Fee estimate calculations
  const platformFee = form.amount ? parseFloat(form.amount) * 0.015 : 0; // 1.5% fee
  const vat = form.amount ? parseFloat(form.amount) * 0.075 : 0; // 7.5% VAT

  return (
    <div className="relative min-h-[calc(100vh-170px)] grid-bg py-10 px-4 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className="mb-10 text-center md:text-left" data-aos="fade-down">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400 mb-3">
            <FiZap className="h-3 w-3 animate-bounce" />
            <span>Ad Request System</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white glow-text">
            Ad Campaign Link Generator
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl">
            Input the agreed-upon campaign details, calculate processing
            estimates, and generate checkout links for client billing.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Config Form */}
          <div className="lg:col-span-7" data-aos="fade-right">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-violet-600 to-indigo-500"></div>

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  Campaign Configurator
                </h2>
              </div>

              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400 flex items-start gap-2">
                  <FiInfo className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Created By Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                    1. Created By
                  </h3>
                  <Input
                    label="Your Email Address"
                    name="createdByEmail"
                    type="email"
                    placeholder="staff@company.com"
                    value={form.createdByEmail}
                    onChange={handleChange}
                    icon={FiMail}
                  />
                </div>

                {/* Customer Information Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                    2. Client Metadata
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Client Name"
                      name="customerName"
                      placeholder="e.g. John Doe"
                      value={form.customerName}
                      onChange={handleChange}
                      icon={FiUser}
                    />

                    <Input
                      label="Client Email Address"
                      name="customerEmail"
                      type="email"
                      placeholder="john@company.com"
                      value={form.customerEmail}
                      onChange={handleChange}
                      icon={FiMail}
                    />

                    <div className="sm:col-span-2">
                      <Input
                        label="Client Phone Number"
                        name="customerPhone"
                        placeholder="e.g. +234 803 123 4567"
                        value={form.customerPhone}
                        onChange={handleChange}
                        icon={FiPhone}
                      />
                    </div>
                  </div>
                </div>

                {/* Campaign Categories Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                    3. Choose Placement Category
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = form.category === cat.id;
                      return (
                        <button
                          type="button"
                          key={cat.id}
                          onClick={() => handleSelectCategory(cat.id)}
                          className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 group cursor-pointer ${
                            isSelected
                              ? "bg-violet-600/10 border-violet-500 shadow-md shadow-violet-500/5 text-white"
                              : "bg-slate-950/40 border-slate-800/80 hover:border-slate-700 text-slate-300"
                          }`}
                        >
                          <div
                            className={`p-2.5 rounded-xl transition-all ${
                              isSelected
                                ? "bg-violet-600 text-white"
                                : "bg-slate-900 text-slate-400 group-hover:text-white"
                            }`}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{cat.label}</p>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {cat.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ad Specs Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                    4. Technical Specifications & Pricing
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Ad Format"
                      name="format"
                      placeholder="e.g. Header Leaderboard, Hero banner"
                      value={form.format}
                      onChange={handleChange}
                    />

                    <Input
                      label="Ad Dimensions / Size"
                      name="size"
                      placeholder="e.g. 728 x 90, 1080 x 1080"
                      value={form.size}
                      onChange={handleChange}
                    />

                    <div className="sm:col-span-2">
                      <PriceInput
                        label="Agreed Placement Cost"
                        name="amount"
                        placeholder="0.00"
                        value={form.amount}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Placement Specifications / Details
                    </label>
                    <textarea
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Provide target audience, scheduling info, page URLs, or creative assets checklist..."
                      className="w-full rounded-xl border bg-slate-900/40 border-slate-800/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2 glow-btn"
                >
                  {loading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Generating Payment Gateway Link...</span>
                    </>
                  ) : (
                    <span>Generate Request Link</span>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Live Receipt Preview */}
          <div className="lg:col-span-5" data-aos="fade-left">
            <div className="sticky top-28 space-y-6">
              {/* Receipt Preview */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative border-dashed border-2 border-slate-800 bg-slate-950/40">
                {/* Decorative receipt cuts */}
                <div className="absolute -top-1.5 left-6 right-6 flex justify-between overflow-hidden h-3 pointer-events-none">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 bg-slate-950 rounded-full -mt-1.5 shrink-0"
                    ></div>
                  ))}
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-5">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Checkout Receipt
                      </p>
                      <h3 className="text-lg font-bold text-white">
                        Live Invoice Preview
                      </h3>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-800">
                      STATUS: PENDING
                    </div>
                  </div>

                  {/* Visualizer Canvas Container */}
                  <div className="mb-6 rounded-2xl bg-slate-950/90 border border-slate-900 p-4 flex flex-col items-center justify-center min-h-[140px] text-center">
                    <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mb-3">
                      Placement Preview Canvas
                    </p>

                    <div
                      className={`flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-950 border border-violet-500/20 rounded-lg text-xs font-medium text-slate-400 p-3 shadow-inner ${aspectRatioClass} transition-all duration-300 max-w-full overflow-hidden`}
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-violet-400 font-semibold">
                          {form.category || "Select Category"}
                        </span>
                        {form.format && (
                          <span className="text-[10px] text-slate-500">
                            {form.format}
                          </span>
                        )}
                        {form.size && (
                          <span className="text-[10px] font-mono bg-slate-900 px-1.5 py-0.5 rounded text-slate-400">
                            {form.size}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Invoice details */}
                  <div className="space-y-4.5 text-sm">
                    <div className="flex justify-between border-b border-slate-900/60 pb-2">
                      <span className="text-slate-500">Client / Customer</span>
                      <span className="text-slate-300 font-medium text-right truncate max-w-[200px]">
                        {form.customerName || (
                          <span className="text-slate-600 italic">
                            John Doe
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between border-b border-slate-900/60 pb-2">
                      <span className="text-slate-500">Contact Email</span>
                      <span className="text-slate-300 font-medium text-right truncate max-w-[200px]">
                        {form.customerEmail || (
                          <span className="text-slate-600 italic">
                            john@company.com
                          </span>
                        )}
                      </span>
                    </div>

                    {form.customerPhone && (
                      <div className="flex justify-between border-b border-slate-900/60 pb-2">
                        <span className="text-slate-500">Phone Contact</span>
                        <span className="text-slate-300 font-medium">
                          {form.customerPhone}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between border-b border-slate-900/60 pb-2">
                      <span className="text-slate-500">Placement Category</span>
                      <span className="text-slate-300 font-medium">
                        {form.category}
                      </span>
                    </div>

                    {form.description && (
                      <div className="border-b border-slate-900/60 pb-2.5">
                        <span className="text-slate-500 block mb-1">
                          Details & Scope
                        </span>
                        <p className="text-xs text-slate-400 bg-slate-900/50 p-2.5 rounded-lg border border-slate-900/80 leading-relaxed max-h-24 overflow-y-auto scrollable">
                          {form.description}
                        </p>
                      </div>
                    )}

                    {/* Pricing Breakdown */}
                    <div className="space-y-2.5 bg-slate-950/70 p-4 rounded-2xl border border-slate-900">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Ad Setup Base Price</span>
                        <span className="font-mono text-slate-300">
                          ₦{formatCurrency(form.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Gateway processing (1.5%)</span>
                        <span className="font-mono text-slate-300">
                          ₦{formatCurrency(platformFee.toString())}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Federal VAT (7.5%)</span>
                        <span className="font-mono text-slate-300">
                          ₦{formatCurrency(vat.toString())}
                        </span>
                      </div>
                      <div className="border-t border-slate-800 pt-2.5 mt-1 flex justify-between items-baseline">
                        <span className="text-slate-300 font-bold">
                          Total Client Due
                        </span>
                        <span className="text-xl font-extrabold text-violet-400 glow-text font-mono">
                          ₦
                          {formatCurrency(
                            form.amount
                              ? (
                                  parseFloat(form.amount) +
                                  platformFee +
                                  vat
                                ).toString()
                              : "",
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 uppercase tracking-widest">
                    <FiShield className="h-3.5 w-3.5 text-violet-500/50" />
                    <span>Secure Gateway Link Generator</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {generatedLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div
            className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-slate-800 bg-slate-950/90"
            data-aos="zoom-in"
            data-aos-duration="300"
          >
            <button
              onClick={() => setGeneratedLink(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-900 transition-colors"
            >
              <FiX className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4 animate-bounce">
                <FiCheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Payment Request Created
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                The payment gateway link has been generated successfully.
              </p>
            </div>

            <div className="space-y-4">
              {/* Receipt Summary Inside Modal */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4.5 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Client:</span>
                  <span className="text-white font-medium">
                    {form.customerName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Campaign:</span>
                  <span className="text-white font-medium">
                    {form.category}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Billing Amount:</span>
                  <span className="text-violet-400 font-bold font-mono">
                    ₦
                    {formatCurrency(
                      form.amount
                        ? (
                            parseFloat(form.amount) +
                            platformFee +
                            vat
                          ).toString()
                        : "",
                    )}
                  </span>
                </div>
              </div>

              {/* Copy Box */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Payment Gateway Link
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={generatedLink}
                    className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-slate-700"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="rounded-xl px-4 bg-violet-600 hover:bg-violet-500 transition-colors text-white flex items-center justify-center shrink-0 cursor-pointer shadow-md shadow-violet-600/20 active:scale-95"
                  >
                    {copySuccess ? (
                      <FiCheck className="h-4.5 w-4.5 text-emerald-300" />
                    ) : (
                      <FiCopy className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  onClick={() => setGeneratedLink(null)}
                  className="rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 py-3 text-sm font-semibold text-slate-300 transition-all hover:text-white cursor-pointer"
                >
                  Create New
                </button>

                <a
                  href={generatedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/25 hover:opacity-95 text-center flex items-center justify-center gap-1.5 cursor-pointer glow-btn"
                >
                  <span>Go to Checkout</span>
                  <FiExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type InputProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  icon?: React.ComponentType<{ className?: string }>;
};

function Input({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
}: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className={`w-full rounded-xl border bg-slate-950/40 border-slate-800/80 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 ${
            Icon ? "pl-10 pr-4" : "px-4"
          }`}
        />
      </div>
    </div>
  );
}

function PriceInput({
  label,
  name,
  value,
  onChange,
  placeholder,
}: Omit<InputProps, "type" | "icon">) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-bold text-sm">
          ₦
        </div>
        <input
          type="number"
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border bg-slate-950/40 border-slate-800/80 py-3 pl-8 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
        />
      </div>
    </div>
  );
}
