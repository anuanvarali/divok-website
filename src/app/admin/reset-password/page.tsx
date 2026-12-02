"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase/client";
import { DEVELOPER_UID } from "@/lib/supabase/auth";

type ResetViewState =
  | "verifying"
  | "ready"
  | "success"
  | "expired"
  | "unauthorized"
  | "error";

const MIN_PASSWORD_LENGTH = 8;

function cleanResetUrl() {
  if (typeof window === "undefined") return;
  if (window.location.hash || window.location.search) {
    window.history.replaceState(null, "", "/admin/reset-password");
  }
}

function isExpiredOrInvalidMessage(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("expired") ||
    lower.includes("invalid") ||
    lower.includes("otp") ||
    lower.includes("session") ||
    lower.includes("token") ||
    lower.includes("jwt")
  );
}

export default function AdminResetPasswordPage() {
  const [viewState, setViewState] = useState<ResetViewState>("verifying");
  const [statusMessage, setStatusMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const viewStateRef = useRef<ResetViewState>("verifying");

  function updateViewState(nextState: ResetViewState, message = "") {
    viewStateRef.current = nextState;
    setViewState(nextState);
    setStatusMessage(message);
  }

  useEffect(() => {
    let active = true;

    async function authorizeActiveUser(): Promise<boolean> {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (!active) return false;

      if (userError || !userData.user) {
        await supabase.auth.signOut().catch(() => {});
        if (active) {
          cleanResetUrl();
          updateViewState(
            "expired",
            "This password recovery link has expired or is no longer valid. Please request a new recovery link."
          );
        }
        return false;
      }

      if (userData.user.id !== DEVELOPER_UID) {
        await supabase.auth.signOut().catch(() => {});
        if (active) {
          cleanResetUrl();
          updateViewState(
            "unauthorized",
            "This account is not authorized to access DIVOK administration."
          );
        }
        return false;
      }

      cleanResetUrl();
      updateViewState("ready");
      return true;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (viewStateRef.current === "success") return;

      if (event === "PASSWORD_RECOVERY" && session) {
        void authorizeActiveUser();
      }
    });

    async function initializeRecovery() {
      try {
        const hashParams = new URLSearchParams(
          window.location.hash.replace(/^#/, "")
        );
        const searchParams = new URLSearchParams(window.location.search);

        const urlError =
          hashParams.get("error") ?? searchParams.get("error");
        const urlErrorCode =
          hashParams.get("error_code") ?? searchParams.get("error_code");
        const urlErrorDescription =
          hashParams.get("error_description") ??
          searchParams.get("error_description");

        if (urlError || urlErrorCode) {
          cleanResetUrl();
          const expiredDetail =
            urlErrorCode === "otp_expired" ||
            urlError === "access_denied" ||
            (urlErrorDescription &&
              isExpiredOrInvalidMessage(urlErrorDescription))
              ? "This password recovery link has expired or has already been used. Please request a new recovery link."
              : "This password recovery link is invalid. Please request a new recovery link.";

          updateViewState("expired", expiredDetail);
          return;
        }

        const tokenHash = searchParams.get("token_hash");
        const flowType = searchParams.get("type") ?? hashParams.get("type");
        const code = searchParams.get("code");

        if (tokenHash && flowType === "recovery") {
          const { data, error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: "recovery",
          });

          if (!active) return;
          cleanResetUrl();

          if (error || !data.session) {
            updateViewState(
              "expired",
              "This password recovery link has expired or has already been used. Please request a new recovery link."
            );
            return;
          }

          await authorizeActiveUser();
          return;
        }

        if (code) {
          const { data: existingSession } = await supabase.auth.getSession();
          if (!active) return;

          if (!existingSession.session) {
            const { data, error } =
              await supabase.auth.exchangeCodeForSession(code);

            if (!active) return;
            cleanResetUrl();

            if (error || !data.session) {
              updateViewState(
                "expired",
                "This password recovery link has expired or has already been used. Please request a new recovery link."
              );
              return;
            }
          }

          await authorizeActiveUser();
          return;
        }

        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();

        if (!active) return;

        if (sessionError) {
          cleanResetUrl();
          if (isExpiredOrInvalidMessage(sessionError.message)) {
            updateViewState(
              "expired",
              "This password recovery link has expired or has already been used. Please request a new recovery link."
            );
          } else {
            updateViewState(
              "error",
              "Unable to verify your password recovery session. Please try again or request a new link."
            );
          }
          return;
        }

        if (!sessionData.session) {
          cleanResetUrl();
          updateViewState(
            "expired",
            "This password recovery link is missing, invalid, or has expired. Please request a new recovery link from the login page."
          );
          return;
        }

        await authorizeActiveUser();
      } catch {
        if (!active) return;
        cleanResetUrl();
        updateViewState(
          "error",
          "Unable to verify your password recovery link right now. Please check your connection and try again."
        );
      }
    }

    void initializeRecovery();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handlePasswordUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setFormError(
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError("Passwords do not match. Please re-enter both fields.");
      return;
    }

    setSubmitting(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        updateViewState(
          "expired",
          "Your recovery session has expired. Please request a new password recovery link."
        );
        return;
      }

      if (userData.user.id !== DEVELOPER_UID) {
        await supabase.auth.signOut().catch(() => {});
        updateViewState(
          "unauthorized",
          "This account is not authorized to access DIVOK administration."
        );
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        const lower = updateError.message.toLowerCase();

        if (
          updateError.status === 401 ||
          updateError.status === 403 ||
          isExpiredOrInvalidMessage(updateError.message)
        ) {
          updateViewState(
            "expired",
            "Your recovery session has expired. Please request a new password recovery link."
          );
          return;
        }

        if (lower.includes("different from the old password")) {
          setFormError(
            "Please choose a new password that is different from your previous password."
          );
          return;
        }

        if (lower.includes("weak") || lower.includes("at least")) {
          setFormError(
            "Please choose a stronger password with a mix of letters, numbers, and symbols."
          );
          return;
        }

        setFormError(
          "Unable to update your password right now. Please try again."
        );
        return;
      }

      setNewPassword("");
      setConfirmPassword("");
      setShowNewPassword(false);
      setShowConfirmPassword(false);
      updateViewState(
        "success",
        "Your developer password has been updated. Please sign in with your new password."
      );

      await supabase.auth.signOut().catch(() => {});
    } catch {
      setFormError(
        "Unable to update your password right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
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
            Set New Password
          </h1>
          <p className="mt-2 text-sm text-[#77736b]">
            Developer password recovery
          </p>
        </div>

        {viewState === "verifying" && (
          <div role="status" className="py-6 text-center">
            <p className="text-sm text-[#77736b]">
              Verifying your password recovery link...
            </p>
          </div>
        )}

        {viewState === "ready" && (
          <form onSubmit={handlePasswordUpdate} className="space-y-5">
            <div>
              <label
                htmlFor="new-password"
                className="mb-2 block text-sm font-medium text-[#28251f]"
              >
                New password
              </label>
              <div className="relative">
                <input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={MIN_PASSWORD_LENGTH}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                  className="w-full rounded-lg border border-[#ded8cd] px-4 py-3 pr-16 text-sm text-[#28251f] outline-none transition focus:border-[#b69b65]"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={
                    showNewPassword ? "Hide new password" : "Show new password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-[#77736b] transition hover:text-[#28251f]"
                >
                  {showNewPassword ? "Hide" : "Show"}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[#89847a]">
                Use at least {MIN_PASSWORD_LENGTH} characters with a strong
                combination of letters, numbers, and symbols.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="mb-2 block text-sm font-medium text-[#28251f]"
              >
                Confirm new password
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={MIN_PASSWORD_LENGTH}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Re-enter your new password"
                  className="w-full rounded-lg border border-[#ded8cd] px-4 py-3 pr-16 text-sm text-[#28251f] outline-none transition focus:border-[#b69b65]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-[#77736b] transition hover:text-[#28251f]"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#28251f] px-4 py-3 font-medium text-white transition hover:bg-[#403a30] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Updating password..." : "Update password"}
            </button>
          </form>
        )}

        {viewState === "success" && (
          <div className="space-y-5">
            <div
              role="status"
              className="rounded-xl border border-[#dfd4be] bg-[#faf8f3] p-5 text-sm leading-6 text-[#28251f]"
            >
              <p className="font-semibold text-[#28251f]">
                Password updated successfully
              </p>
              <p className="mt-2 text-[#5c574e]">{statusMessage}</p>
            </div>

            <Link
              href="/admin/login"
              className="block w-full rounded-lg bg-[#28251f] px-4 py-3 text-center font-medium text-white transition hover:bg-[#403a30]"
            >
              Continue to Developer Login
            </Link>
          </div>
        )}

        {viewState === "expired" && (
          <div className="space-y-5">
            <div
              role="alert"
              className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900"
            >
              <p className="font-semibold">Recovery link expired or invalid</p>
              <p className="mt-2 text-amber-800">{statusMessage}</p>
            </div>

            <Link
              href="/admin/login?mode=forgot"
              className="block w-full rounded-lg bg-[#28251f] px-4 py-3 text-center font-medium text-white transition hover:bg-[#403a30]"
            >
              Request a new recovery link
            </Link>

            <Link
              href="/admin/login"
              className="block w-full rounded-lg border border-[#ded8cd] px-4 py-2.5 text-center text-sm font-medium text-[#28251f] transition hover:bg-[#faf8f3]"
            >
              Back to Developer Login
            </Link>
          </div>
        )}

        {viewState === "unauthorized" && (
          <div className="space-y-5">
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm leading-6 text-red-800"
            >
              <p className="font-semibold">Access not authorized</p>
              <p className="mt-2 text-red-700">{statusMessage}</p>
            </div>

            <Link
              href="/admin/login"
              className="block w-full rounded-lg bg-[#28251f] px-4 py-3 text-center font-medium text-white transition hover:bg-[#403a30]"
            >
              Back to Developer Login
            </Link>
          </div>
        )}

        {viewState === "error" && (
          <div className="space-y-5">
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm leading-6 text-red-800"
            >
              <p className="font-semibold">Unable to verify recovery link</p>
              <p className="mt-2 text-red-700">{statusMessage}</p>
            </div>

            <Link
              href="/admin/login?mode=forgot"
              className="block w-full rounded-lg bg-[#28251f] px-4 py-3 text-center font-medium text-white transition hover:bg-[#403a30]"
            >
              Request a new recovery link
            </Link>

            <Link
              href="/admin/login"
              className="block w-full rounded-lg border border-[#ded8cd] px-4 py-2.5 text-center text-sm font-medium text-[#28251f] transition hover:bg-[#faf8f3]"
            >
              Back to Developer Login
            </Link>
          </div>
        )}

        <p className="mt-7 text-center text-xs text-[#89847a]">
          DIVOK Developer Administration
        </p>
      </section>
    </main>
  );
}
