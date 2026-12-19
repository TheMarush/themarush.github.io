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
