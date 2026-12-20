import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import { navigate } from "../utils/navigate.js";
import { OPEN_COOKIE_SETTINGS } from "./mm-consent.js";
import "./mm-page-header.ts";

/* Change this whenever the text below changes */
const LAST_UPDATED = "20 December 2026";

@customElement("mm-privacy")
export class MMPrivacy extends LitElement {
  private openCookieSettings() {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS));
  }

  private goToContact(e: MouseEvent) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate("/contact/");
  }

  render() {
    return html`
      <div class="page">
        <mm-page-header .crumbs=${[{ label: "Privacy" }]} headline="Privacy">
          <p slot="lead" class="perex">
            The short version: I don't sell anything about you, I don't run ads, and I only use cookies if you say yes.
          </p>
        </mm-page-header>
        <div class="prose">
          <p class="first">
            Here is everything this site collects, who else is involved, and how to change your mind.
          </p>

          <h2>Who runs this site</h2>
          <p>
            This site belongs to Marie Anna Mahdalová (Marush). If you have a question or want something deleted, write to
            me through the <a href="/contact/" @click=${this.goToContact}>contact form</a>.
          </p>

          <h2>Analytics (PostHog)</h2>
          <p>
            I use <a href="https://posthog.com/privacy" target="_blank" rel="noopener">PostHog</a> to see which pages
            people visit and how fast they load. The data is stored on PostHog's EU servers in Frankfurt, Germany, and
            doesn't leave the EU. I don't record your clicks or your screen.
          </p>
          <p>When you first visit, a banner asks you to choose:</p>
          <ul>
            <li>
              <strong>Before you choose:</strong> PostHog isn't loaded at all. Nothing is sent and nothing is stored.
            </li>
            <li>
              <strong>If you accept:</strong> PostHog stores a random ID in a cookie and in your browser's storage, so it
              can tell that two visits came from the same browser.
            </li>
            <li>
              <strong>If you decline:</strong> no cookies. To tell visits apart for a day, PostHog's server makes a one-way
              code from your IP address and browser details, which it can't turn back into those details.
            </li>
          </ul>
          <p>Either way, for each page you open PostHog receives:</p>
          <ul>
            <li>
              the page (address and title) and the site or link you came from, including campaign tags in the link if there
              are any
            </li>
            <li>
              your browser and its version, operating system, device type, screen and window size, and browser language
            </li>
            <li>how fast the page loaded (performance measurements)</li>
            <li>
              an approximate location (country, region, city, postcode and time zone), worked out from your IP address
            </li>
          </ul>
          <p>
            Your IP address itself is not stored. PostHog uses it for a moment to estimate the location and then throws it
            away. PostHog also checks whether a visit comes from a bot.
          </p>
          <p>Analytics data is deleted after one year.</p>
          <p>
            Your choice is remembered in your browser's storage (not a cookie), so the banner doesn't come back on every
            page. You can change it at any time:
            <button type="button" class="link" @click=${this.openCookieSettings}>Cookie settings</button>.
            If you withdraw consent, PostHog's cookie is deleted.
          </p>

          <h2>Contact form (FormSubmit)</h2>
          <p>
            When you send a message, your name, email address and message go to
            <a href="https://formsubmit.co/" target="_blank" rel="noopener">FormSubmit</a>, a service that forwards them
            to my email inbox. FormSubmit keeps a copy in its archive for 30 days. I only use your message to reply to
            you, and I delete our emails once the conversation is over, at the latest after two years.
          </p>

          <h2>Embedded content</h2>
          <ul>
            <li>
              <strong>Miro:</strong> the disinformation map on the About page is a Miro board. It only loads when you open
              the map. From then on Miro receives your IP address and may set its own cookies, under
              <a href="https://miro.com/legal/privacy-policy/" target="_blank" rel="noopener">Miro's privacy policy</a>.
            </li>
            <li>
              <strong>YouTube:</strong> podcast episodes use YouTube's privacy-enhanced mode and only load when you press
              play. The preview pictures on the Podcast and Projects pages come from YouTube's image server, which sees
              your IP address when the page loads. See
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's privacy policy</a>.
            </li>
          </ul>

          <h2>Hosting</h2>
          <p>
            The site is hosted on GitHub Pages. GitHub may log visitors' IP addresses for security, under
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a>.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask me what I have about you, ask me to correct or delete it, or object to how I use it. You can also
            complain to a data protection authority in the EU country where you live or work, or where you think the
            problem happened. I live between Austria and the Czech Republic, so the two closest ones are Austria's
            <a href="https://www.dsb.gv.at/" target="_blank" rel="noopener">Datenschutzbehörde</a> and the Czech
            <a href="https://uoou.gov.cz/" target="_blank" rel="noopener">Office for Personal Data Protection, ÚOOÚ</a>.
          </p>

          <p class="updated label quiet">Last updated: ${LAST_UPDATED}</p>
        </div>
      </div>
    `;
  }

  static styles = [
    shared,
    css`
      .first {
        margin-top: var(--space-3);
      }

      h2 {
        margin-top: var(--space-4);
      }

      .updated {
        margin-top: var(--space-4);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-privacy": MMPrivacy;
  }
}
