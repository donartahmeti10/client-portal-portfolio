import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const sideImage = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const loggedInUser = await login({
        email: email.trim(),
        password,
      });

      if (loggedInUser?.role === "ADMIN") {
        navigate("/admin");
      } else if (loggedInUser?.role === "COMPANY") {
        navigate("/company");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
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

            {/* Logo */}
            <div>
              <img
                src={logo}
                alt="Logo"
                className="h-16 w-68 object-contain brightness-0 invert"
              />
            </div>

            {/* Content */}
            <div className="max-w-[640px] pb-6">

              <div className="animate-[fadeUp_0.6s_ease-out] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                JV Treuhand Portal
              </div>

              <h1 className="mt-5 animate-[fadeUp_0.9s_ease-out] text-[54px] font-semibold leading-[0.98] tracking-[-0.04em] xl:text-[64px]">
                Secure access to your documents, messages, and case progress.
              </h1>

              <p className="mt-6 max-w-[560px] animate-[fadeUp_1.15s_ease-out] text-[16px] leading-7 text-white/78">
                A structured client workspace for accounting and tax processes.
                Clear, professional, and designed for secure collaboration.
              </p>

              <div className="mt-10 grid max-w-[540px] grid-cols-2 gap-0 animate-[fadeUp_1.3s_ease-out] border border-white/15">

                <div className="border-r border-white/15 bg-black/10 px-5 py-5">
                  <div className="text-sm font-semibold">
                    Secure portal access
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    Protected sign-in for clients, companies, and administrators.
                  </div>
                </div>

                <div className="bg-black/10 px-5 py-5">
                  <div className="text-sm font-semibold">
                    Document overview
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    All files, communication, and workflow status in one place.
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex min-h-screen items-center justify-center border-l border-zinc-200 bg-white px-5 py-10 sm:px-8 lg:px-10 xl:px-14">
          <div className="w-full max-w-[420px]">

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
                Sign in
              </div>

              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] text-zinc-900">
                Welcome back
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Sign in to access your portal dashboard, files, and communication.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-9 space-y-5"
            >

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="email"
                  className="h-12 w-full border border-zinc-300 bg-white px-4 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    autoComplete="current-password"
                    className="h-12 w-full border border-zinc-300 bg-white px-4 pr-16 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500 hover:text-zinc-700"
                  >
                    {showPw ? "Hide" : "Show"}
                  </button>
                </div>

                {/* Forgot password */}
                <div className="mt-2 flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* Sign in */}
              <button
                type="submit"
                disabled={loading}
                className="h-12 w-full bg-[#111827] text-sm font-semibold text-white transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {/* Sign up */}
            <p className="mt-6 text-sm text-zinc-600">
              Don&apos;t have an account?{" "}

              <Link
                to="/signup"
                className="font-medium text-zinc-900 hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Animation */}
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

export default Login;