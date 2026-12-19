import { css, html, LitElement } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import type { Racoon } from "./components/mm-racoon.js";
import "./components/mm-button.ts";
import "./components/mm-modal.ts";
import "./components/mm-menu.ts";
import "./components/mm-racoon.ts";
import "./components/mm-consent.ts";
import { OPEN_COOKIE_SETTINGS } from "./components/mm-consent.js";
import { galleryImages } from "./data/gallery.js";
import { semester1, semester2, semester3, semester4 } from "./data/semesters.js";
import { testimonials } from "./data/testimonials.js";
import { initAnalytics } from "./utils/analytics.js";
import { ModalController } from "./utils/modal.js";
import { navigate } from "./utils/navigate.js";

initAnalytics();

/* Only the page being shown is rendered; its code (and so its images) loads the first time it's opened */
const PAGE_LOADERS: Record<string, () => Promise<unknown>> = {
  home: () => import("./components/mm-home.ts"),
  gallery: () => import("./components/mm-gallery.ts"),
  about: () => import("./components/mm-about.ts"),
  projects: () => import("./components/mm-projects.ts"),
  "ai-view": () => import("./components/mm-ai-view-index.ts"),
  feminism: () => import("./components/mm-feminism.ts"),
  ijf26: () => import("./components/mm-ijf26.ts"),
  cybersecurity: () => import("./components/mm-cybersecurity.ts"),
  "good-enough": () => import("./components/mm-good-enough.ts"),
  "eu-careers": () => import("./components/mm-eu-careers.ts"),
  "head-in-the-clouds": () => import("./components/mm-head-in-the-clouds.ts"),
  podcast: () => import("./components/mm-podcast.ts"),
  testimonials: () => import("./components/mm-testimonials.ts"),
  contact: () => import("./components/mm-contact.ts"),
  study: () => import("./components/mm-study.ts"),
  donate: () => import("./components/mm-donate.ts"),
  privacy: () => import("./components/mm-privacy.ts"),
  semester1: () => import("./components/mm-semester.ts"),
  semester2: () => import("./components/mm-semester.ts"),
  semester3: () => import("./components/mm-semester.ts"),
  semester4: () => import("./components/mm-semester.ts"),
};

@customElement("mm-app")
export class App extends LitElement {
  private modal = new ModalController(this);
  @query("mm-racoon") private racoon!: Racoon;

  /* Slot name of the page being shown, reported by <mm-menu> from the URL */
  @state() private activePage = "";

  private onRouteChange = (e: CustomEvent<{ activeItem: string }>) => {
    this.activePage = e.detail.activeItem;
    void PAGE_LOADERS[this.activePage]?.();
  };

  private onPrivacyClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate("/privacy/");
  };

  private renderPage() {
    const page = this.activePage;
    return page ? html`<div slot=${page}>${this.pageContent(page)}</div>` : "";
  }

  private pageContent(page: string) {
    switch (page) {
      case "home":
        return html`<mm-home></mm-home>`;
      case "gallery":
        return html`<mm-gallery .images=${galleryImages}></mm-gallery>`;
      case "about":
        return html`<mm-about></mm-about>`;
      case "projects":
        return html`<mm-projects></mm-projects>`;
      case "ai-view":
        return html`<mm-ai-view-index></mm-ai-view-index>`;
      case "feminism":
        return html`<mm-feminism></mm-feminism>`;
      case "ijf26":
        return html`<mm-ijf26></mm-ijf26>`;
      case "cybersecurity":
        return html`<mm-cybersecurity></mm-cybersecurity>`;
      case "good-enough":
        return html`<mm-good-enough></mm-good-enough>`;
      case "eu-careers":
        return html`<mm-eu-careers></mm-eu-careers>`;
      case "head-in-the-clouds":
        return html`<mm-head-in-the-clouds></mm-head-in-the-clouds>`;
      case "podcast":
        return html`<mm-podcast></mm-podcast>`;
      case "testimonials":
        return html`<mm-testimonials .testimonials=${testimonials}></mm-testimonials>`;
      case "contact":
        return html`<mm-contact @jackie-click=${(e: CustomEvent) => {
          this.modal.show("Why you not listen?", e.detail.imageUrl);
        }}></mm-contact>`;
      case "study":
        return html`<mm-study .semesters=${[semester1, semester2, semester3, semester4]}></mm-study>`;
      case "donate":
        return html`<mm-donate></mm-donate>`;
      case "privacy":
        return html`<mm-privacy></mm-privacy>`;
      case "semester1":
        return html`<mm-semester .semester=${semester1}></mm-semester>`;
      case "semester2":
        return html`<mm-semester .semester=${semester2}></mm-semester>`;
      case "semester3":
        return html`<mm-semester .semester=${semester3}></mm-semester>`;
      case "semester4":
        return html`<mm-semester .semester=${semester4}></mm-semester>`;
      case "semester5":
        return html`
          <div class="section-container">
            <h2 class="section-title">Semester 5</h2>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
          </div>
        `;
      default:
        return "";
    }
  }

  render() {
    return html`
      ${
        this.modal.isOpen
          ? html`
        <mm-modal
          message=${this.modal.message}
          image=${this.modal.image}
          .closing=${this.modal.isClosing}
          @close=${() => this.modal.close()}
          @modal-image-click=${() => this.modal.updateImage(this.racoon.advance())}>
        </mm-modal>
      `
          : ""
      }
      <div class="side-art left" aria-hidden="true"></div>
      <div class="side-art right" aria-hidden="true"></div>
      <div class="main">
        <mm-menu
          .items=${[
            { id: "home", label: "Home", hideInNav: true },
            { id: "projects", label: "Projects" },
            { id: "about", label: "About" },
            { id: "testimonials", label: "Testimonials" },
            { id: "gallery", label: "Gallery" },
            { id: "study", label: "Study" },
            { id: "contact", label: "Contact" },
            { id: "donate", label: "Support" },
            { id: "privacy", label: "Privacy", hidden: true },
          ]}
          @route-change=${this.onRouteChange}
          position="left">
          <div slot="header-end" class="header-social">
            <a href="https://github.com/TheMarush" target="_blank" rel="noopener" aria-label="GitHub" class="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/the.marush.eu/" target="_blank" rel="noopener" aria-label="Instagram" class="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/marie-anna-mahdalov%C3%A1/" target="_blank" rel="noopener" aria-label="LinkedIn" class="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
          ${this.renderPage()}
        </mm-menu>
        <footer class="site-footer">
          <a href="/privacy/" @click=${this.onPrivacyClick}>Privacy</a>
          <span aria-hidden="true">·</span>
          <button type="button" @click=${() => window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS))}>Cookie settings</button>
        </footer>
      </div>
      <mm-racoon @racoon-click=${(e: CustomEvent<{ imageUrl: string }>) => {
        this.modal.show("", e.detail.imageUrl);
      }}></mm-racoon>
      <mm-consent></mm-consent>
    `;
  }

  static styles = css`
    :host {
      display: flex;
      width: 100%;
      height: 100%;
      margin: 0.5rem;
    }

    .header-social {
      display: flex;
      align-items: center;
      gap: 0.375rem;
    }

    .social-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      color: #6b7280;
      border-radius: 4px;
      text-decoration: none;
      transition: color 0.2s ease, transform 0.2s ease;
    }

    .social-icon:hover {
      color: #f1f5f9;
      transform: scale(1.15);
    }

    @media (max-width: 767px) {
      .header-social {
        gap: 0.125rem;
      }

      .social-icon {
        width: 1.75rem;
        height: 1.75rem;
      }
    }

    /* Decorative drawings in the empty desktop gutters beside the 980px content column */
    .side-art {
      display: none;
    }

    @media (min-width: 1400px) {
      .side-art {
        --gutter: calc((100vw - 1040px) / 2);
        --art-width: clamp(120px, calc(var(--gutter) - 80px), 180px);
        display: block;
        position: fixed;
        top: 4rem;
        bottom: 0;
        width: var(--art-width);
        background: url("/side-art/ladder-clouds.webp") center top / 100% auto repeat-y;
        mix-blend-mode: screen;
        opacity: 0.28;
        pointer-events: none;
        user-select: none;
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 3rem, #000 calc(100% - 8rem), transparent);
        mask-image: linear-gradient(to bottom, transparent, #000 3rem, #000 calc(100% - 8rem), transparent);
      }

      .side-art.left {
        left: calc((var(--gutter) - var(--art-width)) / 2);
      }

      .side-art.right {
        right: calc((var(--gutter) - var(--art-width)) / 2);
        transform: scaleX(-1);
      }
    }

    /* Small and muted, like the nav icons */
    .site-footer {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.5rem;
      padding: 2.5rem 1rem 1.5rem;
      font-size: 0.85rem;
      color: #6b7280;
    }

    .site-footer a,
    .site-footer button {
      padding: 0;
      border: none;
      background: none;
      font: inherit;
      font-weight: 400;
      color: #6b7280;
      cursor: pointer;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    .site-footer a:hover,
    .site-footer button:hover {
      color: #f1f5f9;
    }

    .main {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
    }

    .section-container {
      padding: 1.5rem 1rem;
      max-width: 980px;
      margin: 0 auto;
    }

    .section-title {
      margin: 0 0 1.5rem 0;
      font-size: 2rem;
      font-weight: 700;
      color: var(--button-bg, #52C8F4);
      border-bottom: 2px solid var(--button-bg, #52C8F4);
      padding-bottom: 0.5rem;
    }

    @media (max-width: 768px) {
      .section-container {
        padding: 1rem;
      }

      .section-title {
        font-size: 1.5rem;
      }
    }
  `;
}
