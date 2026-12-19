import { css, html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import type { AiSystemData, AiSystemId } from "../data/aiView.js";
import { aiSystems, aiViewConclusion, aiViewIntro, aiViewPrompt, aiViewSources } from "../data/aiView.js";
import { shared } from "../styles/shared.js";
import { navigate } from "../utils/navigate.js";
import { splitLead } from "../utils/text.js";
import "./mm-ai-system-page.ts";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

const [LEAD, INTRO] = splitLead(aiViewIntro);

const SYSTEM_ORDER: AiSystemId[] = ["gemini", "claude", "grok"];

@customElement("mm-ai-view-index")
export class MMAiViewIndex extends LitElement {
  @state()
  private activeSystem: AiSystemId | null = null;

  @state()
  private promptOpen: boolean = false;

  @state()
  private conclusionOpen: boolean = false;

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .intro,
      .sources {
        white-space: pre-line;
      }

      .sources {
        margin-top: var(--space-4);
        padding-top: var(--space-2);
        border-top: 1px solid var(--border);
      }

      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: var(--space-2);
        margin: var(--space-4) 0;
      }

      a.tile {
        display: flex;
        flex-direction: column;
        padding: var(--space-3);
        border: 1px solid var(--border);
        background: var(--surface);
        transition: border-color 0.2s ease;
      }

      a.tile:hover {
        border-color: var(--accent);
      }

      a.tile:hover .link {
        background-size: 100% 3px;
      }

      .tile-title {
        margin: 0.2rem 0 var(--space-1);
        font-size: var(--text-h3);
        color: var(--accent);
      }

      /* Gemini, Claude and Grok each have their own colour (src/data/aiView.ts) */
      .system-dot {
        display: inline-block;
        width: 0.55rem;
        height: 0.55rem;
        margin-right: 0.5rem;
        border-radius: 50%;
        vertical-align: 0.1em;
        background: var(--accent);
      }

      .tile-footer {
        margin-top: auto;
      }

      .collapsible-section {
        max-width: var(--measure);
        margin-top: var(--space-4);
      }

      .collapsible-button .arrow {
        font-size: var(--text-accent);
        transition: transform 300ms ease;
      }

      .collapsible-button.open .arrow {
        transform: rotate(180deg);
      }

      .collapsible-content {
        max-height: 0;
        overflow: hidden;
        transition: max-height 500ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      .collapsible-content.open {
        max-height: 6000px;
      }

      .collapsible-text {
        padding-top: var(--space-2);
        white-space: pre-line;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this.syncFromLocation();
    window.addEventListener("popstate", this.handlePopState);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("popstate", this.handlePopState);
  }

  private handlePopState = () => {
    this.syncFromLocation();
  };

  private syncFromLocation() {
    if (typeof window === "undefined") return;
    const segments = window.location.pathname.split("/").filter(Boolean);

    // URL structure: /projects/ai-view or /projects/ai-view/gemini
    if (segments[0] !== "projects" || segments[1] !== "ai-view") {
      this.activeSystem = null;
      return;
    }

    const maybeSystem = segments[2] as AiSystemId | undefined;
    if (maybeSystem && maybeSystem in aiSystems) {
      this.activeSystem = maybeSystem;
    } else {
      this.activeSystem = null;
    }
  }

  private systemFor(id: AiSystemId): AiSystemData {
    return aiSystems[id];
  }

  private togglePrompt() {
    this.promptOpen = !this.promptOpen;
  }

  private toggleConclusion() {
    this.conclusionOpen = !this.conclusionOpen;
  }

  render() {
    if (this.activeSystem) {
      return this.renderSystemPage(this.activeSystem);
    }
    return this.renderIndex();
  }

  private renderIndex() {
    return html`
      <div class="page">
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Reimagined by LLM" }]}
          headline="Reimagined by LLM">
          <p slot="lead" class="perex">${LEAD}</p>
          <p class="intro">${INTRO}</p>
        </mm-page-header>
        <p class="sources">
          ${aiViewSources}
        </p>
        <div class="collapsible-section">
          <button
            class="btn collapsible-button ${this.promptOpen ? "open" : ""}"
            @click=${this.togglePrompt}
          >
            <span>Prompt</span>
            <span class="arrow" aria-hidden="true">▼</span>
          </button>
          <div class="collapsible-content ${this.promptOpen ? "open" : ""}">
            <p class="collapsible-text">${aiViewPrompt}</p>
          </div>
        </div>
        <div
          class="tiles"
          aria-label="Choose a system to enter Reimagined by LLM"
        >
          ${SYSTEM_ORDER.map((id) => {
            const system = this.systemFor(id);
            return html`
              <a
                href="/projects/ai-view/${id}/"
                class="plain tile panel"
                style="--accent: ${system.accent}"
                @click=${(e: Event) => { e.preventDefault(); navigate(`/projects/ai-view/${id}`); }}
              >
                <div class="label">System environment</div>
                <h2 class="tile-title"><span class="system-dot"></span>${system.title}</h2>
                <p>${system.descriptor}</p>
                <div class="tile-footer" aria-hidden="true"><span class="link">enter system →</span></div>
              </a>
            `;
          })}
        </div>
        <div class="collapsible-section">
          <button
            class="btn collapsible-button ${this.conclusionOpen ? "open" : ""}"
            @click=${this.toggleConclusion}
          >
            <span>Conclusion</span>
            <span class="arrow" aria-hidden="true">▼</span>
          </button>
          <div class="collapsible-content ${this.conclusionOpen ? "open" : ""}">
            <p class="collapsible-text">${aiViewConclusion}</p>
          </div>
        </div>
      </div>
    `;
  }

  private renderSystemPage(id: AiSystemId) {
    return html`<mm-ai-system-page .systemId=${id}></mm-ai-system-page>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-ai-view-index": MMAiViewIndex;
  }
}
