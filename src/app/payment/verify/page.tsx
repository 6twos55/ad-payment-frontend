import { Suspense } from "react";
import { VerifyPaymentContent } from "../verify-content";

function LoadingFallback() {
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
            Loading Payment Details
          </h1>
          <p className="text-slate-400">Please wait...</p>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPaymentPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <VerifyPaymentContent />
    </Suspense>
  );
}
