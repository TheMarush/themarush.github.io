import { css, html, LitElement, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  DAY_LABELS,
  ijf26Intro,
  ijf26Sessions,
  type Category,
  type Day,
  type IJF26Intro,
  type IJF26Session,
} from "../data/ijf26.js";
import { shared } from "../styles/shared.js";
import { imageSrc, imageSrcset } from "../utils/images.js";
import "./mm-back-button.ts";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

type ViewMode = "chronological" | "thematic";

const DAYS: Day[] = ["thursday", "friday", "saturday"];

const REWRITING_HER_STORY_URL =
  "https://www.journalismfestival.com/programme/2026/rewriting-her-story-how-news-coverage-can-fight-not-fuel-violence-against-women";

@customElement("mm-ijf26")
export class MMIjf26 extends LitElement {
  @state() private selectedId: string | null = null;
  @state() private viewMode: ViewMode = "chronological";
  @state() private activeFilter: Category | null = null;
  @state() private introExpanded: boolean = false;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKey);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKey);
  }

  private _onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && this.selectedId) this.selectedId = null;
  };

  private _open(id: string) {
    this.selectedId = id;
    this.shadowRoot?.querySelector(".page")?.scrollTo({ top: 0 });
    // Open the article at the top of the page; scrollIntoView would tuck it under the sticky navbar
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  private _close() {
    this.selectedId = null;
  }

  // ─── ARTICLE VIEW ────────────────────────────────────────────────────────

  private _renderArticle(entry: IJF26Session | IJF26Intro): TemplateResult {
    const isIntro = entry.id === "intro";
    const session = isIntro ? null : (entry as IJF26Session);

    return html`
      <div class="article-page">
        <mm-back-button label="Back to coverage" @back=${this._close}></mm-back-button>

        <mm-page-header .crumbs=${[PROJECTS_CRUMB, { label: "IJF26" }]} headline=${entry.quoteHeadline}>
          <p slot="lead" class="perex">${entry.subtitle}</p>
          ${session
            ? html`
                <div class="chips">
                  <span class="chip category" style="--c: ${CATEGORY_COLORS[session.category]}">${CATEGORY_LABELS[session.category]}</span>
                  <span class="label quiet">${DAY_LABELS[session.day]}</span>
                  <span class="label quiet">${session.time}</span>
                </div>
                <p class="byline label">${session.speakers}</p>
                <p class="label quiet">${session.venue}</p>
              `
            : html`<span class="chip">Introduction</span>`}
        </mm-page-header>

        ${session?.image
          ? html`<div class="frame article-image-wrap">
              <img class="article-image" src=${imageSrc(session.image)} srcset=${ifDefined(imageSrcset(session.image))} sizes="(max-width: 980px) 100vw, 980px" alt="${session.subtitle}" loading="lazy" />
            </div>`
          : null}

        <div class="article-body prose">
          ${unsafeHTML(entry.body)}
        </div>

        ${session?.url
          ? html`<div class="article-footer">
              <a href="${session.url}" target="_blank" rel="noopener noreferrer">
                Official programme page <span aria-hidden="true">↗</span>
              </a>
            </div>`
          : null}
      </div>
    `;
  }

  // ─── INDEX VIEW ───────────────────────────────────────────────────────────

  private _renderIntroCard(): TemplateResult {
    const expanded = this.introExpanded;
    return html`
      <article
        class="intro-card panel ${expanded ? "intro-card--expanded" : ""}"
        aria-label="Introduction: ${ijf26Intro.subtitle}"
      >
        <div
          class="intro-card-inner"
          role="button"
          tabindex="0"
          @click=${() => { this.introExpanded = !this.introExpanded; }}
          @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") this.introExpanded = !this.introExpanded; }}
        >
          <div class="label">Introduction</div>
          <h2>${ijf26Intro.quoteHeadline}</h2>
          <p class="subtitle">${ijf26Intro.subtitle}</p>
          <p>${ijf26Intro.hook}</p>
          <span class="link" aria-hidden="true">
            ${expanded ? html`Collapse ↑` : html`Read →`}
          </span>
        </div>

        ${expanded ? html`
          <div class="intro-expanded-body">
            ${ijf26Intro.image ? html`
              <figure class="intro-img-float">
                <img src=${imageSrc(ijf26Intro.image)} srcset=${ifDefined(imageSrcset(ijf26Intro.image))} sizes="(max-width: 560px) 100vw, 270px" alt="Andrea Marchi photographing the Rewriting Her Story panel at IJF26" loading="lazy" />
                <figcaption>
                  <span>Photo: Andrea Marchi</span>
                  <a href="${REWRITING_HER_STORY_URL}" target="_blank" rel="noopener noreferrer">
                    Rewriting her story: how news coverage can fight, not fuel, violence against women
                  </a>
                  <span>IJF26</span>
                </figcaption>
              </figure>
            ` : null}
            <div class="prose">
              ${unsafeHTML(ijf26Intro.body)}
            </div>
            <div style="clear:both"></div>
          </div>
        ` : null}
      </article>
    `;
  }

  private _renderCard(session: IJF26Session): TemplateResult {
    return html`
      <article
        class="card"
        style="--c: ${CATEGORY_COLORS[session.category]}"
        @click=${() => this._open(session.id)}
        role="button"
        tabindex="0"
        @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") this._open(session.id); }}
        aria-label="Read: ${session.quoteHeadline}"
      >
        <div class="card-content">
          <div class="card-meta-row">
            <span class="chip category">${CATEGORY_LABELS[session.category]}</span>
            <span class="label quiet">${session.time}</span>
          </div>
          <h3>${session.quoteHeadline}</h3>
          <p class="subtitle">${session.subtitle}</p>
          <p class="card-hook">${session.hook}</p>
          <span class="link" aria-hidden="true">Read →</span>
        </div>
      </article>
    `;
  }

  private _renderChronological(): TemplateResult {
    const sessions = this.activeFilter
      ? ijf26Sessions.filter((s) => s.category === this.activeFilter)
      : ijf26Sessions;

    return html`
      ${DAYS.map((day) => {
        const daySessions = sessions.filter((s) => s.day === day);
        if (!daySessions.length) return html``;
        return html`
          <section class="group" aria-labelledby="day-${day}">
            <h2 class="group-header" id="day-${day}">
              ${DAY_LABELS[day]}
              <span class="label quiet">${daySessions.length} session${daySessions.length !== 1 ? "s" : ""}</span>
            </h2>
            <div class="cards-grid">
              ${daySessions.map((s) => this._renderCard(s))}
            </div>
          </section>
        `;
      })}
    `;
  }

  private _renderThematic(): TemplateResult {
    const categories = [...new Set(ijf26Sessions.map((s) => s.category))];
    const filtered = this.activeFilter ? [this.activeFilter] : categories;

    return html`
      ${filtered.map((cat) => {
        const catSessions = ijf26Sessions.filter((s) => s.category === cat);
        if (!catSessions.length) return html``;
        return html`
          <section class="group" aria-labelledby="cat-${cat}">
            <h2 class="group-header by-category" id="cat-${cat}" style="--c: ${CATEGORY_COLORS[cat]}">
              ${CATEGORY_LABELS[cat]}
              <span class="label quiet">${catSessions.length}</span>
            </h2>
            <div class="cards-grid">
              ${catSessions.map((s) => this._renderCard(s))}
            </div>
          </section>
        `;
      })}
    `;
  }

  private _renderFilterBar(): TemplateResult {
    const usedCategories = [...new Set(ijf26Sessions.map((s) => s.category))];
    return html`
      <div class="chips" role="toolbar" aria-label="Filter by category">
        <button
          type="button"
          class="chip"
          aria-pressed=${this.activeFilter === null}
          @click=${() => { this.activeFilter = null; }}
        >All</button>
        ${usedCategories.map((cat) => {
          const isActive = this.activeFilter === cat;
          return html`
            <button
              type="button"
              class="chip filter"
              style="--c: ${CATEGORY_COLORS[cat]}"
              aria-pressed=${isActive}
              @click=${() => { this.activeFilter = isActive ? null : cat; }}
            >${CATEGORY_LABELS[cat]}</button>
          `;
        })}
      </div>
    `;
  }

  private _renderIndex(): TemplateResult {
    return html`
      <div class="index-page">
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "IJF26" }]}
          meta="2026"
          headline="IJF26 Coverage">
          <p slot="lead" class="perex">
            Nineteen panels across three days. Notes taken in the rooms, in real time.
            Feminist journalism, cybersecurity, conflict reporting, the future of the craft.
          </p>
        </mm-page-header>

        ${this._renderIntroCard()}

        <div class="controls-bar">
          <div class="chips" role="group" aria-label="View mode">
            <button
              type="button"
              class="chip"
              aria-pressed=${this.viewMode === "chronological"}
              @click=${() => { this.viewMode = "chronological"; }}
            >Chronological</button>
            <button
              type="button"
              class="chip"
              aria-pressed=${this.viewMode === "thematic"}
              @click=${() => { this.viewMode = "thematic"; }}
            >Thematic</button>
          </div>
          ${this._renderFilterBar()}
        </div>

        <div class="sessions-container">
          ${this.viewMode === "chronological"
            ? this._renderChronological()
            : this._renderThematic()}
        </div>
      </div>
    `;
  }

  // ─── ROOT ─────────────────────────────────────────────────────────────────

  render() {
    if (this.selectedId) {
      const entry =
        this.selectedId === "intro"
          ? ijf26Intro
          : ijf26Sessions.find((s) => s.id === this.selectedId);
      if (entry) return html`<div class="page">${this._renderArticle(entry)}</div>`;
    }
    return html`<div class="page">${this._renderIndex()}</div>`;
  }

  // ─── STYLES ───────────────────────────────────────────────────────────────

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .subtitle {
        font-style: italic;
      }

      /* ── Intro card ───────────────────────────────────────────────────── */

      .intro-card {
        margin-top: var(--space-4);
        padding: 0;
      }

      .intro-card-inner {
        padding: var(--space-3);
        cursor: pointer;
      }

      .intro-card-inner:hover .link,
      .card:hover .link {
        background-size: 100% 3px;
      }

      .intro-card h2 {
        margin-top: 0.25rem;
      }

      .intro-expanded-body {
        display: flow-root;
        padding: var(--space-3);
        border-top: 1px solid var(--border);
      }

      .intro-img-float {
        float: right;
        width: 270px;
        margin: 0.3rem 0 var(--space-3) var(--space-3);
      }

      .intro-img-float img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: var(--radius);
      }

      figcaption {
        margin-top: var(--space-1);
      }

      figcaption span {
        display: block;
      }

      @media (max-width: 700px) {
        .intro-img-float {
          float: none;
          width: 100%;
          margin: 0 0 var(--space-3);
        }
      }

      /* ── Controls: view and filters ───────────────────────────────────── */

      .controls-bar {
        display: grid;
        gap: var(--space-2);
        margin-top: var(--space-4);
      }

      /* A pressed category fills with its colour */
      button.chip.filter:hover {
        border-color: var(--c);
      }

      button.chip.filter[aria-pressed="true"] {
        color: var(--bg);
        border-color: transparent;
        background: color-mix(in srgb, var(--c) 80%, white);
      }

      /* ── Day and category groups ──────────────────────────────────────── */

      .group {
        margin-top: var(--space-4);
      }

      .group-header {
        display: flex;
        align-items: baseline;
        gap: var(--space-2);
      }

      .by-category::before {
        content: "";
        align-self: center;
        width: 3px;
        height: 1.2em;
        background: var(--c);
      }

      /* ── Cards ────────────────────────────────────────────────────────── */

      .cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
        gap: var(--space-2);
      }

      .card {
        display: flex;
        border: 1px solid var(--border);
        border-top: 2px solid var(--c);
        border-radius: var(--radius);
        background: var(--surface);
        cursor: pointer;
        transition: border-color 0.2s ease;
      }

      .card:hover {
        border-color: var(--c);
      }

      .card-content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
        padding: var(--space-3);
      }

      .card-meta-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem var(--space-1);
        margin-bottom: var(--space-2);
      }

      .card .link {
        margin-top: auto;
      }

      /* ── Article ──────────────────────────────────────────────────────── */

      mm-back-button {
        margin-bottom: var(--space-3);
      }

      .byline {
        margin-top: var(--space-2);
      }

      .article-image-wrap {
        margin-top: var(--space-4);
      }

      .article-image {
        max-height: 480px;
        object-fit: cover;
      }

      .article-body {
        margin-top: var(--space-4);
      }

      .article-footer {
        margin-top: var(--space-4);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-ijf26": MMIjf26;
  }
}
