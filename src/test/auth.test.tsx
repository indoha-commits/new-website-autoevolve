import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AuthPage } from "@/components/auth";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function mount(mode: "signup" | "signin" | "verify") {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(<AuthPage mode={mode} />);
  });
  return container;
}

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  container?.remove();
  container = null;
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState({}, "", "/");
});

describe("website auth", () => {
  it.each(["signup", "signin"] as const)(
    "enables only configured providers on %s",
    async (mode) => {
      const fetchMock = vi.fn().mockResolvedValue(Response.json({ google: true, github: false }));
      vi.stubGlobal("fetch", fetchMock);
      let page!: HTMLDivElement;
      await act(async () => {
        page = mount(mode);
      });
      expect(page.querySelector("a.auth-provider")?.getAttribute("href")).toBe(
        "/api/auth/oauth/google/start",
      );
      expect(page.querySelector("button.auth-provider[disabled]")?.textContent).toContain("GitHub");
      expect(page.querySelector('input[name="email"]')).not.toBeNull();
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/auth/providers",
        expect.objectContaining({ cache: "no-store" }),
      );
    },
  );

  it("keeps email available when provider status is malformed or unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ google: "true", github: 1 })));
    let page!: HTMLDivElement;
    await act(async () => {
      page = mount("signin");
    });
    expect(page.querySelectorAll("button.auth-provider[disabled]")).toHaveLength(2);
    expect(page.textContent).toContain("Continue with email below");
  });

  it("shows a callback message and removes the error parameter", async () => {
    window.history.replaceState(
      {},
      "",
      "/signin?oauth_error=verified_email_required&source=account",
    );
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Unavailable")));
    let page!: HTMLDivElement;
    await act(async () => {
      page = mount("signin");
    });
    expect(page.querySelector('[role="alert"]')?.textContent).toContain("Verify an email address");
    expect(window.location.search).toBe("?source=account");
    expect(page.querySelectorAll("button.auth-provider[disabled]")).toHaveLength(2);
  });

  it("toggles password visibility without changing the submitted field or value", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ google: false, github: false })),
    );
    const page = mount("signup");
    const input = page.querySelector<HTMLInputElement>("#auth-password")!;
    input.value = "test-password-only";
    const toggle = page.querySelector<HTMLButtonElement>(".auth-password-toggle")!;
    expect(input.type).toBe("password");
    act(() => toggle.click());
    expect(input.type).toBe("text");
    expect(input.value).toBe("test-password-only");
    act(() => toggle.click());
    expect(input.type).toBe("password");
    expect(input.name).toBe("password");
    expect(input.value).toBe("test-password-only");
  });

  it("creates a free account and shows the development verification link", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ok: true,
        message: "Check your inbox.",
        email_delivered: true,
        verification_required: true,
        verify_url: "http://localhost:4181/verify#token=dev",
      }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const page = mount("signup");
    (page.querySelector('input[name="company_name"]') as HTMLInputElement).value = "Acme";
    (page.querySelector('input[name="email"]') as HTMLInputElement).value = "founder@acme.test";
    (page.querySelector('input[name="password"]') as HTMLInputElement).value =
      "correct horse battery";
    await act(async () => {
      page
        .querySelector("form")
        ?.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/signup",
      expect.objectContaining({ method: "POST", credentials: "same-origin" }),
    );
    expect(document.body.textContent).toContain("Check your inbox.");
    expect(document.body.textContent).toContain("development verification link");
  });

  it("verifies an emailed token only after the explicit action", async () => {
    window.history.replaceState({}, "", "/verify#token=verification-token");
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ok: true,
        user: { id: "fixture", email: "a@example.test", email_verified: true },
        org: { name: "Acme", id: 7, slug: "acme", plan: "free" },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const page = mount("verify");
    await act(async () => {
      await Promise.resolve();
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(window.location.hash).toBe("");
    expect((page.querySelector('input[placeholder*="token"]') as HTMLInputElement).value).toBe(
      "verification-token",
    );
    await act(async () => {
      page
        .querySelector("form")
        ?.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/verify",
      expect.objectContaining({ method: "POST", credentials: "same-origin" }),
    );
    expect(document.body.textContent).toContain("Email verified");
    expect(document.body.textContent).toContain("Acme");
    expect(document.body.textContent).toContain("Open workspace");
  });
});
