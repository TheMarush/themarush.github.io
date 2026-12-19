import { css, html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import type { FeminismEntry } from "../data/feminism.js";
import { feminismEntries, feminismIntro } from "../data/feminism.js";
import { shared } from "../styles/shared.js";
import { imageSrc, imageSrcset } from "../utils/images.js";
import { splitLead } from "../utils/text.js";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

const [LEAD, INTRO] = splitLead(feminismIntro);

@customElement("mm-feminism")
export class MMFeminism extends LitElement {
  @state()
  private lightboxSrc: string | null = null;

  @state()
  private lightboxAlt: string = "";

  private openLightbox(src: string, alt: string) {
    this.lightboxSrc = src;
    this.lightboxAlt = alt;
  }

  private closeLightbox() {
    this.lightboxSrc = null;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("popstate", this._handleHashNav);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("popstate", this._handleHashNav);
  }

  firstUpdated() {
    this._handleHashNav();
  }

  private _handleHashNav = () => {
    if (!window.location.pathname.includes("feminism")) return;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    setTimeout(() => {
      const target = this.shadowRoot?.getElementById(`fe-${hash}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && this.lightboxSrc) {
      this.closeLightbox();
    }
  };

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .entry {
        display: flow-root;
        margin-top: var(--space-section);
      }

      /* image — floated so text wraps around it */
      .entry-image-wrap {
        float: left;
        width: 42%;
        margin: 0.3rem var(--space-4) var(--space-2) 0;
        border-radius: var(--radius);
        overflow: hidden;
        cursor: zoom-in;
      }

      .entry.reverse .entry-image-wrap {
        float: right;
        margin: 0.3rem 0 var(--space-2) var(--space-4);
      }

      .entry-image-wrap img {
        width: 100%;
        height: auto;
        display: block;
        transition: opacity 0.2s ease;
      }

      .entry-image-wrap:hover img {
        opacity: 0.88;
      }

      .entry-title {
        margin-top: 0.25rem;
        scroll-margin-top: 130px;
      }

      .entry-body {
        white-space: pre-line;
      }

      .key-statement {
        display: block;
        margin-top: var(--space-1);
        font-family: var(--font-perex);
        font-size: var(--text-perex);
        line-height: var(--leading-perex);
        font-weight: 400;
        white-space: normal;
      }

      .entry-actions {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-1);
        margin-top: var(--space-2);
      }

      /* lightbox */
      .lightbox {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.93);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        cursor: pointer;
      }

      .lightbox-image {
        max-width: 90vw;
        max-height: 90vh;
        object-fit: contain;
        cursor: default;
        border-radius: var(--radius);
      }

      .lightbox-close {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        background: none;
        border: none;
        color: #fff;
        font-size: var(--text-h2);
        cursor: pointer;
        padding: 0.5rem;
        line-height: 1;
      }

      @media (max-width: 700px) {
        .entry-image-wrap,
        .entry.reverse .entry-image-wrap {
          float: none;
          width: 100%;
          margin: 0 0 var(--space-2);
        }
      }
    `,
  ];

  private renderEntry(entry: FeminismEntry, index: number) {
    const isEven = index % 2 === 1;
    return html`
      <article class="entry ${isEven ? "reverse" : ""}" aria-labelledby="fe-${entry.id}">
        <div
          class="entry-image-wrap"
          @click=${() => this.openLightbox(imageSrc(entry.image), entry.imageAlt)}
          role="button"
          tabindex="0"
          aria-label="Enlarge image: ${entry.imageAlt}"
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") this.openLightbox(imageSrc(entry.image), entry.imageAlt);
          }}
        >
          <img src=${imageSrc(entry.image)} srcset=${ifDefined(imageSrcset(entry.image))} sizes="(max-width: 980px) 100vw, 980px" alt="${entry.imageAlt}" loading="lazy" />
        </div>
        <div class="label">${entry.meta}</div>
        <h2 id="fe-${entry.id}" class="entry-title">${entry.title}</h2>
        <div class="entry-body">${unsafeHTML(entry.body)}</div>
        ${entry.pdf || entry.link ? html`
          <div class="entry-actions">
            ${entry.pdf ? html`
              <a
                class="btn"
                href="${entry.pdf.path}"
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <span aria-hidden="true">↓</span>
                <span>${entry.pdf.label}</span>
              </a>
              <p class="label quiet">${entry.pdf.disclaimer}</p>
            ` : null}
            ${entry.link ? html`
              <a
                class="btn"
                href="${entry.link.href}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>${entry.link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ` : null}
          </div>
        ` : null}
      </article>
    `;
  }

  render() {
    return html`
      <div class="page">
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Lifelong Feminist" }]}
          headline="Lifelong Feminist">
          <p slot="lead" class="perex">${LEAD}</p>
          <p>${unsafeHTML(INTRO)}</p>
        </mm-page-header>

        <div class="entries">
          ${feminismEntries.map((entry, i) => this.renderEntry(entry, i))}
        </div>
      </div>

      ${this.lightboxSrc
        ? html`
            <div class="lightbox" @click=${this.closeLightbox}>
              <button class="lightbox-close" @click=${this.closeLightbox} aria-label="Close">×</button>
              <img
                src="${this.lightboxSrc}"
                alt="${this.lightboxAlt}"
                class="lightbox-image"
                @click=${(e: Event) => e.stopPropagation()}
              />
            </div>
          `
        : null}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-feminism": MMFeminism;
  }
}
