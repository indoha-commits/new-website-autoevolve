import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Eye,
  EyeOff,
  Mail,
} from "lucide-react";

import home from "@/assets/current/home.webp";
import { Logo } from "@/components/autoevolve";
import { Button } from "@/components/ui/button";

type AuthMode = "signup" | "signin" | "verify";

type AuthResponse = {
  ok?: boolean;
  verification_required?: boolean;
  message?: string;
  email_delivered?: boolean;
  dev_token?: string;
  verify_url?: string;
  user?: { id: string; email: string; email_verified: boolean };
  org?: { id: number; name: string; slug: string; plan: string };
};

function appUrl(path: string): string {
  const explicit = import.meta.env["VITE_APP_URL"]?.trim().replace(/\/$/, "");
  if (explicit) return `${explicit}${path}`;
  if (typeof window !== "undefined" && ["4181", "5173"].includes(window.location.port)) {
    return `${window.location.protocol}//${window.location.hostname}:8787${path}`;
  }
  return path;
}

async function postAuth(path: string, payload: unknown): Promise<AuthResponse> {
  let response: Response;
  try {
    response = await fetch(path, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", "X-Requested-With": "XMLHttpRequest" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Could not reach AutoEvolve. Check your connection and try again.");
  }
  const body = (await response.json().catch(() => null)) as {
    detail?: unknown;
    message?: string;
  } | null;
  if (!response.ok) {
    const detail = body?.detail;
    if (typeof detail === "string") throw new Error(detail);
    if (Array.isArray(detail) && detail[0] && typeof detail[0] === "object" && "msg" in detail[0]) {
      throw new Error(String((detail[0] as { msg: unknown }).msg));
    }
    throw new Error("Something went wrong. Try again.");
  }
  const result = body as AuthResponse | null;
  if (result?.ok !== true)
    throw new Error("The server did not confirm this request. Please retry.");
  if (path === "/api/auth/login" || path === "/api/auth/verify") {
    if (
      !result.user?.id ||
      !result.user.email ||
      result.user.email_verified !== true ||
      !Number.isInteger(result.org?.id) ||
      (result.org?.id ?? 0) < 1
    ) {
      throw new Error("The server did not confirm your workspace session. Please retry.");
    }
  }
  if (path === "/api/auth/signup" && result.verification_required !== true)
    throw new Error("The server did not confirm account creation. Please retry.");
  return result;
}

const copy = {
  signup: {
    title: "Build your commercial process.",
    description: "Define your market and build a focused outbound process.",
    cardTitle: "Create your free account",
    cardDescription: "Start with your company. Make your first outbound plan.",
    submit: "Create free account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/signin",
  },
  signin: {
    title: "Keep your outbound moving.",
    description: "Return to your research, drafts and next commercial action.",
    cardTitle: "Sign in",
    cardDescription: "Access your existing AutoEvolve workspace.",
    submit: "Sign in",
    switchText: "New to AutoEvolve?",
    switchLabel: "Create a free account",
    switchHref: "/signup",
  },
  verify: {
    title: "Your workspace is almost ready.",
    description: "Confirm your email to continue to your workspace.",
    cardTitle: "Verify your email",
    cardDescription: "Paste the token from your verification email.",
    submit: "Verify email",
    switchText: "Already verified?",
    switchLabel: "Sign in",
    switchHref: "/signin",
  },
} as const;

const oauthErrors = new Map([
  ["cancelled", "Provider sign-in was cancelled. Try again or continue with email."],
  ["invalid_state", "This sign-in attempt expired or could not be verified. Start again."],
  ["verified_email_required", "Verify an email address with your provider or continue with email."],
  [
    "account_or_provider",
    "We could not sign you in with that provider. If you already have an account, use your original sign-in method.",
  ],
  [
    "provider_unavailable",
    "Provider sign-in is unavailable. Continue with email or try again later.",
  ],
]);

type Provider = "google" | "github";

function ProviderControl({
  provider,
  enabled,
  children,
}: {
  provider: Provider;
  enabled: boolean;
  children: ReactNode;
}) {
  return enabled ? (
    <a className="auth-provider" href={`/api/auth/oauth/${provider}/start`}>
      {children}
    </a>
  ) : (
    <button className="auth-provider" type="button" disabled>
      {children}
    </button>
  );
}

function ProviderOptions() {
  const [availability, setAvailability] = useState<Record<Provider, boolean> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function checkAvailability() {
      let available = { google: false, github: false };
      try {
        const response = await fetch("/api/auth/providers", {
          credentials: "same-origin",
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok) {
          const body = (await response.json()) as Partial<Record<Provider, unknown>> | null;
          available = { google: body?.google === true, github: body?.github === true };
        }
      } catch {
        // Email remains available when provider status cannot be checked.
      }
      if (!controller.signal.aborted) setAvailability(available);
    }
    void checkAvailability();
    return () => controller.abort();
  }, []);

  return (
    <div className="auth-providers" role="group" aria-label="Provider sign-in options">
      <ProviderControl provider="google" enabled={availability?.google === true}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M21.6 12.2c0-.7-.06-1.36-.18-2H12v3.8h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.32z"
          />
          <path
            fill="#34A853"
            d="M12 22c2.7 0 4.96-.9 6.62-2.48l-3.24-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.13H3.07v2.59A10 10 0 0 0 12 22z"
          />
          <path
            fill="#FBBC05"
            d="M6.41 13.85A6 6 0 0 1 6.1 12c0-.65.11-1.28.31-1.85V7.56H3.07a10 10 0 0 0 0 8.88z"
          />
          <path
            fill="#EA4335"
            d="M12 6.02c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.56l3.34 2.59C7.2 7.78 9.4 6.02 12 6.02z"
          />
        </svg>
        Continue with Google
      </ProviderControl>
      <ProviderControl provider="github" enabled={availability?.github === true}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.505.5.092.682-.217.682-.483 0-.237-.009-.865-.014-1.698-2.782.605-3.369-1.342-3.369-1.342-.455-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.091-.646.35-1.087.636-1.337-2.221-.253-4.555-1.112-4.555-4.951 0-1.094.39-1.99 1.029-2.691-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.028A9.564 9.564 0 0 1 12 6.85a9.56 9.56 0 0 1 2.504.337c1.909-1.297 2.747-1.028 2.747-1.028.546 1.378.203 2.397.1 2.65.64.701 1.028 1.597 1.028 2.691 0 3.848-2.338 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2z" />
        </svg>
        Continue with GitHub
      </ProviderControl>
      <p className="auth-provider-note" role="status">
        {!availability
          ? "Checking provider availability…"
          : !availability.google && !availability.github
            ? "Provider sign-in is unavailable. Continue with email below."
            : null}
      </p>
      <div className="auth-divider">
        <span>Continue with email</span>
      </div>
    </div>
  );
}

export function AuthPage({ mode }: { mode: AuthMode }) {
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(() => {
    if (mode !== "signin") return "";
    const code = new URLSearchParams(window.location.search).get("oauth_error");
    return code
      ? (oauthErrors.get(code) ??
          "Provider sign-in did not complete. Try again or continue with email.")
      : "";
  });
  const [message, setMessage] = useState("");
  const [devLink, setDevLink] = useState("");
  const [verified, setVerified] = useState(false);
  const [token, setToken] = useState("");
  const text = copy[mode];

  useEffect(() => {
    if (mode === "signin") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("oauth_error")) {
        url.searchParams.delete("oauth_error");
        window.history.replaceState(window.history.state, "", url);
      }
    }
    if (mode !== "verify") return;
    const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const query = new URLSearchParams(window.location.search);
    const value = fragment.get("token") || query.get("token");
    if (!value) return;
    setToken(value);
    // Keep the token out of the address bar, history, and future Referer values.
    window.history.replaceState({}, "", window.location.pathname);
  }, [mode]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setMessage("");
    setDevLink("");
    setPending(true);
    try {
      if (mode === "signup") {
        const result = await postAuth("/api/auth/signup", {
          email: String(data.get("email") || ""),
          password: String(data.get("password") || ""),
          company_name: String(data.get("company_name") || ""),
        });
        setMessage(
          result.message ||
            (result.email_delivered
              ? "Check your inbox and click the verification link."
              : "Account created. Email delivery is unavailable."),
        );
        if (result.verify_url) setDevLink(result.verify_url);
      } else if (mode === "signin") {
        await postAuth("/api/auth/login", {
          email: String(data.get("email") || ""),
          password: String(data.get("password") || ""),
        });
        window.location.assign(appUrl("/home"));
      } else {
        const result = await postAuth("/api/auth/verify", { token });
        setVerified(true);
        setMessage(`Email verified. ${result.org?.name ?? "Your workspace"} is ready.`);
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-topbar">
        <Logo href="/" />
        <a className="auth-back" href="/">
          Back to site
        </a>
      </div>
      <div className={`auth-grid${mode === "verify" ? " auth-grid--verify" : ""}`}>
        <section className="auth-card" aria-labelledby="auth-heading">
          <div className="auth-card-head">
            <h1 id="auth-heading">{text.cardTitle}</h1>
            <p>{text.cardDescription}</p>
          </div>

          {mode !== "verify" && <ProviderOptions />}

          {mode === "verify" && verified ? (
            <div className="auth-success" role="status">
              <CheckCircle2 aria-hidden="true" />
              <div>
                <strong>Email verified</strong>
                <p>{message}</p>
                <Button variant="brand" asChild>
                  <a href={appUrl("/home")}>
                    Open workspace <ArrowRight />
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <form className="auth-form" onSubmit={submit} aria-busy={pending}>
              {mode === "signup" && (
                <label>
                  <span>Company name</span>
                  <div className="auth-input">
                    <Building2 aria-hidden="true" />
                    <input
                      name="company_name"
                      autoComplete="organization"
                      placeholder="Acme Ltd"
                      maxLength={120}
                      required
                    />
                  </div>
                </label>
              )}
              {mode !== "verify" && (
                <label>
                  <span>Work email</span>
                  <div className="auth-input">
                    <Mail aria-hidden="true" />
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </label>
              )}
              {mode === "verify" && (
                <label>
                  <span>Verification token</span>
                  <div className="auth-input">
                    <Mail aria-hidden="true" />
                    <input
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                      placeholder="Paste verification token"
                      required
                    />
                  </div>
                </label>
              )}
              {mode !== "verify" && (
                <div className="auth-field">
                  <label htmlFor="auth-password">Password</label>
                  <div className="auth-input">
                    <LockKeyhole aria-hidden="true" />
                    <input
                      id="auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      placeholder={mode === "signup" ? "At least 10 characters" : "Your password"}
                      minLength={mode === "signup" ? 10 : 1}
                      required
                    />
                    <button
                      className="auth-password-toggle"
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword((value) => !value)}
                    >
                      {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                    </button>
                  </div>
                </div>
              )}
              {error && (
                <div className="auth-error" role="alert">
                  {error}
                </div>
              )}
              {message && !verified && (
                <div className="auth-message" role="status">
                  {message}
                  {devLink && (
                    <a href={devLink}>
                      Open the development verification link <ArrowRight />
                    </a>
                  )}
                </div>
              )}
              <Button variant="brand" type="submit" disabled={pending}>
                {pending ? (
                  <>
                    <Loader2 className="animate-spin" /> Working…
                  </>
                ) : (
                  <>
                    {text.submit} <ArrowRight />
                  </>
                )}
              </Button>
              {mode === "signup" && (
                <p className="auth-terms">
                  By creating an account you agree to use AutoEvolve responsibly and to only publish
                  content you own or have permission to use.
                </p>
              )}
            </form>
          )}

          {mode === "signup" && message && (
            <p className="auth-switch">
              <a href="/verify">Verify email or request a new link</a>
            </p>
          )}
          {mode === "verify" && !verified && (
            <details>
              <summary>Request a new verification email</summary>
              <form
                className="auth-form"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const email = new FormData(event.currentTarget).get("email");
                  setPending(true);
                  setError("");
                  setMessage("");
                  setDevLink("");
                  try {
                    await postAuth("/api/auth/resend", { email });
                    setMessage("If an unverified account exists, check your inbox for a new link.");
                  } catch (reason) {
                    setError(reason instanceof Error ? reason.message : "Please try again.");
                  } finally {
                    setPending(false);
                  }
                }}
              >
                <label>
                  Work email
                  <div className="auth-input">
                    <Mail aria-hidden="true" />
                    <input name="email" type="email" autoComplete="email" required />
                  </div>
                </label>
                <Button type="submit" disabled={pending}>
                  Resend verification email
                </Button>
              </form>
            </details>
          )}
          <p className="auth-switch">
            {text.switchText} <a href={text.switchHref}>{text.switchLabel}</a>
          </p>
        </section>
        {mode !== "verify" && (
          <section className="auth-story" aria-label="What you get">
            <h2>{text.title}</h2>
            <p>{text.description}</p>
            <ul className="auth-bullets">
              <li>
                <Check aria-hidden="true" /> Set up your company context
              </li>
              <li>
                <Check aria-hidden="true" /> Research companies and map buyers
              </li>
              <li>
                <Check aria-hidden="true" /> Prepare and review outreach
              </li>
              <li>
                <Check aria-hidden="true" /> Learn from recorded outcomes
              </li>
            </ul>
            <figure className="auth-product">
              <img
                src={home}
                alt="AutoEvolve Home workspace showing the next action and outbound overview"
                width={1440}
                height={900}
              />
              <figcaption>AutoEvolve workspace · Sample data</figcaption>
            </figure>
          </section>
        )}
      </div>
    </main>
  );
}
