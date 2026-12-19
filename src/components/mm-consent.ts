import { css, html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { type Consent, getConsent, setConsent } from "../utils/analytics.js";
import { navigate } from "../utils/navigate.js";

/* Anything can reopen the banner (e.g. "Cookie settings" in the footer) by dispatching this on window */
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

@customElement("mm-consent")
export class MMConsent extends LitElement {
  /* Shown until someone chooses, and again whenever they open the cookie settings */
  @state() private open = getConsent() === null;

  private onOpen = () => {
    this.open = true;
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(OPEN_COOKIE_SETTINGS, this.onOpen);
  }

  disconnectedCallback() {
    window.removeEventListener(OPEN_COOKIE_SETTINGS, this.onOpen);
    super.disconnectedCallback();
  }

  private choose(consent: Consent) {
    this.open = false;
    void setConsent(consent);
  }

  private onPrivacyClick(e: MouseEvent) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate("/privacy/");
  }

  render() {
    if (!this.open) return "";
    const current = getConsent();
    return html`
      <section class="banner" role="region" aria-label="Cookie choice">
        <p>
          Can I use cookies to see how people use this site? If you accept, PostHog records clicks and screen
          sessions (anything you type into forms stays hidden). If you decline, I only count page visits, without
          cookies. <a href="/privacy/" @click=${this.onPrivacyClick}>Privacy</a>
        </p>
        ${current ? html`<p class="current">Your current choice: ${current === "granted" ? "accepted" : "declined"}.</p>` : ""}
        <div class="actions">
          <button type="button" @click=${() => this.choose("granted")}>Accept</button>
          <button type="button" @click=${() => this.choose("denied")}>Decline</button>
        </div>
      </section>
    `;
  }

  static styles = css`
    .banner {
      position: fixed;
      left: 50%;
      bottom: 1rem;
      transform: translateX(-50%);
      z-index: 200;
      box-sizing: border-box;
      width: min(36rem, calc(100vw - 2rem));
      padding: 1rem 1.25rem;
      background: rgba(12, 12, 12, 0.97);
      border: 1px solid rgba(82, 200, 244, 0.35);
      border-radius: 0.5rem;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
      color: #d1d5db;
      font-size: 0.9rem;
      line-height: 1.55;
    }

    p {
      margin: 0 0 0.75rem;
    }

    .current {
      color: #9ca3af;
    }

    a {
      color: #52c8f4;
      text-decoration: underline;
    }

    .actions {
      display: flex;
      gap: 0.75rem;
    }

    /* Both choices look exactly the same, so neither is nudged */
    button {
      flex: 1;
      padding: 0.5rem 0.75rem;
      border: none;
      border-radius: 0.3rem;
      font: inherit;
      font-weight: bold;
      cursor: pointer;
      background-color: var(--button-bg, #52c8f4);
      color: var(--button-color, #000);
      transition: background-color var(--transition-time, 0.5s) ease, color var(--transition-time, 0.5s) ease;
    }

    button:hover {
      background-color: #0b76b4;
      color: #fff;
    }

    button:focus-visible {
      outline: 3px solid #f1f5f9;
      outline-offset: 2px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-consent": MMConsent;
  }
}
