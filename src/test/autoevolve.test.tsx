import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { AutoEvolveWebsite } from "@/components/autoevolve";

// @testing-library/dom is not installed, so drive the rendered output with
// native DOM APIs. This keeps interaction coverage without new dependencies.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function mount() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(<AutoEvolveWebsite />);
  });
  return container;
}

function text() {
  return document.body.textContent ?? "";
}

function click(el: Element | null | undefined) {
  expect(el).not.toBeNull();
  expect(el).not.toBeUndefined();
  act(() => {
    (el as HTMLElement).click();
  });
}

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  root = null;
  container?.remove();
  container = null;
  document.body.innerHTML = "";
  window.history.replaceState({}, "", "/");
});

describe("AutoEvolve homepage interactions", () => {
  it("presents the founder-led narrative and conversion actions", () => {
    mount();
    const h1 = document.querySelector("main h1");
    expect(h1?.textContent).toMatch(/Find the right customers/);
    expect(h1?.textContent).toMatch(/Start better conversations/);
    expect(document.querySelector('.hero-actions a[href="#workspace"]')?.textContent).toMatch(
      /Explore product/,
    );
    expect(document.querySelector(".specimen-frame img")?.getAttribute("src")).toContain("home.webp");
    expect(document.querySelector(".specimen-frame picture source")?.getAttribute("srcset")).toContain("home-mobile.webp");
    expect(text()).toMatch(/Product preview, sample data/);
    // No decorative live-status indicators may remain in the marketing UI.
    expect(document.querySelector(".status-dot")).toBeNull();
    expect(document.querySelector(".preview-chrome")).toBeNull();
    expect(document.querySelector(".hero-note")).toBeNull();
    expect(document.querySelector(".hero-copy .marketing-eyebrow span")).toBeNull();
    expect(text()).not.toMatch(/One connected view/);
  });

  it("keeps the Home expansion control outside the product image", () => {
    mount();
    expect(document.querySelector(".specimen-frame .specimen-expand")).toBeNull();
    const expand = document.querySelector(".specimen-caption .specimen-expand");
    expect(expand?.textContent).toContain("Open full size");
    expect(expand?.getAttribute("aria-label")).toBe("Open the Home view full size");
    expect(document.querySelector('.specimen-caption a[href="#workspace"]')).not.toBeNull();
    click(expand);
    expect(document.querySelector('[role="dialog"] img')).not.toBeNull();
  });

  it("lets visitors inspect evidence, preparation and authorization without triggering a live action", () => {
    mount();
    const group = document.querySelector('[aria-label="Founder control preview"]');
    const buttons = Array.from(group?.querySelectorAll("button") ?? []);
    expect(buttons.map((button) => button.textContent)).toEqual(["Evidence", "Preparation", "Authorization"]);
    expect(buttons[2]?.getAttribute("aria-pressed")).toBe("true");
    click(buttons[0]);
    expect(buttons[0]?.getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelector(".control-image img")?.getAttribute("src")).toContain("research-evidence.webp");
    click(buttons[1]);
    expect(document.querySelector(".control-image img")?.getAttribute("src")).toContain("outreach-message.webp");
    click(buttons[2]);
    expect(document.querySelector(".control-image img")?.getAttribute("src")).toContain("workflow-governance.webp");
    expect(document.querySelector(".control-visual figcaption")?.textContent).toContain("Sample data");
  });

  it("keeps every in-page navigation target reachable", () => {
    mount();
    for (const id of ["pipeline", "workspace", "record", "faq"]) {
      expect(document.querySelector(`nav a[href="#${id}"]`)).not.toBeNull();
      expect(document.getElementById(id)).not.toBeNull();
    }
    expect(document.getElementById("use-cases")).not.toBeNull();
    expect(document.getElementById("evaluate")).not.toBeNull();
    expect(document.getElementById("problem")).not.toBeNull();
    expect(document.getElementById("main")).not.toBeNull();
    expect(document.querySelector('a.skip-link[href="#main"]')).not.toBeNull();
  });

  it("uses the actual logo artwork and tracks the active section", () => {
    mount();
    expect(document.querySelector(".brand-wordmark")?.getAttribute("src")).toBe("/brand/autoevolve-light.png");
    expect(document.querySelector(".brand-wordmark")?.getAttribute("alt")).toBe("AutoEvolve");

    const pipeline = document.querySelector('.desktop-nav a[href="#pipeline"]');
    expect(pipeline?.getAttribute("data-active")).toBe("false");
    expect(pipeline?.getAttribute("aria-current")).toBeNull();

    click(pipeline);
    expect(pipeline?.getAttribute("data-active")).toBe("true");
    expect(pipeline?.getAttribute("aria-current")).toBe("location");

    const workspace = document.querySelector(".product-nav-toggle");
    click(workspace);
    click(document.querySelector('#product-navigation a[href="#workspace"]'));
    expect(workspace?.getAttribute("data-active")).toBe("true");
    expect(pipeline?.getAttribute("data-active")).toBe("false");
  });

  it("opens a product-styled mobile panel and closes it with Escape", () => {
    mount();
    expect(document.getElementById("mobile-navigation")).toBeNull();
    const toggle = document.querySelector(".mobile-menu");
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    click(toggle);

    const panel = document.getElementById("mobile-navigation");
    expect(panel).not.toBeNull();
    expect(toggle?.getAttribute("aria-expanded")).toBe("true");
    const links = panel?.querySelectorAll("a") ?? [];
    expect(links.length).toBe(9);
    expect(panel?.querySelector('a[href="/signup"]')).not.toBeNull();
    // Icon + label rows, like the workspace's navigation list.
    expect(panel?.querySelectorAll("a svg").length).toBeGreaterThanOrEqual(5);

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.getElementById("mobile-navigation")).toBeNull();
  });

  it("makes the skip link and mobile section destinations programmatically focusable", () => {
    mount();
    for (const id of ["main", "pipeline", "record", "faq"]) {
      expect(document.getElementById(id)?.getAttribute("tabindex")).toBe("-1");
    }
    expect(document.querySelector('a.skip-link[href="#main"]')).not.toBeNull();
  });

  it("restores focus to the mobile navigation trigger on Escape", () => {
    mount();
    const toggle = document.querySelector<HTMLButtonElement>(".mobile-menu")!;
    click(toggle);
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.activeElement).toBe(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("consolidates the journey into a single four-view gallery and retains legacy anchors", () => {
    mount();
    expect(text()).toMatch(/From your ideal customer to your next sales conversation/);
    expect(document.querySelectorAll(".product-tabs [role=tab]")).toHaveLength(4);
    expect(document.querySelector(".transition-steps")).toBeNull();
    expect(document.querySelector(".benefit-strip")).toBeNull();
    expect(document.querySelector(".stage-list")).toBeNull();
    expect(document.querySelector(".start-section")).toBeNull();
    expect(document.querySelector(".final-cta#evaluate")).not.toBeNull();
    expect(document.querySelectorAll(".feature-card")).toHaveLength(2);
    expect(text()).toMatch(/You stay in control/);
  });

  it("opens the product disclosure and activates the corresponding real gallery view", () => {
    mount();
    const toggle = document.querySelector(".product-nav-toggle") as HTMLButtonElement;
    click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    const links = document.querySelectorAll("#product-navigation a");
    expect(links).toHaveLength(4);
    click(links[2]);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.getElementById("tab-2")?.getAttribute("aria-selected")).toBe("true");
    expect(document.querySelector('[role="tabpanel"] img')?.getAttribute("src")).toContain("outreach");
    click(toggle);
    act(() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });

  it("connects the consolidated gallery and mobile product links to existing views", () => {
    mount();
    click(document.querySelector("#tab-3"));
    expect(document.getElementById("tab-3")?.getAttribute("aria-selected")).toBe("true");
    click(document.querySelector(".mobile-menu"));
    click(document.querySelectorAll(".mobile-product-links a")[1]);
    expect(document.getElementById("mobile-navigation")).toBeNull();
    expect(document.getElementById("tab-1")?.getAttribute("aria-selected")).toBe("true");
  });

  it("provides real contextual CTAs without replacing product previews", () => {
    mount();
    for (let index = 0; index < 4; index++) {
      click(document.getElementById(`tab-${index}`));
      const panel = document.getElementById("product-panel");
      expect(panel?.querySelector('.product-action[href="/signup"]')?.textContent).toContain("Start free");
      expect(panel?.querySelector(".visual-kicker svg")).not.toBeNull();
      expect(panel?.querySelector(".workspace-specimen img")).not.toBeNull();
    }
    const editorial = document.querySelectorAll(".feature-copy .product-action");
    expect(editorial).toHaveLength(2);
    click(editorial[0]);
    expect(document.getElementById("tab-1")?.getAttribute("aria-selected")).toBe("true");
    click(editorial[1]);
    expect(document.getElementById("tab-0")?.getAttribute("aria-selected")).toBe("true");
    click(document.querySelector(".control-action"));
    expect(document.getElementById("tab-3")?.getAttribute("aria-selected")).toBe("true");
  });

  it("switches product tabs with pointer and keyboard and keeps alt text meaningful", () => {
    mount();
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    expect(tabs).toHaveLength(4);

    click(document.querySelector('[role="tab"]'));
    expect(document.querySelector('[role="tabpanel"]')?.textContent).toMatch(/Choose your target accounts/);
    const commercialImg = document.querySelector('[role="tabpanel"] img');
    expect(commercialImg?.getAttribute("src")).toContain("commercial");
    expect(commercialImg?.getAttribute("alt")).toMatch(/Commercial workspace/i);

    const commercialTab = [...document.querySelectorAll('[role="tab"]')].find((t) =>
      t.textContent?.includes("Commercial"),
    );
    act(() => {
      commercialTab?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
      );
    });
    const companiesTab = [...document.querySelectorAll('[role="tab"]')].find((t) =>
      t.textContent?.includes("Companies"),
    );
    expect(companiesTab?.getAttribute("aria-selected")).toBe("true");
    const companiesImg = document.querySelector('[role="tabpanel"] img');
    expect(companiesImg?.getAttribute("src")).toContain("research-evidence");
  });

  it("shows distinct source-rendered product details and mobile assets in every gallery view", () => {
    mount();
    const expected = ["commercial-icp", "research-evidence", "outreach-message", "workflow-proposal"];
    expected.forEach((asset, index) => {
      click(document.getElementById(`tab-${index}`));
      const panel = document.getElementById("product-panel");
      expect(panel?.querySelector("picture img")?.getAttribute("src")).toContain(asset);
      expect(panel?.querySelector("picture source")?.getAttribute("srcset")).toContain(`${asset}-mobile`);
      expect(panel?.querySelector("figcaption")?.textContent).toContain("Sample data");
    });
  });

  it("lets visitors inspect the real shortlist without adding a fifth gallery tab", () => {
    mount();
    const group = document.querySelector('[aria-label="Commercial preview"]');
    const buttons = group?.querySelectorAll("button");
    expect(buttons?.[0]?.getAttribute("aria-pressed")).toBe("true");
    click(buttons?.[1]);
    expect(buttons?.[1]?.getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelector('[role="tabpanel"] img')?.getAttribute("src")).toContain("commercial-selection");
    expect(document.querySelector('[role="tabpanel"] h3')?.textContent).toContain("five priorities");
    expect(document.querySelectorAll('.product-tabs [role="tab"]')).toHaveLength(4);
    click(buttons?.[0]);
    expect(document.querySelector('[role="tabpanel"] img')?.getAttribute("src")).toContain("commercial-icp");
  });

  it("switches between draft review and the recorded reply inbox without adding another main tab", () => {
    mount();
    click(document.getElementById("tab-2"));
    const group = document.querySelector('[aria-label="Communication preview"]');
    const buttons = group?.querySelectorAll("button");
    expect(buttons?.[0]?.getAttribute("aria-pressed")).toBe("true");
    click(buttons?.[1]);
    expect(buttons?.[1]?.getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelector('[role="tabpanel"] img')?.getAttribute("src")).toContain("outreach-replies");
    expect(document.querySelector('[role="tabpanel"] h3')?.textContent).toContain("Turn a reply");
    expect(document.querySelectorAll('.product-tabs [role="tab"]')).toHaveLength(4);
    click(buttons?.[0]);
    expect(document.querySelector('[role="tabpanel"] img')?.getAttribute("src")).toContain("outreach-message");
  });

  it("shows benchmark and outcome examples with distinct sample-data captions and real assets", () => {
    mount();
    const group = document.querySelector('[aria-label="Score preview"]');
    const buttons = group?.querySelectorAll("button");
    const score = document.querySelectorAll(".feature-card")[1];
    expect(score?.querySelector("img")?.getAttribute("src")).toContain("commercial-range");
    click(buttons?.[1]);
    expect(score?.querySelector("img")?.getAttribute("src")).toContain("commercial-outcomes");
    expect(score?.querySelector("figcaption")?.textContent).toMatch(/not guaranteed results.*Sample data/);
    expect(score?.querySelector("picture source")?.getAttribute("srcset")).toContain("commercial-outcomes-mobile");
    click(buttons?.[0]);
    expect(score?.querySelector("img")?.getAttribute("src")).toContain("commercial-range");
    expect(document.querySelectorAll(".feature-card")).toHaveLength(2);
  });

  it("opens the selected full-size product view with accurate image dimensions", () => {
    mount();
    click(document.getElementById("tab-1"));
    click(document.querySelector("#product-panel .workspace-expand"));
    const image = document.querySelector('[role="dialog"] img');
    expect(image?.getAttribute("src")).toContain("companies-evidence-full");
    expect(image?.getAttribute("width")).toBe("1440");
    expect(image?.getAttribute("height")).toBe("1234");
    expect(image?.getAttribute("alt")).toContain("research drawer");
  });

  it("opens the request-demo dialog from the deep link", () => {
    window.history.replaceState({}, "", "/?demo=1");
    mount();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toMatch(/Demo booking is not connected yet/);
  });

  it("uses real signup links and retains the old demo link without collecting personal data", () => {
    mount();
    expect(document.querySelector('.nav-demo[href="/signup"]')).not.toBeNull();
    expect(document.querySelector('.hero-actions a[href="/signup"]')).not.toBeNull();
    expect(document.querySelector('.final-cta a[href="/signup"]')).not.toBeNull();
    expect(text()).not.toMatch(/Request a demo/);
    expect(document.querySelector("form")).toBeNull();
  });

  it("handles a legacy demo link without implying submission", () => {
    window.history.replaceState({}, "", "/#book-demo");
    mount();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog?.textContent).toMatch(/No request has been submitted/);
    expect(dialog?.querySelector("form")).toBeNull();
    expect(dialog?.querySelector('a[href="/signup"]')).not.toBeNull();
    expect(dialog?.querySelector('a[href="#workspace"]')).not.toBeNull();
    expect(window.location.hash).toBe("");
  });

  it("states the actual communication and workflow execution boundaries", () => {
    mount();
    click(document.getElementById("tab-2"));
    expect(document.getElementById("product-panel")?.textContent).toContain("LinkedIn drafts are not sent by Outreach");
    expect(document.getElementById("product-panel")?.textContent).toContain("eligible approved email");
    click(document.getElementById("tab-3"));
    expect(document.getElementById("product-panel")?.textContent).toContain("Planning does not execute it");
    expect(document.getElementById("product-panel")?.textContent).toContain("generation provenance");
    expect(document.getElementById("record")?.textContent).toContain("a simulation is not a live send");
  });

  it("distinguishes measured performance, estimates and buyer verification", () => {
    mount();
    expect(document.querySelector(".feature-section")?.textContent).toContain("at least 10 recorded sends");
    expect(document.querySelector(".feature-section")?.textContent).toContain("not email verification");
    click(document.querySelector('[aria-label="Score preview"] button:nth-child(2)'));
    expect(document.querySelectorAll(".feature-card")[1]?.textContent).toContain("Meetings are not estimated");
    expect(document.querySelectorAll(".feature-card")[1]?.textContent).toContain("not guaranteed results");
  });

  it("lists the evidence-based FAQ without fabricated claims", () => {
    mount();
    expect(text()).toMatch(/What is AutoEvolve\?/);
    expect(text()).toMatch(/Which integrations are available\?/);
    expect(text()).toMatch(/Provider availability and configuration depend on your account/);
    expect(text()).not.toMatch(/one daily pipeline run|30 days of run history/i);
  });
});
