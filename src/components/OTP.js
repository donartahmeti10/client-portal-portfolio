import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const sideImage = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const OTP = () => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { verifyOtp, resendVerification } = useAuth();
  const navigate = useNavigate();

  // --------------------------------------------------
  // Resend countdown
  // --------------------------------------------------
  useEffect(() => {
    if (resendCooldown <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setResendCooldown((current) => {
        if (current <= 1) {
          clearInterval(timer);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [resendCooldown]);

  // --------------------------------------------------
  // Verify OTP
  // --------------------------------------------------
  const handleVerify = async () => {
    setError("");
    setSuccess("");

    if (code.trim().length !== 6) {
      setError(
        "Please enter the 6-digit verification code."
      );
      return;
    }

    try {
      setLoading(true);

      await verifyOtp(code.trim());

      navigate("/login");
    } catch (err) {
      setError(
        err?.message ||
          "The verification code is invalid or expired."
      );
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // Resend verification code
  // --------------------------------------------------
  const handleResend = async () => {
    if (resendCooldown > 0 || resendLoading) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      setResendLoading(true);

      await resendVerification();

      setSuccess(
        "A new verification code has been sent to your email."
      );

      setResendCooldown(60);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to resend the verification code. Please try again."
      );
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[42%_58%]">

        {/* --------------------------------------------- */}
        {/* LEFT SIDE */}
        {/* --------------------------------------------- */}
        <div className="flex min-h-screen items-center justify-center bg-white px-5 py-10 sm:px-8 lg:px-10 xl:px-14">
          <div className="w-full max-w-[420px]">

            <div className="mt-2">
              <h1 className="mt-4 text-[38px] font-semibold leading-[1.02] tracking-[-0.03em] text-zinc-900">
                Verify your access
              </h1>

              <p className="mt-4 text-sm leading-7 text-zinc-600">
                Enter your 6-digit verification code to continue to your portal.
              </p>
            </div>

            <div className="mt-8 border border-zinc-200 bg-[#fafafa] px-4 py-4">
              <div className="flex items-center gap-3">
                <LockKeyhole className="h-4 w-4 text-zinc-600" />

                <span className="text-sm font-medium text-zinc-800">
                  One-time verification code
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-5">

              {/* OTP INPUT */}
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="••••••"
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(
                    e.target.value.replace(/\D/g, "")
                  );
                  setError("");
                  setSuccess("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleVerify();
                  }
                }}
                className="h-14 w-full border border-zinc-300 bg-white px-4 text-center text-2xl tracking-[0.45em] text-zinc-900 outline-none transition focus:border-zinc-500"
              />

              {/* ERROR */}
              {error && (
                <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* SUCCESS */}
              {success && (
                <div className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {success}
                </div>
              )}

              {/* VERIFY BUTTON */}
              <button
                onClick={handleVerify}
                disabled={loading}
                className="group flex h-12 w-full items-center justify-center gap-2 bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Continue"}

                {!loading && (
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                )}
              </button>

              {/* RESEND */}
              <div className="pt-1 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-zinc-600">
                  <span>
                    Didn't receive the code?
                  </span>

                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={
                      resendCooldown > 0 ||
                      resendLoading
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 transition hover:text-zinc-600 disabled:cursor-not-allowed disabled:text-zinc-400"
                  >
                    <RotateCcw
                      className={`h-3.5 w-3.5 ${
                        resendLoading
                          ? "animate-spin"
                          : ""
                      }`}
                    />

                    {resendLoading
                      ? "Sending..."
                      : resendCooldown > 0
                      ? `Resend in ${resendCooldown}s`
                      : "Resend code"}
                  </button>
                </div>
              </div>
            </div>

            {/* VERIFICATION INFO */}
            <div className="mt-6 border border-zinc-200 bg-[#fafafa] px-4 py-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Verification
              </div>

              <div className="mt-2 text-sm leading-6 text-zinc-700">
                The verification code expires in 10 minutes.
              </div>
            </div>
          </div>
        </div>

        {/* --------------------------------------------- */}
        {/* RIGHT SIDE */}
        {/* --------------------------------------------- */}
        <div className="relative hidden overflow-hidden lg:block">

          <img
            src={sideImage}
            alt="Verification visual"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,39,0.18)_0%,rgba(17,24,39,0.32)_100%)]" />

          <div className="absolute left-0 top-0 h-full w-px bg-white/20" />

          {/* LOGO */}
          <div className="absolute right-10 top-8 z-20">
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-auto object-contain brightness-0 invert"
            />
          </div>

          {/* TEXT */}
          <div className="relative z-10 flex h-full items-end p-12 xl:p-16">
            <div className="max-w-[520px] border border-white/15 bg-black/20 px-6 py-6 text-white backdrop-blur-[2px]">

              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Portal verification
              </div>

              <div className="mt-3 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em]">
                Secure and controlled access to your digital accounting workspace.
              </div>

              <p className="mt-4 text-sm leading-7 text-white/75">
                Verification adds one more layer of protection before accessing files, communication, and tax documents.
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTP;