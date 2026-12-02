"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import {
  DEVELOPER_UID,
  getPasswordResetRedirectUrl,
} from "@/lib/supabase/auth";

type AuthView = "login" | "forgot";

function DeveloperLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [viewOverride, setViewOverride] = useState<AuthView | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);
  const [loading, setLoading] = useState(false);

  const view: AuthView =
    viewOverride ??
    (searchParams.get("mode") === "forgot" ? "forgot" : "login");

  function switchView(nextView: AuthView) {
    setViewOverride(nextView);
    setError("");
    setRecoverySent(false);
    setPassword("");
    setShowPassword(false);
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError("Invalid email or password.");
        return;
      }

      if (data.user?.id !== DEVELOPER_UID) {
        await supabase.auth.signOut();
        setError("You are not authorized to access DIVOK administration.");
        return;
      }

      router.replace("/admin");
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setRecoverySent(false);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        {
          redirectTo: getPasswordResetRedirectUrl(),
        }
      );

      if (resetError) {
        const message = resetError.message.toLowerCase();
        if (
          resetError.status === 429 ||
          message.includes("rate limit") ||
          message.includes("security purposes")
        ) {
          setError(
            "Too many password reset requests. Please wait a minute and try again."
          );
          return;
        }

        setError(
          "Unable to send the password recovery email right now. Please try again shortly."
        );
        return;
      }

      setRecoverySent(true);
    } catch {
      setError(
        "Unable to send the password recovery email right now. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f3] px-5 py-12">
      <section className="w-full max-w-md rounded-2xl border border-[#e8e2d6] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <p className="text-3xl font-bold tracking-[0.25em] text-[#28251f]">
            DIVOK
          </p>
          <div className="mx-auto mt-3 h-px w-16 bg-[#b69b65]" />
          <h1 className="mt-6 text-2xl font-semibold text-[#28251f]">
            {view === "login" ? "Developer Login" : "Reset Password"}
          </h1>
          <p className="mt-2 text-sm text-[#77736b]">
            {view === "login"
              ? "Authorized access only"
              : "Request a secure recovery link for your developer account"}
          </p>
        </div>

        {view === "login" ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#28251f]"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Developer email"
                className="w-full rounded-lg border border-[#ded8cd] px-4 py-3 text-sm text-[#28251f] outline-none transition focus:border-[#b69b65]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#28251f]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => switchView("forgot")}
                  className="text-xs font-medium text-[#a47d43] transition hover:text-[#6f5430] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#ded8cd] px-4 py-3 pr-16 text-sm text-[#28251f] outline-none transition focus:border-[#b69b65]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-[#77736b] transition hover:text-[#28251f]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#28251f] px-4 py-3 font-medium text-white transition hover:bg-[#403a30] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in securely"}
            </button>
          </form>
        ) : recoverySent ? (
          <div className="space-y-5">
            <div
              role="status"
              className="rounded-xl border border-[#dfd4be] bg-[#faf8f3] p-5 text-sm leading-6 text-[#28251f]"
            >
              <p className="font-semibold text-[#28251f]">
                Recovery email sent
              </p>
              <p className="mt-2 text-[#5c574e]">
                If an authorized account matches this email address, a password
                recovery link has been sent. Please check your inbox and spam
                folder, then open the link to set a new password.
              </p>
            </div>

            <button
              type="button"
              onClick={() => switchView("login")}
              className="w-full rounded-lg bg-[#28251f] px-4 py-3 font-medium text-white transition hover:bg-[#403a30]"
            >
              Back to Developer Login
            </button>

            <button
              type="button"
              onClick={() => {
                setRecoverySent(false);
                setError("");
              }}
              className="w-full rounded-lg border border-[#ded8cd] px-4 py-2.5 text-sm font-medium text-[#28251f] transition hover:bg-[#faf8f3]"
            >
              Send another recovery link
            </button>
          </div>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            <div>
              <label
                htmlFor="recovery-email"
                className="mb-2 block text-sm font-medium text-[#28251f]"
              >
                Email address
              </label>
              <input
                id="recovery-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Developer email"
                className="w-full rounded-lg border border-[#ded8cd] px-4 py-3 text-sm text-[#28251f] outline-none transition focus:border-[#b69b65]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#28251f] px-4 py-3 font-medium text-white transition hover:bg-[#403a30] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending recovery link..." : "Send recovery link"}
            </button>

            <button
              type="button"
              onClick={() => switchView("login")}
              disabled={loading}
              className="w-full rounded-lg border border-[#ded8cd] px-4 py-2.5 text-sm font-medium text-[#28251f] transition hover:bg-[#faf8f3] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Back to Developer Login
            </button>
          </form>
        )}

        <p className="mt-7 text-center text-xs text-[#89847a]">
          DIVOK Developer Administration
        </p>
      </section>
    </main>
  );
}

export default function DeveloperLoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#faf8f3] px-5 py-12">
          <p className="text-sm text-[#77736b]">Loading developer login...</p>
        </main>
      }
    >
      <DeveloperLoginContent />
    </Suspense>
  );
}
