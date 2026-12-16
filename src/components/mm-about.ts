import { css, html, LitElement, type SVGTemplateResult, svg } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { type CvDate, type CvLink, type CvSection, cv } from "../data/cv.js";
import { navigate } from "../utils/navigate.js";

const STRENGTHS_PATH = "/projects/head-in-the-clouds";
const SHOP_URL = "https://the-marush.tpopsite.com/";
const ESSAY_URL = "https://www.mahdalova-skop.cz/clanek/kontext-2025-12-21-ekonomie-pozornosti";

const GOOD_ENOUGH_PATH = "/projects/good-enough";
const AI_VIEW_PATH = "/projects/ai-view";
const TESTIMONIALS_PATH = "/testimonials";
const CONTACT_PATH = "/contact";

const DISINFO_MAP_URL =
  "https://miro.com/app/live-embed/uXjVIsF1GDA=/?embedMode=view_only_without_ui&moveToViewport=-29351,-5155,30188,13679&embedId=347989970334";
/* Shareable link: /about#disinformation-map opens the About page with the map viewer already open */
const MAP_HASH = "#disinformation-map";

/* Same order, gradients and icons as the homepage's pill buttons, plus GitHub */
const SOCIALS = [
  {
    label: "Instagram",
    cls: "instagram",
    href: "https://www.instagram.com/the.marush.eu/",
    icon: svg`<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>`,
  },
  {
    label: "LinkedIn",
    cls: "linkedin",
    href: "https://www.linkedin.com/in/marie-anna-mahdalov%C3%A1/",
    icon: svg`<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
  },
  {
    label: "GitHub",
    cls: "github",
    href: "https://github.com/TheMarush",
    icon: svg`<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>`,
  },
];

const ICONS: Record<string, SVGTemplateResult> = {
  learn: svg`<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z" /><path d="M12 6v13.5" />`,
  clear: svg`<path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" /><path d="M9.5 19h5" /><path d="M10.5 21.5h3" />`,
  build: svg`<rect x="4" y="14" width="7" height="7" rx="1" /><rect x="13" y="14" width="7" height="7" rx="1" /><rect x="8.5" y="4" width="7" height="7" rx="1" />`,
};

@customElement("mm-about")
export class MMAbout extends LitElement {
  private _observer?: IntersectionObserver;

  /* The Miro board only loads while the viewer is open, so visitors who never open it never contact Miro */
  @state() private _mapOpen = false;
  @state() private _linkCopied = false;
  @query("#map-dialog") private _mapDialog!: HTMLDialogElement | null;

  private _setHash(hash: string) {
    const { pathname, search } = window.location;
    history.replaceState(history.state, "", pathname + search + hash);
  }

  private _openMap = () => {
    const dialog = this._mapDialog;
    if (!dialog || dialog.open) return;
    this._mapOpen = true;
    dialog.showModal();
    if (window.location.hash !== MAP_HASH) this._setHash(MAP_HASH);
  };

  private _closeMap = () => this._mapDialog?.close();

  private _onMapClosed = () => {
    this._mapOpen = false;
    this._linkCopied = false;
    if (window.location.hash === MAP_HASH) this._setHash("");
  };

  private _copyMapLink = async () => {
    const url = `${window.location.origin}/about${MAP_HASH}`;
    try {
      await navigator.clipboard.writeText(url);
      this._linkCopied = true;
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  /* Open or close the viewer to match the URL (shared link, back/forward, edited hash) */
  private _syncMapWithUrl = () => {
    const onAbout = window.location.pathname.replace(/\/$/, "") === "/about";
    const wanted = onAbout && window.location.hash === MAP_HASH;
    if (wanted) this._openMap();
    else if (this._mapDialog?.open) this._closeMap();
  };

  /* Clicks on the backdrop land on the dialog itself */
  private _onDialogClick = (e: MouseEvent) => {
    if (e.target === this._mapDialog) this._closeMap();
  };

  /* Keep ctrl/cmd/shift/middle-click working as normal links (new tab etc.) */
  private _onLinkClick = (e: MouseEvent, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  };

  /* Every page is mounted at once and the router keeps the scroll position, so open About at its headline */
  private _wasActive = false;
  private _onRoute = () => {
    const active = window.location.pathname.replace(/\/$/, "") === "/about";
    if (active && !this._wasActive) window.scrollTo({ top: 0, behavior: "instant" });
    this._wasActive = active;
    this._syncMapWithUrl();
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("popstate", this._onRoute);
    window.addEventListener("hashchange", this._syncMapWithUrl);
    this._onRoute();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("popstate", this._onRoute);
    window.removeEventListener("hashchange", this._syncMapWithUrl);
    this._observer?.disconnect();
  }

  firstUpdated() {
    this._syncMapWithUrl();
    const items = this.renderRoot.querySelectorAll(".reveal");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      for (const el of items) el.classList.add("in");
      return;
    }
    this._observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          this._observer?.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of items) this._observer.observe(el);
  }

  private _icon(name: keyof typeof ICONS) {
    return html`
      <span class="card-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          ${ICONS[name]}
        </svg>
      </span>
    `;
  }

  private _date(d: CvDate) {
    return d.datetime ? html`<time datetime=${d.datetime}>${d.text}</time>` : d.text;
  }

  /* Wrap each linked name in the text; everything else stays plain */
  private _linked(text: string, links: CvLink[] = []) {
    if (!links.length) return text;
    const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(${links.map((l) => escapeRe(l.text)).join("|")})`);
    return text.split(pattern).map((part) => {
      const link = links.find((l) => l.text === part);
      if (!link) return part;
      return link.url.startsWith("/")
        ? html`<a href=${link.url} @click=${(e: MouseEvent) => this._onLinkClick(e, link.url)}>${part}</a>`
        : html`<a href=${link.url} target="_blank" rel="noopener noreferrer">${part}</a>`;
    });
  }

  private _cvSection(s: CvSection) {
    const body =
      s.kind === "timeline"
        ? s.entries.map(
            (e) => html`
              <li class="cv-row">
                <p class="cv-date">${e.dates.map((d, i) => html`${i ? " – " : ""}${this._date(d)}`)}</p>
                <div>
                  <h4>${this._linked(e.title, e.links)}</h4>
                  ${e.detail ? html`<p>${this._linked(e.detail, e.links)}</p>` : ""}
                </div>
              </li>
            `,
          )
        : s.items.map(
            (item) => html`
              <li class="cv-row">
                ${item.label ? html`<p class="cv-date">${item.label}<span class="cv-sep">:</span></p>` : ""}
                <p class="cv-text">${item.text}</p>
              </li>
            `,
          );
    return html`
      <section class="cv-group">
        <h3 class="label">${s.title}</h3>
        <ul>${body}</ul>
      </section>
    `;
  }

  /* Internal link that uses the client-side router */
  private _internal(href: string, content: unknown, className = "") {
    return html`<a class=${className} href=${href} @click=${(e: MouseEvent) => this._onLinkClick(e, href)}>${content}</a>`;
  }

  render() {
    return html`
      <div class="page">
        <header class="hero">
          <h1>I do a lot of things. It's really one thing.</h1>
          <svg class="squiggle" viewBox="0 0 320 16" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="rainbow" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stop-color="#e5383b" />
                <stop offset="0.25" stop-color="#f48c2b" />
                <stop offset="0.5" stop-color="#f5d63d" />
                <stop offset="0.75" stop-color="#4cb848" />
                <stop offset="1" stop-color="#3a7bd5" />
              </linearGradient>
            </defs>
            <path stroke="url(#rainbow)" d="M3 10 C 40 3, 70 14, 110 8 S 180 2, 220 9 S 290 13, 317 6" />
          </svg>
          <p class="lead">I find something complicated, get a little obsessed, and bring it to people who'd never go looking for it.</p>
          <p class="hello">Hi, I'm Marie, or Marush.</p>
        </header>

        <section class="story reveal" aria-labelledby="story-title">
          <h2 id="story-title" class="section-marker">My story</h2>
          <p><strong>It started with grammar.</strong> At fourteen, I gave a school presentation on what the Czech language quietly says about who the “default human” is. Over the years I kept noticing the same thing: the people who most need a conversation rarely walk into the room. So I started going to them.</p>
          <p><strong>Then I picked the “wrong” degree.</strong> I came to information science for the theory behind AI and had no interest in libraries. It turned out to be about how knowledge moves and who gets left out. Exactly my thing.</p>
          <p class="bridge">Here's what that looks like in practice.</p>
        </section>

        <div class="cards">
          <section class="card reveal" style="--c: var(--blue)" aria-labelledby="learn-title">
            ${this._icon("learn")}
            <div>
              <h2 id="learn-title">I learn on purpose</h2>
              <p>I'm a Philomath: I learn about everything, especially about myself. I read the entire GDPR for fun (yes, the whole thing). I listen to audiobooks and podcasts constantly. When a university assignment asked me for one strengths test, I took three and wrote up ${this._internal(STRENGTHS_PATH, "what I found")}. I don't wait to feel ready. I ship a good first version and make it better from there.</p>
            </div>
          </section>

          <section class="card reveal" style="--c: var(--green)" aria-labelledby="clear-title">
            ${this._icon("clear")}
            <div>
              <h2 id="clear-title">I make hard things clear</h2>
              <p>With the Google.org-supported Czech Cybersecurity Seminars, I was trained by NÚKIB and industry experts, and then I went out and taught what I'd learned: 5 days, 10 Czech cities, 200+ people. I pitched a 5-hour security session to Amnesty International Czech Republic and ran it for 25 of their staff. I taught seniors how to recognise scam calls before they pick up. Now, as EPSO's EU Careers Student Ambassador for Masaryk University, I translate EU careers for fellow students.</p>
            </div>
          </section>

          <section class="card card--wide reveal" style="--c: var(--red)" aria-labelledby="build-title">
            ${this._icon("build")}
            <div>
              <h2 id="build-title">I build things, and I make things</h2>
              <ul class="tiles">
                <li class="tile tile--link">
                  <h3><a href=${GOOD_ENOUGH_PATH} @click=${(e: MouseEvent) => this._onLinkClick(e, GOOD_ENOUGH_PATH)}>Good Enough<span class="arrow" aria-hidden="true">→</span></a></h3>
                  <p>An AI planning companion that doesn't punish you for being human. One semester, from interviews and a 24-person survey to a deployed prototype.</p>
                </li>
                <li class="tile tile--link">
                  <h3><button type="button" aria-haspopup="dialog" @click=${this._openMap}>Disinformation map<span class="arrow" aria-hidden="true">→</span></button></h3>
                  <p>I mapped who owns the Czech Republic's influential disinformation outlets, tracing them through domain and registry records. It received special recognition for investigative rigour.</p>
                </li>
                <li class="tile tile--link">
                  <h3><a href=${ESSAY_URL} target="_blank" rel="noopener">Attention economy essay<span class="arrow" aria-hidden="true">→</span></a></h3>
                  <p>On manipulative app design, published on DataTimes.cz.</p>
                </li>
                <li class="tile">
                  <h3>This website</h3>
                  <p>Built with Claude Code, TypeScript and Lit.</p>
                </li>
                <li class="tile tile--link">
                  <h3>${this._internal(AI_VIEW_PATH, html`Reimagined by LLM<span class="arrow" aria-hidden="true">→</span>`)}</h3>
                  <p>A virtual exhibition. Three AI systems, the same archive, three completely different versions of me.</p>
                </li>
                <li class="tile tile--link">
                  <h3><a href=${SHOP_URL} target="_blank" rel="noopener">Organized Chaos, the merch<span class="arrow" aria-hidden="true">↗</span></a></h3>
                  <p>I draw patterns to calm my mind. Somehow they ended up on T-shirts.</p>
                </li>
              </ul>
            </div>
          </section>
        </div>

        <figure class="quote reveal">
          <blockquote>
            <p>“Marie still has to singlehandedly save the world – a difficult task.”</p>
          </blockquote>
          <figcaption>My math teacher, Mag. Harald Lazar</figcaption>
          <p class="more">${this._internal(TESTIMONIALS_PATH, "He's not the only one with opinions\u00a0→")}</p>
        </figure>
      </div>

      <section class="closing reveal" aria-labelledby="closing-title">
        <h2 id="closing-title">Head in the clouds, plan in hand.</h2>
        <p>Right now I live in Vienna, where I look after the historic halls of Austria's National Library. It's good practice in staying calm. I'm looking for a part-time role in AI, data or IT.</p>
        <p class="more">${this._internal(CONTACT_PATH, "Let's talk\u00a0→")}</p>
        <ul class="socials">
          ${SOCIALS.map(
            (s) => html`
              <li>
                <a class="big-btn ${s.cls}" href=${s.href} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="24" height="24">${s.icon}</svg>
                  ${s.label}
                </a>
              </li>
            `,
          )}
        </ul>
      </section>

      <div class="page">
        <section class="cv reveal" aria-labelledby="cv-title">
          <h2 id="cv-title">CV</h2>
          ${cv.map((s) => this._cvSection(s))}
        </section>
      </div>

      <dialog id="map-dialog" class="map-dialog" aria-labelledby="map-dialog-title" @click=${this._onDialogClick} @close=${this._onMapClosed}>
        <div class="map-dialog__inner">
          <header class="map-dialog__head">
            <h2 id="map-dialog-title">Disinformation map</h2>
            <button type="button" class="map-dialog__copy" @click=${this._copyMapLink}>${this._linkCopied ? "Link copied ✓" : "Copy link"}</button>
            <a href=${DISINFO_MAP_URL} target="_blank" rel="noopener">Open in Miro</a>
            <button type="button" class="map-dialog__close" aria-label="Close map" @click=${this._closeMap}>×</button>
          </header>
          <div class="map-dialog__frame">
            ${this._mapOpen
              ? html`<iframe
                  src=${DISINFO_MAP_URL}
                  title="Ownership map of Czech disinformation outlets (Miro board)"
                  allow="fullscreen; clipboard-read; clipboard-write"
                  allowfullscreen
                ></iframe>`
              : ""}
          </div>
        </div>
      </dialog>
    `;
  }

  static styles = css`
    /*
     * Three typefaces, one job each:
     *   serif (Lora)  = my voice: headings, hero, story, quote, closing
     *   sans          = the facts: card text, project tiles, CV entries
     *   mono          = signposts: section labels, dates, attribution, "→" links
     */
    h1, h2, h3, h4 {
      font-family: var(--font-heading);
    }

    :host {
      display: block;
      width: 100%;
      --border: rgba(148, 163, 184, 0.18);
      --surface: rgba(148, 163, 184, 0.05);
      --text: #e8edf5;
      --text-muted: #9aa8ba;
      --text-dim: #788ca5; /* lightened from #6b8099 to pass AA (5:1) */
      --highlight: #f0f4ff;
      --accent: var(--button-bg, #52c8f4);
      /* The homepage's three colours: artist red, advocate green, information scientist blue */
      --red: #ff7b72;
      --green: #7ad67a;
      --blue: #6ab8ff;
      --yellow: #ffd95c;
      --paper: #f4efe6;
      --mono: "IBM Plex Mono", ui-monospace, monospace;
    }

    .page {
      max-width: 980px;
      margin: 0 auto;
      padding: 0 1rem;
      color: var(--text);
      line-height: 1.7;
    }

    h1, h2, h3, p, ul, dl, dd {
      margin: 0;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    p { color: var(--text-muted); }
    p + p { margin-top: 1rem; }

    a {
      color: var(--accent);
      text-decoration: none;
      border-bottom: 1px solid rgba(82, 200, 244, 0.35);
      transition: border-color 0.2s ease;
    }

    a:hover { border-bottom-color: var(--accent); }

    a:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
      border-radius: 2px;
    }

    .label {
      font-family: var(--mono);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--text-dim);
    }

    /* ── REVEAL ON SCROLL ── */
    .reveal {
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .reveal.in {
      opacity: 1;
      transform: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .reveal {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }

    /* ── HERO (matches the homepage manifesto) ── */
    .hero,
    .story,
    .quote {
      max-width: 40rem;
      margin-left: auto;
      margin-right: auto;
    }

    .hero {
      padding-top: clamp(2.5rem, 9vw, 5rem);
    }

    .hero h1 {
      font-size: clamp(2.5rem, 10.5vw, 4.75rem);
      font-weight: 700;
      line-height: 1.02;
      letter-spacing: -0.02em;
      color: var(--paper);
    }

    .squiggle {
      display: block;
      width: min(19rem, 75%);
      height: 0.9rem;
      margin: 0.9rem 0 2.25rem;
      fill: none;
      stroke-width: 4;
      stroke-linecap: round;
    }

    .hero .lead {
      font-family: var(--font-heading);
      font-size: clamp(1.35rem, 5.4vw, 1.75rem);
      line-height: 1.4;
      color: var(--paper);
    }

    .hero .hello {
      margin-top: 1.4rem;
      font-family: var(--font-heading);
      font-size: clamp(1.2rem, 4.6vw, 1.45rem);
      line-height: 1.6;
      color: var(--text);
    }

    /* ── STORY ── */
    .story {
      padding-top: clamp(3rem, 9vw, 4.5rem);
    }

    .section-marker {
      font-family: var(--mono);
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 1.25rem;
    }

    .story p {
      max-width: 65ch;
      font-family: var(--font-heading);
      font-size: 1.15rem;
      line-height: 1.7;
      color: var(--text);
    }

    .story p + p { margin-top: 1.25rem; }

    .story strong {
      font-weight: 700;
      color: var(--paper);
    }

    .story .bridge {
      margin-top: 2.5rem;
      font-family: var(--font-heading);
      font-style: italic;
      font-size: 1.25rem;
      color: var(--paper);
    }

    /* ── CARDS ── */
    .cards {
      display: grid;
      gap: 1.25rem;
      padding: 2.5rem 0;
    }

    .card {
      --c: var(--accent);
      display: grid;
      gap: 1rem;
      padding: 1.25rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-top: 3px solid var(--c);
      border-radius: 6px;
    }

    .card-icon {
      display: block;
      width: 3rem;
      height: 3rem;
      padding: 0.65rem;
      box-sizing: border-box;
      border-radius: 50%;
      color: var(--c);
      background: color-mix(in srgb, var(--c) 12%, transparent);
    }

    .card-icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .card h2 {
      font-size: 1.3rem;
      font-weight: 700;
      line-height: 1.25;
      color: var(--c);
      margin-bottom: 0.75rem;
    }

    .tiles {
      display: grid;
      gap: 0.75rem;
    }

    .tile {
      padding: 0.9rem 1rem;
      border: 1px solid var(--border);
      border-left: 2px solid var(--c);
      border-radius: 0 6px 6px 0;
      background: rgba(27, 27, 27, 0.4);
    }

    .tile h3 {
      font-size: 1.02rem;
      font-weight: 700;
      line-height: 1.3;
      color: #fff;
      margin-bottom: 0.25rem;
    }

    .tile p {
      font-size: 0.9rem;
      line-height: 1.55;
    }

    .tile--link {
      position: relative;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }

    .tile--link:hover,
    .tile--link:focus-within {
      border-color: color-mix(in srgb, var(--c) 55%, transparent);
      background: color-mix(in srgb, var(--c) 8%, rgba(27, 27, 27, 0.4));
    }

    /* The title link covers the whole tile, so the tile is one click target */
    .tile--link h3 a {
      color: #fff;
      border-bottom: none;
    }

    .tile--link h3 a::after {
      content: "";
      position: absolute;
      inset: 0;
    }

    .tile--link h3 button {
      all: unset;
      cursor: pointer;
      color: #fff;
    }

    .tile--link h3 button::after {
      content: "";
      position: absolute;
      inset: 0;
    }

    .tile--link h3 button:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
      border-radius: 2px;
    }

    .tile--link .arrow {
      margin-left: 0.4rem;
      color: var(--c);
      transition: margin-left 0.2s ease;
    }

    .tile--link:hover .arrow { margin-left: 0.6rem; }

    @media (prefers-reduced-motion: reduce) {
      .tile--link .arrow { transition: none; }
    }

    /* ── QUOTE ── */
    .quote {
      margin-top: clamp(3rem, 10vw, 6rem);
      margin-bottom: clamp(3rem, 10vw, 6rem);
      text-align: center;
    }

    .quote blockquote { margin: 0; }

    .quote blockquote p {
      font-family: var(--font-heading);
      font-style: italic;
      font-size: clamp(1.6rem, 5.5vw, 2.4rem);
      line-height: 1.3;
      color: var(--paper);
    }

    .quote figcaption {
      margin-top: 1.25rem;
      font-family: var(--mono);
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Small mono call-to-action link, as on the homepage */
    .more {
      margin-top: 1.5rem;
      font-family: var(--mono);
      font-size: 0.95rem;
      font-weight: 600;
    }

    .more a {
      color: var(--paper);
      padding-bottom: 2px;
      border-bottom: 2px solid var(--yellow);
    }

    .more a:hover {
      color: var(--yellow);
      border-bottom-color: var(--yellow);
    }

    /* ── CLOSING ── */
    .closing {
      padding: 2.5rem 1rem 3rem;
      text-align: center;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .closing h2 {
      font-family: var(--font-heading);
      font-size: clamp(1.9rem, 6vw, 2.6rem);
      font-weight: 700;
      line-height: 1.1;
      color: var(--paper);
      margin-bottom: 1.25rem;
    }

    .closing > p:not(.more) {
      max-width: 40rem;
      margin: 0 auto;
      font-family: var(--font-heading);
      font-size: 1.15rem;
      color: var(--text);
    }

    .socials {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 22rem;
      margin: 2.25rem auto 0;
    }

    .socials a.big-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.65rem;
      min-height: 3.6rem;
      padding: 0 2rem;
      border: 0;
      border-radius: 999px;
      font-size: 1.15rem;
      font-weight: 700;
      color: #111;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .socials a.big-btn:hover {
      transform: translateY(-2px) rotate(-1deg);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
    }

    .socials a.big-btn:focus-visible {
      outline: 3px solid var(--yellow);
      outline-offset: 3px;
    }

    .big-btn.instagram { background: linear-gradient(100deg, var(--red), #ffa94d 55%, var(--yellow)); }
    .big-btn.linkedin { background: linear-gradient(100deg, var(--green), var(--blue) 60%); }
    .big-btn.github { background: linear-gradient(100deg, #a78bfa, #f472b6); }

    @media (min-width: 768px) {
      .socials {
        flex-direction: row;
        justify-content: center;
        max-width: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .socials a.big-btn { transition: none; }
      .socials a.big-btn:hover { transform: none; }
    }

    /* ── CV ── */
    .cv {
      padding: 2rem 0 3rem;
    }

    .cv h2 {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 1rem;
    }

    .cv-group + .cv-group { margin-top: 1.5rem; }

    .cv h3 { margin-bottom: 0.5rem; }

    .cv ul {
      display: grid;
      gap: 0.75rem;
    }

    .cv-row {
      display: grid;
      gap: 0.1rem;
      font-size: 0.88rem;
      line-height: 1.6;
    }

    .cv-date {
      font-family: var(--mono);
      font-size: 0.8rem;
      color: var(--text-dim);
      font-variant-numeric: tabular-nums;
    }

    .cv-sep { display: none; }

    .cv p + p { margin-top: 0; }

    .cv h4 {
      margin: 0;
      font-family: inherit;
      font-size: inherit;
      font-weight: 600;
      color: var(--text);
    }

    /* ── MAP VIEWER ── */
    .map-dialog {
      width: min(1200px, 94vw);
      max-width: none;
      height: min(800px, 88vh);
      max-height: none;
      padding: 0;
      color: var(--text);
      background: #141414;
      border: 1px solid var(--border);
      border-top: 3px solid var(--red);
      border-radius: 6px;
    }

    .map-dialog::backdrop {
      background: rgba(0, 0, 0, 0.75);
    }

    .map-dialog__inner {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .map-dialog__head {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.6rem 0.75rem 0.6rem 1rem;
      border-bottom: 1px solid var(--border);
    }

    .map-dialog__head h2 {
      flex: 1;
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff;
    }

    .map-dialog__head a { font-size: 0.88rem; }

    .map-dialog__copy {
      padding: 0.3rem 0.75rem;
      font: inherit;
      font-size: 0.85rem;
      color: #fff;
      background: none;
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 6px;
      cursor: pointer;
    }

    .map-dialog__copy:hover { border-color: #fff; }

    .map-dialog__copy:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .map-dialog__close {
      width: 2.25rem;
      height: 2.25rem;
      font-size: 1.5rem;
      line-height: 1;
      color: #fff;
      background: none;
      border: 1px solid transparent;
      border-radius: 6px;
      cursor: pointer;
    }

    .map-dialog__close:hover { border-color: rgba(255, 255, 255, 0.35); }

    .map-dialog__close:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .map-dialog__frame {
      flex: 1;
      min-height: 0;
    }

    .map-dialog__frame iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
    }

    /* ── WIDER SCREENS ── */
    @media (min-width: 640px) {
      .page { padding: 0 1.5rem; }
      .tiles { grid-template-columns: repeat(2, 1fr); }
      .cv-row { grid-template-columns: 10.5rem 1fr; column-gap: 1.25rem; }
      .cv-row > .cv-text:only-child { grid-column: 2; }
    }

    @media (min-width: 760px) {
      .cards { grid-template-columns: repeat(2, 1fr); padding: 3rem 0; }
      .card { grid-template-columns: 3rem 1fr; gap: 1.25rem; padding: 1.5rem; }
      .card--wide { grid-column: 1 / -1; }
    }

    @media (min-width: 900px) {
      .tiles { grid-template-columns: repeat(3, 1fr); }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-about": MMAbout;
  }
}
