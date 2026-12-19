import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const sideImage = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const ResetPassword = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // --------------------------------------------------
  // Referrer Policy
  // --------------------------------------------------
  useEffect(() => {
    let meta = document.querySelector(
      'meta[name="referrer"]'
    );

    const existingMeta = Boolean(meta);
    const previousContent = meta?.getAttribute(
      "content"
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "referrer");
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", "no-referrer");

    return () => {
      if (meta) {
        if (existingMeta) {
          if (previousContent) {
            meta.setAttribute(
              "content",
              previousContent
            );
          } else {
            meta.removeAttribute("content");
          }
        } else {
          meta.remove();
        }
      }
    };
  }, []);

  // --------------------------------------------------
  // Read reset token from URL
  // --------------------------------------------------
  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const urlToken = params.get("token");

    if (urlToken) {
      setToken(urlToken);
    } else {
      setError(
        "This password reset link is missing or invalid."
      );
    }
  }, []);

  // --------------------------------------------------
  // Submit
  // --------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    if (!token) {
      setError(
        "This password reset link is missing or invalid."
      );
      return;
    }

    if (password.length < 15) {
      setError(
        "Password must be at least 15 characters long."
      );
      return;
    }

    if (password.length > 128) {
      setError(
        "Password must not exceed 128 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Passwords do not match."
      );
      return;
    }

    try {
      setLoading(true);

      await resetPassword(
        token,
        password
      );

      setSuccess(
        "Your password has been reset successfully. You can now log in with your new password."
      );
    } catch (err) {
      setError(
        err?.message ||
          "The reset link is invalid, expired, or has already been used."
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

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.78)_0%,rgba(17,24,39,0.54)_42%,rgba(17,24,39,0.24)_100%)]" />

          <div className="absolute right-0 top-0 h-full w-px bg-white/20" />

          <div className="relative z-10 flex h-full flex-col justify-between px-12 py-10 text-white xl:px-16 xl:py-12">
            <div>
              <img
                src={logo}
                alt="Logo"
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </div>

            <div className="max-w-[640px] pb-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                JV Treuhand Portal
              </div>

              <h1 className="mt-5 text-[54px] font-semibold leading-[0.98] tracking-[-0.04em] xl:text-[64px]">
                Create a new secure password.
              </h1>

              <p className="mt-6 max-w-[560px] text-[16px] leading-7 text-white/78">
                Use the one-time reset link from your email to
                create a new password for your client portal account.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex min-h-screen items-center justify-center border-l border-zinc-200 bg-white px-5 py-10 sm:px-8 lg:px-10 xl:px-14">
          <div className="w-full max-w-[460px]">

            {/* Mobile logo */}
            <div className="mb-8 lg:hidden">
              <img
                src={logo}
                alt="Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            {/* Header */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Password recovery
              </div>

              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] text-zinc-900">
                Reset password
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Create a new password for your client portal account.
              </p>
            </div>

            {!success ? (
              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >
                {/* PASSWORD */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">
                    New password
                  </label>

                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      className="h-12 w-full border border-zinc-300 bg-white px-11 pr-20 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (value) => !value
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500 transition hover:text-zinc-700"
                    >
                      {showPassword
                        ? "Hide"
                        : "Show"}
                    </button>
                  </div>

                  <div className="mt-2 text-xs text-zinc-500">
                    Use 15–128 characters.
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-zinc-700">
                    Confirm password
                  </label>

                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(
                          e.target.value
                        );
                        setError("");
                      }}
                      placeholder="Confirm new password"
                      autoComplete="new-password"
                      className="h-12 w-full border border-zinc-300 bg-white px-11 pr-20 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(
                          (value) => !value
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500 transition hover:text-zinc-700"
                    >
                      {showConfirmPassword
                        ? "Hide"
                        : "Show"}
                    </button>
                  </div>
                </div>

                {/* ERROR */}
                {error && (
                  <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-12 w-full items-center justify-center gap-2 bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Resetting..."
                    : "Reset password"}

                  {!loading && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            ) : (
              <div className="mt-8 space-y-5">
                {/* SUCCESS */}
                <div className="border border-green-200 bg-green-50 px-4 py-4 text-sm leading-6 text-green-700">
                  {success}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/login", {
                      replace: true,
                    })
                  }
                  className="flex h-12 w-full items-center justify-center gap-2 bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937]"
                >
                  Continue to login
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* FOOTER */}
            <div className="mt-8">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to login
              </Link>
            </div>

            <div className="mt-6 border border-zinc-200 bg-[#fafafa] px-4 py-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Security
              </div>

              <div className="mt-2 text-sm leading-6 text-zinc-700">
                This link can only be used once. Invalid or expired
                links cannot be reused.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;