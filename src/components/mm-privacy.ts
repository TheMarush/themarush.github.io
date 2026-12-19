import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import { navigate } from "../utils/navigate.js";
import { OPEN_COOKIE_SETTINGS } from "./mm-consent.js";
import "./mm-page-header.ts";

/*
 * DRAFT. Every <mark class="question"> is something that still needs an answer from Marie.
 * Remove them all before deploying.
 */
const q = (text: string) => html`<mark class="question">Question: ${text}</mark>`;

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
        <p>
          This site belongs to Marie Anna Mahdalová (Marush). If you have a question or want something deleted, write
          to me through the <a href="/contact/" @click=${this.goToContact}>contact form</a>.
          ${q("Do you want to list an email address here instead of (or as well as) the form? GDPR expects a clear way to reach you.")}
        </p>

        <h2>Analytics (PostHog)</h2>
        <p>
          I use <a href="https://posthog.com/privacy" target="_blank" rel="noopener">PostHog</a> to see which pages
          people visit and where they get stuck. Data goes to PostHog's EU servers.
          ${q("PostHog's EU cloud is hosted in Frankfurt, Germany. Can you confirm in your PostHog project settings that the project is on the EU cloud?")}
        </p>
        <p>When you first visit, a banner asks you to choose:</p>
        <ul>
          <li>
            <strong>Before you choose:</strong> PostHog isn't loaded at all. Nothing is sent and nothing is stored.
          </li>
          <li>
            <strong>If you accept:</strong> PostHog stores a random ID in a cookie and in your browser's storage, so it
            can tell that two visits came from the same browser. It records the pages you visit, what you click, and a
            replay of your visit (mouse movement, scrolling and what was on screen). Anything you type into a form is
            hidden in these replays. PostHog also sees your browser, device, the site you came from and a rough
            location worked out from your IP address.
          </li>
          <li>
            <strong>If you decline:</strong> no cookies and no replays. PostHog only counts which pages are visited,
            without cookies. To tell visits apart for a day, PostHog's server makes a one-way code from your IP address
            and browser details, which it can't turn back into those details.
          </li>
        </ul>
        <p>
          Your choice is remembered in your browser's storage (not a cookie), so the banner doesn't come back on every
          page. You can change it at any time:
          <button type="button" class="link" @click=${this.openCookieSettings}>Cookie settings</button>.
          If you withdraw consent, PostHog's cookie is deleted.
        </p>
        <p>
          ${q("How long should PostHog keep this data? Check the data retention settings in PostHog (events and session replays) and tell me the periods to write here.")}
          ${q("Is 'Discard client IP data' switched on in your PostHog project? If yes, I can say IP addresses are not stored.")}
        </p>

        <h2>Contact form (FormSubmit)</h2>
        <p>
          When you send a message, your name, email address and message go to
          <a href="https://formsubmit.co/" target="_blank" rel="noopener">FormSubmit</a>, a service that forwards them to
          my email inbox. I only use them to reply to you.
          ${q("Does FormSubmit keep a copy of submissions, and for how long? I couldn't verify this from here; please check their current terms.")}
          ${q("How long do you keep contact emails in your inbox? E.g. 'I delete them when the conversation is over' or 'after two years'.")}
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
            play. The preview pictures on the Podcast and Projects pages come from YouTube's image server, which sees your
            IP address when the page loads. See
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's privacy policy</a>.
          </li>
          <li>
            <strong>Imgur:</strong> one photo on the Projects and Cybersecurity pages is hosted on Imgur, which sees your IP
            address when the page loads.
            ${q("Would you like me to move this photo onto the site itself, so Imgur isn't involved?")}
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
          complain to a data protection authority; in the Czech Republic that is the
          <a href="https://uoou.gov.cz/" target="_blank" rel="noopener">Office for Personal Data Protection (ÚOOÚ)</a>.
          ${q("Is the Czech authority the right one to name? You mentioned living between two countries.")}
        </p>

        <p class="updated label quiet">Last updated: ${q("publication date")}</p>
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

      /* Draft-only: open questions for review */
      .question {
        display: block;
        margin: 0.5rem 0;
        padding: 0.35rem 0.6rem;
        background: rgba(245, 214, 61, 0.15);
        border-left: 3px solid #f5d63d;
        color: #f5d63d;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-privacy": MMPrivacy;
  }
}
