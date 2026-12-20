import { css, html, LitElement } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { shared } from "../styles/shared.js";
import type { Subject } from "../types/study.js";
import { imageSrc, imageSrcset } from "../utils/images.js";
import { navigate, withSlash } from "../utils/navigate.js";

@customElement("mm-subject")
export class MMSubject extends LitElement {
  @property({ type: Object })
  subject!: Subject;

  @state() private _lightboxOpen = false;

  private _closeLightbox() { this._lightboxOpen = false; }
  private _openLightbox() { this._lightboxOpen = true; }

  private _onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") this._closeLightbox();
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKeyDown);
  }

  render() {
    if (!this.subject) {
      return html``;
    }

    const hasLinks = this.subject.externalLink || this.subject.projectLink;

    return html`
      <section id="${this.subject.code.toLowerCase()}">
        <div class="subject-body">
          <div class="subject-text">
            <h2>${this.subject.code} ${this.subject.name}</h2>
            <p>${this.subject.description}</p>
          </div>
          ${this.subject.image
            ? html`<img
                class="subject-image"
                src=${imageSrc(this.subject.image)}
                srcset=${ifDefined(imageSrcset(this.subject.image))}
                sizes="260px"
                alt="${this.subject.name} certificate"
                loading="lazy"
                @click=${this._openLightbox}
              />`
            : ""}
        </div>
        ${this._lightboxOpen && this.subject.image
          ? html`<div class="lightbox-overlay" @click=${this._closeLightbox}>
              <button class="lightbox-close" @click=${this._closeLightbox} aria-label="Close">&#x2715;</button>
              <img class="lightbox-image" src=${imageSrc(this.subject.image)} alt="${this.subject.name} certificate" @click=${(e: Event) => e.stopPropagation()} />
            </div>`
          : ""}
        ${hasLinks
          ? html`
              <div class="btn-row">
                ${this.subject.externalLink
                  ? html`
                      <a
                        href="${this.subject.externalLink.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn"
                      >
                        ${this.subject.externalLink.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    `
                  : ""}
                ${this.subject.projectLink
                  ? html`
                      <a
                        href="${withSlash(this.subject.projectLink.url)}"
                        class="btn"
                        @click=${(e: Event) => {
                          e.preventDefault();
                          const link = this.subject.projectLink;
                          if (link) {
                            navigate(link.url);
                          }
                        }}
                      >
                        ${this.subject.projectLink.label}
                        <span aria-hidden="true">→</span>
                      </a>
                    `
                  : ""}
              </div>
            `
          : ""}
      </section>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      h2 {
        font-size: var(--text-h3);
      }

      .subject-body {
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);
      }

      .subject-text {
        flex: 1;
        min-width: 0;
      }

      .subject-image {
        flex-shrink: 0;
        width: 240px;
        height: auto;
        border-radius: var(--radius);
        object-fit: contain;
        cursor: pointer;
        transition: opacity 0.2s ease;
      }

      .subject-image:hover {
        opacity: 0.85;
      }

      .btn-row {
        margin-top: var(--space-2);
      }

      .lightbox-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: rgba(0, 0, 0, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: zoom-out;
        animation: fadeIn 0.2s ease-out;
      }

      .lightbox-close {
        position: fixed;
        top: 1.25rem;
        right: 1.5rem;
        background: none;
        border: none;
        color: #fff;
        font-size: var(--text-h2);
        line-height: 1;
        cursor: pointer;
        z-index: 1001;
      }

      .lightbox-image {
        max-width: 90vw;
        max-height: 90vh;
        border-radius: var(--radius);
        object-fit: contain;
        cursor: default;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @media (max-width: 600px) {
        .subject-body {
          flex-direction: column;
        }

        .subject-image {
          width: 100%;
          max-width: 260px;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-subject": MMSubject;
  }
}
