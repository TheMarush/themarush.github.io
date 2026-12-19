import { css, html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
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
        ${current ? html`<p class="label">Your current choice: ${current === "granted" ? "accepted" : "declined"}.</p>` : ""}
        <div class="actions">
          <button type="button" class="btn" @click=${() => this.choose("granted")}>Accept</button>
          <button type="button" class="btn" @click=${() => this.choose("denied")}>Decline</button>
        </div>
      </section>
    `;
  }

  static styles = [
    shared,
    css`
      .banner {
        position: fixed;
        left: 50%;
        bottom: 1rem;
        transform: translateX(-50%);
        z-index: 200;
        width: min(38rem, calc(100vw - 2rem));
        padding: var(--space-2) var(--space-3);
        background: var(--surface);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
      }

      .actions {
        display: flex;
        gap: var(--space-2);
        margin-top: var(--space-2);
      }

      /* Both choices look exactly the same, so neither is nudged */
      .btn {
        flex: 1;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-consent": MMConsent;
  }
}
