import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const sideImage = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const ForgotPassword = () => {
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const data = await forgotPassword(email.trim());

      setSuccess(
        data?.message ||
          "If an eligible account exists, an email has been sent."
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[7fr_3fr]">

        {/* LEFT SIDE */}
        <div className="relative hidden overflow-hidden lg:block">
          <img
            src={sideImage}
            alt="Portal visual"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.76)_0%,rgba(17,24,39,0.52)_42%,rgba(17,24,39,0.22)_100%)]" />

          <div className="absolute right-0 top-0 h-full w-px bg-white/20" />

          <div className="relative z-10 flex h-full flex-col justify-between px-12 py-10 text-white xl:px-16 xl:py-12">

            {/* LOGO */}
            <div>
              <img
                src={logo}
                alt="Logo"
                className="h-16 w-68 object-contain brightness-0 invert"
              />
            </div>

            {/* CONTENT */}
            <div className="max-w-[640px] pb-6">

              <div className="animate-[fadeUp_0.6s_ease-out] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                JV Treuhand Portal
              </div>

              <h1 className="mt-5 animate-[fadeUp_0.9s_ease-out] text-[54px] font-semibold leading-[0.98] tracking-[-0.04em] xl:text-[64px]">
                Recover access to your client portal.
              </h1>

              <p className="mt-6 max-w-[560px] animate-[fadeUp_1.15s_ease-out] text-[16px] leading-7 text-white/78">
                Enter the email address associated with your account.
                We will send you a secure password reset link if the
                account is eligible.
              </p>

              {/* INFO BOXES */}
              <div className="mt-10 grid max-w-[540px] grid-cols-2 animate-[fadeUp_1.3s_ease-out] border border-white/15">

                <div className="border-r border-white/15 bg-black/10 px-5 py-5">
                  <div className="text-sm font-semibold">
                    Secure recovery
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    Reset access through a secure one-time link sent to your email.
                  </div>
                </div>

                <div className="bg-black/10 px-5 py-5">
                  <div className="text-sm font-semibold">
                    Account protection
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    Existing sessions are revoked after a successful password reset.
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex min-h-screen items-center justify-center border-l border-zinc-200 bg-white px-5 py-10 sm:px-8 lg:px-10 xl:px-14">
          <div className="w-full max-w-[420px]">

            {/* MOBILE LOGO */}
            <div className="mb-8 lg:hidden">
              <img
                src={logo}
                alt="Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            {/* HEADER */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Password recovery
              </div>

              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] text-zinc-900">
                Forgot your password?
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Enter your email address and we&apos;ll send you a
                secure link to reset your password.
              </p>
            </div>

            {/* FORM / SUCCESS */}
            {!success ? (
              <form
                onSubmit={handleSubmit}
                className="mt-9 space-y-5"
              >
                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">
                    Email
                  </label>

                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="h-12 w-full border border-zinc-300 bg-white pl-11 pr-4 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                    />
                  </div>
                </div>

                {/* ERROR */}
                {error && (
                  <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-12 w-full items-center justify-center gap-2 bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send reset link"}

                  {!loading && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            ) : (
              <div className="mt-9 space-y-5">

                {/* SUCCESS */}
                <div className="border border-zinc-200 bg-[#fafafa] px-5 py-5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    Check your email
                  </div>

                  <p className="mt-3 text-sm leading-7 text-zinc-700">
                    {success}
                  </p>
                </div>

                <Link
                  to="/login"
                  className="group flex h-12 w-full items-center justify-center gap-2 bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937]"
                >
                  Back to login
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            )}

            {/* BACK TO LOGIN */}
            <div className="mt-7">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to login
              </Link>
            </div>

            {/* SECURITY NOTE */}
            <div className="mt-6 border border-zinc-200 bg-[#fafafa] px-4 py-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Security
              </div>

              <div className="mt-2 text-sm leading-6 text-zinc-700">
                For security reasons, we do not reveal whether an
                account exists.
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ForgotPassword;