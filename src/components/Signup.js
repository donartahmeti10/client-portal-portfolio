import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const sideImage = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordValid = password.length >= 15;
  const passwordsMatch =
    password === confirmPassword;

  const formValid =
    email.trim() &&
    passwordValid &&
    confirmPassword &&
    passwordsMatch;

  const handleSignup = async () => {
    if (!formValid || loading) return;

    setError("");
    setLoading(true);

    try {
      // Backend /auth/register currently accepts ONLY:
      // email + password
      //
      // The backend automatically creates the user
      // as CLIENT with PENDING_VERIFICATION status.

      await signup({
        email: email.trim(),
        password,
      });

      // Registration succeeded.
      // AuthContext has already saved the email for OTP verification.
      navigate("/otp");
    } catch (error) {
      setError(
        error?.message ||
          "Registration failed. Please try again."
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
                Create your secure client portal account.
              </h1>

              <p className="mt-6 max-w-[560px] text-[16px] leading-7 text-white/78">
                Register with your email address and create a secure
                password. Your email will be verified before you can
                access the portal.
              </p>

              <div className="mt-10 grid max-w-[560px] grid-cols-2 border border-white/15">
                <div className="border-r border-white/15 bg-black/10 px-4 py-4">
                  <div className="text-sm font-semibold">
                    Client portal
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    Secure personal workspace
                  </div>
                </div>

                <div className="bg-black/10 px-4 py-4">
                  <div className="text-sm font-semibold">
                    Email verification
                  </div>

                  <div className="mt-2 text-sm leading-6 text-white/70">
                    Verify your account before login
                  </div>
                </div>
              </div>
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
                Sign up
              </div>

              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.03em] text-zinc-900">
                Create account
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Create your client portal account using your email
                address and password.
              </p>
            </div>

            {/* Form */}

            <div className="mt-8 space-y-5">

              {/* Email */}

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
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
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="h-12 w-full border border-zinc-300 bg-white px-4 pr-16 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((value) => !value)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500 hover:text-zinc-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {password.length > 0 &&
                  !passwordValid && (
                    <p className="mt-2 text-sm text-[#b91c1c]">
                      Password must be at least 15 characters.
                    </p>
                  )}
              </div>

              {/* Confirm password */}

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-700">
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    className="h-12 w-full border border-zinc-300 bg-white px-4 pr-16 text-sm text-zinc-900 outline-none transition focus:border-zinc-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (value) => !value
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500 hover:text-zinc-700"
                  >
                    {showConfirmPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>

                {confirmPassword &&
                  !passwordsMatch && (
                    <p className="mt-2 text-sm text-[#b91c1c]">
                      Passwords do not match.
                    </p>
                  )}
              </div>

              {/* Backend error */}

              {error && (
                <div className="border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm leading-6 text-[#b91c1c]">
                  {error}
                </div>
              )}

              {/* Create account */}

              <button
                type="button"
                onClick={handleSignup}
                disabled={!formValid || loading}
                className={`h-12 w-full text-sm font-semibold transition ${
                  formValid && !loading
                    ? "bg-[#111827] text-white hover:bg-[#1f2937]"
                    : "cursor-not-allowed bg-zinc-200 text-zinc-500"
                }`}
              >
                {loading
                  ? "Creating account..."
                  : "Create Account"}
              </button>
            </div>

            {/* Login */}

            <p className="mt-6 text-sm text-zinc-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-zinc-900 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>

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

export default Signup;