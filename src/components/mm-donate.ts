import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import "./mm-page-header.ts";

@customElement("mm-donate")
export class MMDonate extends LitElement {
  render() {
    return html`
      <div class="page">
        <mm-page-header .crumbs=${[{ label: "Support" }]} headline="Support My Journey">
          <p slot="lead" class="perex">making dreams come true, one step at a time.</p>
        </mm-page-header>

        <div class="donate-layout">
          <div class="donate-body">
            <p>Hi loves! I'm Marie, an Information Science student living between two countries, juggling 2-3 jobs at a time, volunteering at NGOs, and somehow still finding the hours to chase something bigger.</p>

            <p class="callout">My shop is finally here! Every single piece is hand-drawn by me, which still feels wild to say out loud. I chose Tpop because they actually do things right: organic materials, water-based inks, zero plastic, nothing made until someone wants it. It is small and it is mine and it is really bloody good. If something speaks to you, it is there.</p>

            <p>When I'm not working to cover rent and food, I'm studying. When I'm not studying, I'm building. Right now I'm working on an app designed specifically for neurodivergent people, something I believe can genuinely make a difference in how they navigate everyday life. It's the kind of project that doesn't pay yet, but feels too important to put down.</p>

            <p>My life isn't glamorous. I don't live extravagantly, most of what I earn goes straight to the basics. But between the paid side quests that keep the lights on, the volunteer work that keeps me grounded, and the degree I'm determined to finish, I'm building something real, slowly and steadily.</p>

            <p>Your support here helps me cover the essentials while protecting the time and energy I need to keep going. Even a small contribution means one less thing to stress about, and one step closer to a career where I can connect people, knowledge, and creativity in ways that actually matter.</p>

            <p>And if you're going through a tough time yourself, please keep your money. Truly. Your presence and encouragement already mean the world to me.</p>
          </div>

          <aside class="cta-sidebar">
            ${["✦", "✧", "✦", "✧", "✦", "✧"].map((star) => html`<span class="sparkle" aria-hidden="true">${star}</span>`)}
            <div class="cta">
              <span class="label">Hand-drawn shop</span>
              <a
                href="https://the-marush.tpopsite.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="btn"
              >
                Visit the shop
              </a>
            </div>

            <div class="cta">
              <a
                href="https://buymeacoffee.com/TheMarushka"
                target="_blank"
                rel="noopener noreferrer"
                class="btn"
              >
                Buy me a coffee
              </a>
              <img src="/qr-code.png" alt="QR code to Buy Me a Coffee" class="qr-code" />
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .donate-layout {
        display: grid;
        grid-template-columns: minmax(0, var(--measure)) 13.5rem;
        gap: var(--space-4);
        align-items: start;
        margin-top: var(--space-4);
      }

      /* ── sidebar ── */
      .cta-sidebar {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .cta {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-2);
      }

      .cta .btn {
        width: 100%;
      }

      .qr-code {
        width: 120px;
        height: 120px;
        border-radius: var(--radius);
      }

      /* ── glitter: stars in the rainbow's colours, twinkling around the buttons ── */
      .sparkle {
        position: absolute;
        line-height: 1;
        pointer-events: none;
        animation: twinkle 2.4s ease-in-out infinite;
      }

      .sparkle:nth-child(1) { top: -1.1rem; left: 14%; font-size: 1.3rem; color: var(--rainbow-3); }
      .sparkle:nth-child(2) { top: -0.4rem; right: 2%; font-size: 1rem; color: var(--rainbow-1); animation-delay: 0.5s; }
      .sparkle:nth-child(3) { top: 32%; left: -0.4rem; font-size: 1.2rem; color: var(--rainbow-4); animation-delay: 1s; }
      .sparkle:nth-child(4) { top: 60%; right: 4%; font-size: 1.1rem; color: var(--accent); animation-delay: 1.5s; }
      .sparkle:nth-child(5) { bottom: 10%; left: 6%; font-size: 1.2rem; color: var(--rainbow-2); animation-delay: 0.8s; }
      .sparkle:nth-child(6) { bottom: -1rem; right: 16%; font-size: 1.2rem; color: var(--rainbow-3); animation-delay: 1.9s; }

      @keyframes twinkle {
        0%, 100% { opacity: 0.15; transform: scale(0.75) rotate(0deg); }
        50% { opacity: 1; transform: scale(1.25) rotate(25deg); }
      }

      @media (prefers-reduced-motion: reduce) {
        .sparkle {
          opacity: 0.7;
          animation: none;
        }
      }

      /* ── mobile ── */
      @media (max-width: 720px) {
        .donate-layout {
          grid-template-columns: minmax(0, 1fr);
        }

        .cta-sidebar {
          flex-direction: row;
          flex-wrap: wrap;
        }

        .cta {
          flex: 1 1 180px;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-donate": MMDonate;
  }
}
