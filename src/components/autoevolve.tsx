import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Layers,
  ShieldCheck,
  Maximize2,
  Menu,
  Send,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import home from "@/assets/current/home.webp";
import homeMobile from "@/assets/current/home-mobile.webp";
import commercialFull from "@/assets/current/commercial-icp-full.webp";
import commercialDetail from "@/assets/current/commercial-icp.webp";
import commercialMobile from "@/assets/current/commercial-icp-mobile.webp";
import selectionDetail from "@/assets/current/commercial-selection.webp";
import selectionMobile from "@/assets/current/commercial-selection-mobile.webp";
import selectionFull from "@/assets/current/commercial-selection-full.webp";
import companiesFull from "@/assets/current/companies-evidence-full.webp";
import researchDetail from "@/assets/current/research-evidence.webp";
import researchMobile from "@/assets/current/research-evidence-mobile.webp";
import outreach from "@/assets/current/outreach-v2.webp";
import outreachDetail from "@/assets/current/outreach-message.webp";
import outreachMobile from "@/assets/current/outreach-message-mobile.webp";
import replies from "@/assets/current/replies.webp";
import replyDetail from "@/assets/current/outreach-replies.webp";
import replyMobile from "@/assets/current/outreach-replies-mobile.webp";
import workflows from "@/assets/current/workflows.webp";
import workflowDetail from "@/assets/current/workflow-proposal.webp";
import workflowMobile from "@/assets/current/workflow-proposal-mobile.webp";
import buyerDetail from "@/assets/current/research-buyer.webp";
import buyerMobile from "@/assets/current/research-buyer-mobile.webp";
import rangeDetail from "@/assets/current/commercial-range.webp";
import rangeMobile from "@/assets/current/commercial-range-mobile.webp";
import outcomesDetail from "@/assets/current/commercial-outcomes.webp";
import outcomesMobile from "@/assets/current/commercial-outcomes-mobile.webp";
import governanceDetail from "@/assets/current/workflow-governance.webp";
import governanceMobile from "@/assets/current/workflow-governance-mobile.webp";
import { founderPhoto } from "@/assets/photography/founder-photo";

type PreviewImage = { src: string; alt: string; width: number; height: number };
type ProductVisual = { detail: PreviewImage; mobile: PreviewImage; full: PreviewImage; caption: string };

const image = (src: string, alt: string, width: number, height: number): PreviewImage => ({ src, alt, width, height });
const productVisual = (detail: PreviewImage, mobile: PreviewImage, full: PreviewImage, caption: string): ProductVisual => ({ detail, mobile, full, caption });

const commercialVisual = productVisual(
  image(commercialDetail, "Expanded Commercial workspace ICP profile showing company criteria, geographic fit and exclusions", 718, 573),
  image(commercialMobile, "Mobile Commercial ICP profile with editable criteria and exclusions", 328, 719),
  image(commercialFull, "AutoEvolve Commercial workspace with the expanded ICP profile and selection tabs", 1440, 1128),
  "Commercial · Define targeting criteria, then narrow the account list.",
);
const selectionVisual = productVisual(
  image(selectionDetail, "Priority-account selection with ranked-candidate count, three selection passes and two of five sample accounts selected", 940, 611),
  image(selectionMobile, "Mobile priority selection indicator with two of five sample accounts selected", 294, 134),
  image(selectionFull, "Commercial workspace with ranked candidate selection and the five-account shortlist", 1440, 1446),
  "Commercial · Evaluate ranked candidates and select five priority accounts.",
);
const researchVisual = productVisual(
  image(researchDetail, "Company research evidence with website and directory findings", 531, 504),
  image(researchMobile, "Mobile company research view with website and directory findings", 361, 486),
  image(companiesFull, "AutoEvolve Companies workspace with the selected company research drawer", 1440, 1234),
  "Research · Source checks are evidence, not a guarantee of company fit.",
);
const outreachVisual = productVisual(
  image(outreachDetail, "AutoEvolve message review with selected outreach draft, recipient context and approval action", 904, 534),
  image(outreachMobile, "Mobile outreach message and approval controls", 356, 605),
  image(outreach, "AutoEvolve Outreach workspace with message queue and selected draft", 1440, 900),
  "Outreach · Approval and confirmed email sending are separate actions.",
);
const replyVisual = productVisual(
  image(replyDetail, "Selected inbound email with original message and contact context", 904, 534),
  image(replyMobile, "Mobile selected inbound email and response controls", 356, 619),
  image(replies, "AutoEvolve Replies workspace with inbound message queue and contact context", 1440, 900),
  "Replies · Review the original inbound email; eligible reply drafts open in Outreach.",
);
const workflowVisual = productVisual(
  image(workflowDetail, "Validation plan summary showing the proposed problem, channel, success threshold and operating limits", 852, 289),
  image(workflowMobile, "Mobile validation plan summary with the proposed problem, success threshold and limits", 358, 407),
  image(workflows, "AutoEvolve Workflows workspace with the validation lifecycle and stored proposal", 1440, 900),
  "Workflows · A saved proposal is not an executed experiment.",
);
const buyerVisual = productVisual(
  image(buyerDetail, "Recommended buyer with role, supporting evidence and missing budget and email verification information", 754, 336),
  image(buyerMobile, "Mobile primary contact recommendation with supporting evidence and missing information", 324, 514),
  image(buyerDetail, "Recommended buyer and the evidence behind the contact mapping", 754, 336),
  "Contact mapping · Buyer fit does not establish email verification or buying intent.",
);
const rangeVisual = productVisual(
  image(rangeDetail, "Cold reply benchmark range of 2–5 percent and recorded sample reply rate of 4.8 percent", 560, 225),
  image(rangeMobile, "Mobile cold reply benchmark range and recorded performance marker", 328, 217),
  image(rangeDetail, "Benchmark band and sample recorded reply-rate marker", 560, 225),
  "Scores · External benchmark range vs. recorded sample performance. Sources and coverage are available in Commercial.",
);
const outcomesVisual = productVisual(
  image(outcomesDetail, "Expected outreach outcomes for 100 planned sends, estimated 2–5 replies, meetings not estimated", 1134, 220),
  image(outcomesMobile, "Mobile expected outreach journey from planned sends to estimated replies; meetings not estimated", 328, 548),
  image(outcomesDetail, "Sample planned outreach and estimated replies; no meeting benchmark available", 1134, 220),
  "Scores · Estimated replies, not guaranteed results. Meetings are not estimated.",
);
const governanceVisual = productVisual(
  image(governanceDetail, "Governance review with resolved simulation action, effective execution limits and approval not recorded", 802, 310),
  image(governanceMobile, "Mobile governance review showing resolved action and operating limits", 324, 473),
  image(governanceDetail, "Resolved execution scope and approval status", 802, 310),
  "Governance · Sample simulation scope and limits; approval is not recorded.",
);

const screens = [
  {
    name: "Commercial",
    stages: "01 / Define",
    title: "Choose your target accounts.",
    description: "Define a buyer hypothesis, review ranked companies and choose your priorities.",
    points: ["Define and refine your ideal customer profile", "Review a ranked run of up to 50 candidates", "Confirm five priority accounts after selection"],
    visual: commercialVisual,
  },
  {
    name: "Companies",
    stages: "02 / Discover",
    title: "Research companies and identify buyers.",
    description: "Inspect company sources before choosing the people to approach.",
    points: ["Inspect website and directory findings", "Review primary and backup buyer recommendations", "Separate source evidence from fit and verification"],
    visual: researchVisual,
  },
  {
    name: "Outreach",
    stages: "03 / Connect",
    title: "Review outreach before sending.",
    description: "Prepare messages from recorded context. Review the draft before choosing to send.",
    points: ["Review email and LinkedIn drafts", "Send only eligible approved email via Outreach", "LinkedIn drafts are not sent by Outreach"],
    visual: outreachVisual,
  },
  {
    name: "Workflows",
    stages: "04 / Learn",
    title: "Test your commercial hypothesis.",
    description: "Generate a validation proposal from company context. Planning does not execute it.",
    points: ["Inspect the hypothesis and success threshold", "Review evidence, unknowns and generation provenance", "Validate, approve and run as separate steps"],
    visual: workflowVisual,
  },
];
const selectionStory = {
  title: "Narrow your market to five priorities.",
  description: "Review candidates across urgent pain, budget and your competitive edge.",
  points: ["Compare ranked companies and supporting reasons", "Make five picks per selection pass", "Review and lock the weighted five-account shortlist"],
  visual: selectionVisual,
};
const replyStory = {
  title: "Turn a reply into the next conversation.",
  description: "Read the original message in context and prepare your next response.",
  points: ["Keep the original inbound message visible", "Draft a reply when the latest inbound is eligible", "Offer meeting times for eligible contacts"],
  visual: replyVisual,
};

/** Real responsive product crops; no simulated product UI or external image request. */
function ProductPicture({ visual }: { visual: ProductVisual }) {
  return (
    <picture className="product-picture">
      <source media="(max-width: 760px)" srcSet={visual.mobile.src} width={visual.mobile.width} height={visual.mobile.height} />
      <img src={visual.detail.src} alt={visual.detail.alt} width={visual.detail.width} height={visual.detail.height} loading="lazy" decoding="async" />
    </picture>
  );
}

const nav = [
  { label: "Product", id: "workspace", icon: Layers },
  { label: "How it works", id: "pipeline", icon: Workflow },
  { label: "Why AutoEvolve", id: "record", icon: ShieldCheck },
  { label: "FAQ", id: "faq", icon: Target },
];
const productLinks = [
  { title: "Commercial", description: "Define your market and ideal customer.", icon: Target, tab: 0 },
  { title: "Research & Contacts", description: "Find companies and the right people.", icon: Users, tab: 1 },
  { title: "Outreach & Replies", description: "Prepare outreach and manage conversations.", icon: Send, tab: 2 },
  { title: "Workflows & Scores", description: "Validate your approach and review results.", icon: Workflow, tab: 3 },
];
const featureDetails = [
  {
    name: "Buyer mapping",
    icon: Users,
    kind: "buyer",
    title: "Know why a contact is recommended.",
    description: "Review role fit, supporting reasons and missing information. A buyer recommendation is not email verification.",
    visual: buyerVisual,
    tab: 1,
    link: "Explore research & contacts",
  },
  {
    name: "Scores & benchmarks",
    icon: Target,
    kind: "scores",
    title: "Put your reply rate in context.",
    description: "Compare recorded reply rates with external ranges when available. A comparison needs at least 10 recorded sends; estimates are not results.",
    visual: rangeVisual,
    tab: 0,
    link: "Explore Commercial",
  },
];

const faqs = [
  ["What is AutoEvolve?", "A founder-led outbound workspace for defining your market, researching companies, mapping buyers, preparing outreach and learning from results."],
  ["How is this different from an AI SDR?", "AutoEvolve helps you inspect research and prepare drafts. Approval does not send an email; eligible email sending and governed workflow runs are separate actions."],
  ["What does the free workspace include?", "The free workspace includes company planning, buyer mapping, draft review and limited simulations. Live email sending, replies, meetings and paid enrichment require eligible full access. Some actions also need a connected provider."],
  ["What does AI handle, and what needs approval?", "AI can assist with outreach drafts and validation plans. Saved plans expose generation provenance, including model route and prompt version when returned. Generation does not execute a plan. Validation, approval and running are separate steps."],
  ["Which integrations are available?", "Provider availability and configuration depend on your account. Check Integrations in your workspace for the available options."],
  ["How do I get started?", "Choose Start free, create your account with your company name and email, and confirm your email. Then set up your company context and ideal customer in your workspace."],
];

export function Logo({ href = "#top", dark = false }: { href?: string; dark?: boolean }) {
  return (
    <a href={href} className="brand-logo" aria-label="AutoEvolve home">
      <img
        className="brand-wordmark"
        src={dark ? "/brand/autoevolve-dark.png" : "/brand/autoevolve-light.png"}
        alt="AutoEvolve"
      />
    </a>
  );
}

export function AutoEvolveWebsite() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const productButtonRef = useRef<HTMLButtonElement>(null);
  const productNavRef = useRef<HTMLDivElement>(null);
  const productNavigationFrame = useRef<number | null>(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const [imageOpen, setImageOpen] = useState<PreviewImage | null>(null);
  const [outreachView, setOutreachView] = useState<"draft" | "reply">("draft");
  const [commercialView, setCommercialView] = useState<"criteria" | "selection">("criteria");
  const [controlStage, setControlStage] = useState(2);
  const [scoreView, setScoreView] = useState<"range" | "outcomes">("range");
  const imageTriggerRef = useRef<HTMLElement | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const screen = screens[activeScreen] ?? screens[0]!;
  const ProductIcon = productLinks[activeScreen]?.icon ?? Target;
  const story = activeScreen === 0 && commercialView === "selection" ? selectionStory : activeScreen === 2 && outreachView === "reply" ? replyStory : screen;
  const controlViews = [
    { label: "Evidence", visual: researchVisual },
    { label: "Preparation", visual: outreachVisual },
    { label: "Authorization", visual: governanceVisual },
  ];
  const controlVisual = controlViews[controlStage]!.visual;
  function openImage(preview: PreviewImage) {
    imageTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setImageOpen(preview);
  }
  function openVisual(visual: ProductVisual) {
    openImage(window.matchMedia?.("(max-width: 760px)").matches ? visual.mobile : visual.full);
  }
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("demo") !== "1" && window.location.hash !== "#book-demo") return;
    setDemoOpen(true);
    setMenuOpen(false);
    params.delete("demo");
    const search = params.toString();
    const hash = window.location.hash === "#book-demo" ? "" : window.location.hash;
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${search ? `?${search}` : ""}${hash}`,
    );
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    mobileNavRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!productOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !productNavRef.current?.contains(event.target)) setProductOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductOpen(false);
        productButtonRef.current?.focus();
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && !productNavRef.current?.contains(event.target)) setProductOpen(false);
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [productOpen]);

  useEffect(() => {
    const media = window.matchMedia?.("(max-width: 980px)");
    const onViewportChange = () => {
      setMenuOpen(false);
      setProductOpen(false);
    };
    media?.addEventListener?.("change", onViewportChange);
    return () => {
      media?.removeEventListener?.("change", onViewportChange);
      if (productNavigationFrame.current !== null) cancelAnimationFrame(productNavigationFrame.current);
    };
  }, []);

  function selectProduct(index: number) {
    setActiveScreen(index);
    setActiveSection("workspace");
    setProductOpen(false);
    setMenuOpen(false);
    if (productNavigationFrame.current !== null) cancelAnimationFrame(productNavigationFrame.current);
    productNavigationFrame.current = requestAnimationFrame(() => {
      productNavigationFrame.current = null;
      document.getElementById("workspace")?.scrollIntoView?.({ block: "start" });
      document.getElementById(`tab-${index}`)?.focus({ preventScroll: true });
    });
  }

  // Highlight the section in view, the way the workspace highlights the
  // active view in its own navigation.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === "hero" ? "" : id === "product-panel" ? "workspace" : id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    const hero = document.getElementById("hero");
    if (hero) observer.observe(hero);
    for (const item of nav) {
      const section = document.getElementById(item.id === "workspace" ? "product-panel" : item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="marketing-v2">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <div className="container nav-inner">
          <Logo />
          <nav aria-label="Main navigation" className="desktop-nav">
            <div className="product-nav" ref={(node) => { productNavRef.current = node; }}>
              <button type="button" className="product-nav-toggle" ref={(node) => { productButtonRef.current = node; }}
                aria-expanded={productOpen} aria-controls="product-navigation"
                data-active={activeSection === "workspace"}
                aria-current={activeSection === "workspace" ? "location" : undefined}
                onClick={() => setProductOpen((open) => !open)}>
                Product <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="product-nav-panel" id="product-navigation" hidden={!productOpen}>
                {productLinks.map(({ title, description, icon: Icon, tab }) => (
                  <a key={title} href="#workspace" onClick={() => selectProduct(tab)}>
                    <span className="product-nav-icon"><Icon size={19} aria-hidden="true" /></span>
                    <span><strong>{title}</strong><small>{description}</small></span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            {nav.filter((item) => item.id !== "workspace").map((item) => {
              const active = activeSection === item.id;
              return (
                <a href={`#${item.id}`} key={item.id} data-active={active}
                  aria-current={active ? "location" : undefined} onClick={() => setActiveSection(item.id)}>
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="nav-actions">
            <a className="nav-signin" href="/signin">
              Sign in
            </a>
            <Button variant="brand" className="nav-demo" asChild>
              <a href="/signup">Start free <ArrowRight /></a>
            </Button>
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => { setProductOpen(false); setMenuOpen(!menuOpen); }}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav
            className="mobile-nav"
            id="mobile-navigation"
            ref={(node) => { mobileNavRef.current = node; }}
            tabIndex={-1}
            aria-label="Mobile navigation"
          >
            <div className="mobile-product-links" role="group" aria-label="Product views">
              <p>Product</p>
              {productLinks.map(({ title, icon: Icon, tab }) => (
                <a key={title} href="#workspace" onClick={() => selectProduct(tab)}>
                  <Icon size={18} aria-hidden="true" />{title}<ChevronRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
            {nav.filter((item) => item.id !== "workspace").map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  href={`#${item.id}`}
                  key={item.id}
                  data-active={active}
                  aria-current={active ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMenuOpen(false);
                    // The selected link unmounts with the menu; restore focus at its destination.
                    requestAnimationFrame(() => document.getElementById(item.id)?.focus({ preventScroll: true }));
                  }}
                >
                  <item.icon size={18} aria-hidden="true" />
                  {item.label}
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              );
            })}
            <a className="mobile-demo" href="/signup">
              Start free <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="mobile-signin" href="/signin">
              Sign in <ChevronRight size={16} aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero-main">
              <div className="hero-copy">
                <p className="marketing-eyebrow">The commercial workspace for founders</p>
                <h1 id="hero-title" className="display">
                  Find the right customers.<br /> <span>Start better conversations.</span>
                </h1>
                <p className="hero-lead">
                  Define your ideal customer, research companies and prepare outreach you can review before sending. Create your free account to get started.
                </p>
                <div className="hero-actions">
                  <Button variant="brand" asChild>
                    <a href="/signup">
                      Start free <ArrowRight />
                    </a>
                  </Button>
                  <Button variant="heroOutline" asChild>
                    <a href="#workspace" onClick={() => selectProduct(activeScreen)}>
                      Explore product <ArrowRight />
                    </a>
                  </Button>
                </div>
              </div>
              <div className="hero-product-stage">
                <figure className="specimen">
                  <div className="specimen-frame">
                    <picture>
                      <source media="(max-width: 600px)" srcSet={homeMobile} width={390} height={844} />
                      <img
                        src={home}
                        alt="AutoEvolve Home workspace with next action, outbound overview and workflow progress"
                        width={1440}
                        height={900}
                        fetchPriority="high"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <figcaption className="specimen-caption">
                    <span>Home · Product preview, sample data</span>
                    <div className="specimen-actions">
                      <a href="#workspace">Explore product views</a>
                      <Button
                        variant="heroOutline"
                        className="specimen-expand"
                        title="Open the Home view full size"
                        aria-label="Open the Home view full size"
                        onClick={() => openImage(window.matchMedia?.("(max-width: 600px)").matches ? image(homeMobile, "AutoEvolve Home, mobile workspace with next action and outbound metrics", 390, 844) : image(home, "AutoEvolve Home workspace with next action and outbound metrics", 1440, 900))}
                      >
                        <Maximize2 size={16} aria-hidden="true" /> Open full size
                      </Button>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section product-section" aria-labelledby="workspace-title">
          <div className="container">
            <div className="section-head" id="pipeline" tabIndex={-1}><span id="problem" className="anchor-alias" aria-hidden="true" />
              <h2 id="workspace-title" className="section-title">
                From your ideal customer to your next sales conversation.
              </h2>
              <p className="section-intro">
                Explore the four steps of your outbound workflow, from targeting to testing your approach.
              </p>
            </div>
            <div className="product-tabs" id="workspace" role="tablist" aria-label="Product views">
              {screens.map((item, index) => (
                <Button
                  variant="productTab"
                  key={item.name}
                  role="tab"
                  id={`tab-${index}`}
                  aria-selected={activeScreen === index}
                  aria-controls="product-panel"
                  data-active={activeScreen === index}
                  onClick={() => setActiveScreen(index)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowRight" ||
                      event.key === "ArrowLeft" ||
                      event.key === "Home" ||
                      event.key === "End"
                    ) {
                      event.preventDefault();
                      let next = index;
                      if (event.key === "ArrowRight") next = (index + 1) % screens.length;
                      else if (event.key === "ArrowLeft")
                        next = (index + screens.length - 1) % screens.length;
                      else if (event.key === "Home") next = 0;
                      else next = screens.length - 1;
                      setActiveScreen(next);
                      document.getElementById(`tab-${next}`)?.focus();
                    }
                  }}
                  tabIndex={activeScreen === index ? 0 : -1}
                >
                  {item.name}
                </Button>
              ))}
            </div>
            <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${activeScreen}`}>
              <div className="workspace-detail">
                <p className="stage-map visual-kicker"><ProductIcon size={20} aria-hidden="true" />{screen.stages}</p>
                <h3 key={story.title} className="story-enter">{story.title}</h3>
                <p key={story.description} className="story-enter">{story.description}</p>
                <Button variant="brand" className="product-action" asChild>
                  <a href="/signup">Start free <ArrowRight size={16} aria-hidden="true" /></a>
                </Button>
                {activeScreen === 0 && (
                  <div className="preview-options" role="group" aria-label="Commercial preview">
                    <button type="button" aria-pressed={commercialView === "criteria"} onClick={() => setCommercialView("criteria")}>ICP criteria</button>
                    <button type="button" aria-pressed={commercialView === "selection"} onClick={() => setCommercialView("selection")}>Priority accounts</button>
                  </div>
                )}
                {activeScreen === 2 && (
                  <div className="preview-options" role="group" aria-label="Communication preview">
                    <button type="button" aria-pressed={outreachView === "draft"} onClick={() => setOutreachView("draft")}>Draft review</button>
                    <button type="button" aria-pressed={outreachView === "reply"} onClick={() => setOutreachView("reply")}>Reply inbox</button>
                  </div>
                )}
                <ul className="workspace-points">
                  {story.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
              <figure className="workspace-visual">
                <div className="workspace-specimen" data-view={screen.name.toLowerCase()}>
                  <ProductPicture key={story.visual.detail.src} visual={story.visual} />
                </div>
                <figcaption className="workspace-caption">
                  <span>{story.visual.caption}<small>Product preview · Sample data</small></span>
                  <Button variant="heroOutline" className="workspace-expand" onClick={() => openVisual(story.visual)}>
                    <Maximize2 aria-hidden="true" /> Open full size
                  </Button>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section feature-section" id="use-cases" aria-labelledby="use-cases-title">
          <div className="container">
            <div className="section-head"><h2 id="use-cases-title" className="section-title">Choose the right buyer. Measure the response.</h2><p className="section-intro">Review the evidence behind buyer recommendations and distinguish measured performance from estimates.</p></div>
            <div className="feature-grid">
              {featureDetails.map((item) => {
                const isScores = item.kind === "scores";
                const visual = isScores && scoreView === "outcomes" ? outcomesVisual : item.visual;
                return <article className="feature-card" key={item.name}>
                  <div className="feature-copy">
                    <p className="feature-label visual-kicker"><item.icon size={20} aria-hidden="true" />{item.name}</p><h3>{item.title}</h3><p>{item.description}</p>
                    {isScores && <div className="preview-options" role="group" aria-label="Score preview">
                      <button type="button" aria-pressed={scoreView === "range"} onClick={() => setScoreView("range")}>Market range</button>
                      <button type="button" aria-pressed={scoreView === "outcomes"} onClick={() => setScoreView("outcomes")}>Expected replies</button>
                    </div>}
                    <Button variant="heroOutline" className="feature-link product-action" asChild>
                      <a href="#workspace" onClick={() => selectProduct(item.tab)}>{item.link} <ArrowRight size={16} aria-hidden="true" /></a>
                    </Button>
                  </div>
                  <figure className="feature-figure">
                    <div className="feature-image" data-feature={item.kind}><ProductPicture key={visual.detail.src} visual={visual} /></div>
                    <figcaption className="feature-caption">
                      <span>{visual.caption} Sample data.</span>
                      <Button variant="heroOutline" className="workspace-expand" onClick={() => openVisual(visual)} aria-label={`Open ${item.name} full size`}><Maximize2 size={15} aria-hidden="true" /> Open full size</Button>
                    </figcaption>
                  </figure>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="section control-section" id="record" tabIndex={-1} aria-labelledby="record-title">
          <div className="container control-grid">
            <div className="control-copy"><p className="visual-kicker control-kicker"><ShieldCheck size={20} aria-hidden="true" />Founder control</p><h2 id="record-title" className="section-title">AI prepares the work.<br />You stay in control.</h2><p className="section-intro">AI assists with drafts and validation proposals. Review the available evidence and decide what to authorize.</p>
              <ul className="control-list"><li><div><strong>Know what is established</strong><p>Inspect source checks and missing information. Saved plans separate known facts, assumptions and unknowns.</p></div></li><li><div><strong>Choose when to communicate</strong><p>Approving a draft does not send it. Eligible approved email requires a separate send action.</p></div></li><li><div><strong>Review the execution boundary</strong><p>Review plan provenance and resolved limits. Validate, approve, then explicitly run; a simulation is not a live send.</p></div></li></ul>
              <Button variant="heroOutline" className="product-action control-action" asChild>
                <a href="#workspace" onClick={() => selectProduct(3)}>Explore validation plans <ArrowRight size={16} aria-hidden="true" /></a>
              </Button>
            </div>
            <figure className="control-visual">
              {founderPhoto ? <><img src={founderPhoto.src} alt={founderPhoto.alt} loading="lazy" decoding="async" className="founder-photo" /><figcaption>Photo by <a href={founderPhoto.source} target="_blank" rel="noreferrer">{founderPhoto.photographer} on Pexels</a></figcaption></> : <><div className="control-options" role="group" aria-label="Founder control preview">
                {controlViews.map((view, index) => <button key={view.label} type="button" aria-pressed={controlStage === index} onClick={() => setControlStage(index)}>{view.label}</button>)}
              </div>
              <div className="control-image"><ProductPicture key={controlVisual.detail.src} visual={controlVisual} /></div>
              <figcaption aria-live="polite">{controlVisual.caption} Sample data. <Button variant="heroOutline" className="control-expand" onClick={() => openVisual(controlVisual)}><Maximize2 size={16} aria-hidden="true" /> Open full size</Button></figcaption></>}
            </figure>
          </div>
        </section>

        <section className="section section--surface" id="faq" tabIndex={-1} aria-labelledby="faq-title">
          <div className="container faq-layout">
            <div>
              <h2 id="faq-title" className="section-title">
                Frequently asked questions
              </h2>
              <p className="section-intro">
                Account access, AI assistance and how to begin.
              </p>
            </div>
            <div className="faq-items">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="evaluate" aria-labelledby="cta-title">
          <div className="container cta-inner">
            <h2 id="cta-title">Start your own commercial workspace.</h2>
            <div className="cta-copy">
              <p>Create your free account, set up your company and define your first customer profile. Available actions and usage limits depend on your plan.</p>
              <div className="cta-actions">
                <Button variant="brand" asChild>
                  <a href="/signup">Create free account <ArrowRight /></a>
                </Button>
                <Button variant="heroOutline" asChild>
                  <a href="#workspace">Explore product</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Logo />
              <p>Your founder-led commercial workspace.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
              <a href="/signup">Start free</a>
              <a href="/signin">Sign in</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© 2026 AutoEvolve.</span>

          </div>
        </div>
      </footer>

      <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
        <DialogContent className="demo-dialog">
          <DialogTitle>Explore AutoEvolve</DialogTitle>
          <DialogDescription>
            Demo booking is not connected yet. Start with the product preview or create an account.
          </DialogDescription>
          <div className="booking-notice">
            <p>No request has been submitted. No personal information is collected here.</p>
          </div>
          <div className="hero-actions">
            <Button variant="brand" asChild>
              <a href="/signup">Start free <ArrowRight /></a>
            </Button>
            <Button variant="heroOutline" asChild>
              <a href="#workspace" onClick={() => setDemoOpen(false)}>Explore product</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog
        open={imageOpen !== null}
        onOpenChange={(open) => {
          if (!open) setImageOpen(null);
        }}
      >
        <DialogContent className="screenshot-dialog" onCloseAutoFocus={(event) => {
          if (imageTriggerRef.current?.isConnected) {
            event.preventDefault();
            imageTriggerRef.current.focus({ preventScroll: true });
          }
          imageTriggerRef.current = null;
        }}>
          <DialogTitle>Product view</DialogTitle>
          <DialogDescription>Source-rendered product preview with sample data.</DialogDescription>
          {imageOpen && (
            <img
              src={imageOpen.src}
              alt={imageOpen.alt}
              width={imageOpen.width}
              height={imageOpen.height}
              decoding="async"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
