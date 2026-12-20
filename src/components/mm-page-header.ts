import { css, html, LitElement, nothing } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import { navigate, withSlash } from "../utils/navigate.js";
import { underline } from "../utils/underline.js";

export type Crumb = { label: string; href?: string };

/** The breadcrumb's way back to the project list */
export const PROJECTS_CRUMB: Crumb = { label: "Projects", href: "/projects" };

/**
 * The opening of every page: breadcrumb, headline, rainbow underline, one lead sentence.
 *
 * Slots:
 *   lead         - the lead sentence: `<p slot="lead" class="perex">`
 *   default      - anything that belongs right under the lead
 *   photo        - a landscape photo: full width, right below the lead
 *   photo-beside - a portrait photo: to the right of the lead and the text (below the lead on phones)
 *   art          - a drawing below the text
 * Pictures never stand beside the headline.
 */
@customElement("mm-page-header")
export class MMPageHeader extends LitElement {
  @property() headline = "";

  /**
   * Breadcrumb from the section down to this page. Parents with an `href` are links.
   * The page's own crumb is left out when it only repeats the headline.
   */
  @property({ attribute: false }) crumbs: Crumb[] = [];

  /** A second small label beside the breadcrumb, such as the year */
  @property() meta = "";

  @query("h1") private heading!: HTMLElement;
  @query(".underline") private line!: SVGElement;
  private resizeObserver?: ResizeObserver;

  connectedCallback() {
    super.connectedCallback();
    document.fonts.addEventListener("loadingdone", this.fitUnderline);
    if (this.hasUpdated) this.resizeObserver?.observe(this.heading);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.fonts.removeEventListener("loadingdone", this.fitUnderline);
    this.resizeObserver?.disconnect();
  }

  firstUpdated() {
    this.resizeObserver = new ResizeObserver(this.fitUnderline);
    this.resizeObserver.observe(this.heading);
  }

  updated() {
    this.fitUnderline();
  }

  /* As wide as the widest line of the headline. CSS can't do this: a wrapped headline's box is wider than its text. */
  private fitUnderline = () => {
    if (!this.heading) return;
    const range = document.createRange();
    range.selectNodeContents(this.heading);
    const lines = [...range.getClientRects()];
    if (!lines.length) return;
    const width = Math.max(...lines.map((r) => r.right)) - Math.min(...lines.map((r) => r.left));
    this.line.style.width = `${width}px`;
  };

  private onCrumbClick(e: MouseEvent, href: string) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  }

  private renderCrumb(crumb: Crumb, isLast: boolean) {
    const { href, label } = crumb;
    if (isLast || !href) return html`<li class="quiet" aria-current=${isLast ? "page" : nothing}>${label}</li>`;
    return html`<li><a href=${withSlash(href)} @click=${(e: MouseEvent) => this.onCrumbClick(e, href)}>${label}</a></li>`;
  }

  private renderLabels() {
    const last = this.crumbs.length - 1;
    const crumbs = this.crumbs.filter((crumb, i) => i < last || crumb.label !== this.headline);
    if (!crumbs.length && !this.meta) return nothing;
    return html`
      <div class="label label-row">
        ${
          crumbs.length
            ? html`<nav aria-label="Breadcrumb">
              <ol>${crumbs.map((crumb, i) => this.renderCrumb(crumb, i === last))}</ol>
            </nav>`
            : nothing
        }
        ${this.meta ? html`<span class="quiet">${this.meta}</span>` : nothing}
      </div>
    `;
  }

  render() {
    const has = (slot: string) => this.querySelector(`:scope > [slot="${slot}"]`) !== null;
    return html`
      <header>
        ${this.renderLabels()}
        <h1>${this.headline}</h1>
        ${underline()}
        ${
          has("photo-beside")
            ? html`<div class="beside">
              <div class="lead"><slot name="lead"></slot></div>
              <div class="photo-beside"><slot name="photo-beside"></slot></div>
              <div><slot></slot></div>
            </div>`
            : html`
              <slot name="lead"></slot>
              ${has("photo") ? html`<div class="photo"><slot name="photo"></slot></div>` : nothing}
              <slot></slot>
            `
        }
        ${has("art") ? html`<div class="art"><slot name="art"></slot></div>` : nothing}
      </header>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }

      .label {
        margin-bottom: var(--space-2);
      }

      ol {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      li + li::before {
        content: "/";
        margin: 0 0.45em;
      }

      h1 {
        margin: 0;
      }

      /* This width is only the fallback until fitUnderline() has measured the headline */
      .underline {
        width: min(19rem, 75%);
        max-width: 100%;
        margin: var(--space-2) 0 var(--space-3);
      }

      .photo {
        margin: var(--space-3) 0;
      }

      .photo-beside {
        margin: var(--space-1) 0 var(--space-3);
      }

      .art {
        max-width: 26rem;
        margin-top: var(--space-4);
      }

      @media (min-width: 701px) {
        .beside {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 42%;
          grid-template-rows: auto 1fr;
          column-gap: var(--space-4);
        }

        .photo-beside {
          grid-area: 1 / 2 / span 2;
          margin: 0.4rem 0 0;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-page-header": MMPageHeader;
  }
}
