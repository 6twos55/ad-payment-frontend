"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiCopy,
  FiCheck,
  FiMail,
  FiPhone,
  FiLayout,
  FiDollarSign,
  FiCalendar,
  FiHash,
  FiHome,
  FiShare2,
} from "react-icons/fi";

type Payment = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  category: string;
  format: string;
  size?: string;
  platform?: string;
  description?: string;

  amount: number;

  paystackReference: string;

  status: "pending" | "success" | "expired";

  createdByEmail: string;

  gatewayResponse?: string;
  channel?: string;
  currency?: string;

  paidAt?: string;
  expiresAt?: string;

  createdAt: string;
  updatedAt: string;
};

async function verifyPayment(reference: string): Promise<Payment> {
  const backendUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "https://ad-payment-backend.onrender.com";

  const response = await fetch(
    `${backendUrl}/api/payments/verify/${reference}`,
  );

  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

    if (contentType?.includes("application/json")) {
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch {
        // JSON parse failed, use HTTP error
      }
    }

    throw new Error(errorMessage);
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Payment verification failed");
  }

  return result.data;
}

export function VerifyPaymentContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  const [copied, setCopied] = useState(false);

  const {
    data: payment,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["payment", reference],

    queryFn: () => verifyPayment(reference as string),

    enabled: !!reference,

    refetchInterval: (query) => {
      const status = query.state.data?.status;

      return status === "pending" ? 3000 : false;
    },

    refetchOnWindowFocus: true,
  });

  const handleCopyReference = async () => {
    if (!payment?.paystackReference) return;
    try {
      await navigator.clipboard.writeText(payment.paystackReference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy reference", err);
    }
  };

  if (!reference) {
    return (
      <div className="relative min-h-screen grid-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

        <div className="relative max-w-2xl mx-auto z-10 flex items-center justify-center min-h-[500px]">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-amber-500/10 border border-amber-500/20">
                <FiAlertCircle className="h-8 w-8 text-amber-400" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 glow-text">
              Invalid Request
            </h1>
            <p className="text-slate-400 mb-8">
              No payment reference provided. Please check your payment link and
              try again.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:opacity-90 transition-all"
            >
              <FiHome className="h-4 w-4" />
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="relative min-h-screen grid-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

        <div className="relative max-w-2xl mx-auto z-10 flex items-center justify-center min-h-[500px]">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-violet-500/10 border border-violet-500/20">
                <div className="h-8 w-8 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 glow-text">
              Verifying Payment
            </h1>
            <p className="text-slate-400">
              Please wait while we verify your payment details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="relative min-h-screen grid-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

        <div className="relative max-w-2xl mx-auto z-10 flex items-center justify-center min-h-[500px]">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20">
                <FiAlertCircle className="h-8 w-8 text-red-400" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 glow-text">
              Verification Failed
            </h1>
            <p className="text-red-400 mb-8">{(error as Error).message}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:opacity-90 transition-all"
            >
              <FiHome className="h-4 w-4" />
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!payment) return null;

  const statusConfig = {
    success: {
      icon: FiCheckCircle,
      color: "emerald",
      bgColor: "emerald-500/10",
      borderColor: "emerald-500/20",
      textColor: "emerald-400",
      label: "Payment Successful",
      description: "Your payment has been received and confirmed.",
      glowColor: "emerald-600/10",
    },
    pending: {
      icon: FiClock,
      color: "amber",
      bgColor: "amber-500/10",
      borderColor: "amber-500/20",
      textColor: "amber-400",
      label: "Payment Pending",
      description:
        "We're waiting for payment confirmation. This may take a few moments.",
      glowColor: "amber-600/10",
    },
    expired: {
      icon: FiAlertCircle,
      color: "red",
      bgColor: "red-500/10",
      borderColor: "red-500/20",
      textColor: "red-400",
      label: "Payment Link Expired",
      description: "This payment link has expired. Please request a new one.",
      glowColor: "red-600/10",
    },
  };

  const config = statusConfig[payment.status];
  const StatusIcon = config.icon;

  return (
    <main className="relative min-h-screen grid-bg py-16 px-4 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0"
        style={{
          background: {
            success: "radial-gradient(circle, rgba(16, 185, 129, 0.1))",
            pending: "radial-gradient(circle, rgba(217, 119, 6, 0.1))",
            expired: "radial-gradient(circle, rgba(239, 68, 68, 0.1))",
          }[payment.status],
        }}
      ></div>

      <div className="relative max-w-2xl mx-auto z-10">
        {/* Header Section */}
        <div className="mb-10 text-center" data-aos="fade-down">
          <div className="flex justify-center mb-6">
            <div
              className="p-4 rounded-full border"
              style={{
                backgroundColor: {
                  success: "rgba(16, 185, 129, 0.1)",
                  pending: "rgba(217, 119, 6, 0.1)",
                  expired: "rgba(239, 68, 68, 0.1)",
                }[payment.status],
                borderColor: {
                  success: "rgba(16, 185, 129, 0.2)",
                  pending: "rgba(217, 119, 6, 0.2)",
                  expired: "rgba(239, 68, 68, 0.2)",
                }[payment.status],
              }}
            >
              <StatusIcon
                className="h-8 w-4"
                style={{
                  color: {
                    success: "rgb(52, 211, 153)",
                    pending: "rgb(251, 191, 36)",
                    expired: "rgb(248, 113, 113)",
                  }[payment.status],
                }}
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white glow-text mb-2">
            {config.label}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            {config.description}
          </p>
        </div>

        {/* Main Card */}
        <div
          className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
          data-aos="fade-up"
        >
          <div
            className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r"
            style={{
              background: {
                success:
                  "linear-gradient(to right, rgb(16, 185, 129), rgb(5, 150, 105))",
                pending:
                  "linear-gradient(to right, rgb(217, 119, 6), rgb(180, 83, 9))",
                expired:
                  "linear-gradient(to right, rgb(239, 68, 68), rgb(220, 38, 38))",
              }[payment.status],
            }}
          ></div>

          {/* Payment Status Badge */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Payment Details</h2>
              <p className="text-xs text-slate-500 mt-1">
                Transaction Information
              </p>
            </div>
            <div
              className="px-4 py-2 rounded-lg border text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: {
                  success: "rgba(16, 185, 129, 0.1)",
                  pending: "rgba(217, 119, 6, 0.1)",
                  expired: "rgba(239, 68, 68, 0.1)",
                }[payment.status],
                borderColor: {
                  success: "rgba(16, 185, 129, 0.2)",
                  pending: "rgba(217, 119, 6, 0.2)",
                  expired: "rgba(239, 68, 68, 0.2)",
                }[payment.status],
                color: {
                  success: "rgb(52, 211, 153)",
                  pending: "rgb(251, 191, 36)",
                  expired: "rgb(248, 113, 113)",
                }[payment.status],
              }}
            >
              {payment.status}
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-6">
            {/* Customer Information Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                Customer Information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiCheckCircle className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Customer Name
                    </p>
                  </div>
                  <p className="text-white font-medium">
                    {payment.customerName}
                  </p>
                </div>
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiMail className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Email
                    </p>
                  </div>
                  <p className="text-white font-medium truncate">
                    {payment.customerEmail}
                  </p>
                </div>
                {payment.customerPhone && (
                  <div className="sm:col-span-2 bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                    <div className="flex items-center gap-3 mb-2">
                      <FiPhone className="h-4 w-4 text-slate-500" />
                      <p className="text-xs text-slate-500 font-semibold">
                        Phone
                      </p>
                    </div>
                    <p className="text-white font-medium">
                      {payment.customerPhone}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Campaign Information Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                Campaign Details
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiLayout className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Category
                    </p>
                  </div>
                  <p className="text-white font-medium">{payment.category}</p>
                </div>
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiLayout className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Format
                    </p>
                  </div>
                  <p className="text-white font-medium">{payment.format}</p>
                </div>
                {payment.size && (
                  <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                    <div className="flex items-center gap-3 mb-2">
                      <FiLayout className="h-4 w-4 text-slate-500" />
                      <p className="text-xs text-slate-500 font-semibold">
                        Dimensions
                      </p>
                    </div>
                    <p className="text-white font-medium font-mono">
                      {payment.size}
                    </p>
                  </div>
                )}
                {payment.platform && (
                  <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                    <div className="flex items-center gap-3 mb-2">
                      <FiShare2 className="h-4 w-4 text-slate-500" />
                      <p className="text-xs text-slate-500 font-semibold">
                        Platform
                      </p>
                    </div>
                    <p className="text-white font-medium">{payment.platform}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Information Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                Payment Information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiDollarSign className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Amount
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-white">
                    ₦{payment.amount.toLocaleString()}
                  </p>
                </div>
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiHash className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Reference
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-white font-mono text-sm truncate">
                      {payment.paystackReference}
                    </p>
                    <button
                      onClick={handleCopyReference}
                      className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20 hover:border-violet-500/40 transition-all"
                      title="Copy reference"
                    >
                      {copied ? (
                        <FiCheck className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <FiCopy className="h-4 w-4 text-slate-400 hover:text-violet-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                Timeline
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                  <div className="flex items-center gap-3 mb-2">
                    <FiCalendar className="h-4 w-4 text-slate-500" />
                    <p className="text-xs text-slate-500 font-semibold">
                      Created
                    </p>
                  </div>
                  <p className="text-white font-medium text-sm">
                    {new Date(payment.createdAt).toLocaleString()}
                  </p>
                </div>
                {payment.paidAt && (
                  <div className="bg-slate-950/40 rounded-2xl p-4 border border-slate-800/50">
                    <div className="flex items-center gap-3 mb-2">
                      <FiCheckCircle className="h-4 w-4 text-emerald-500" />
                      <p className="text-xs text-slate-500 font-semibold">
                        Paid At
                      </p>
                    </div>
                    <p className="text-white font-medium text-sm">
                      {new Date(payment.paidAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:opacity-90 transition-all"
              >
                <FiHome className="h-4 w-4" />
                Create Another Request
              </Link>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/40 px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-600 hover:bg-slate-900/60 transition-all"
              >
                Refresh Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
