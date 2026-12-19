import { css, html, LitElement, nothing, svg } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { type Artwork, artSrcset, artWebp, artworks } from "../data/art.js";
import { shared } from "../styles/shared.js";
import type { MMArtLightbox } from "./mm-art-lightbox.js";
import "./mm-art-lightbox.ts";
import { navigate, withSlash } from "../utils/navigate.js";
import { underline } from "../utils/underline.js";
import "./mm-page-header.ts";

const INSTAGRAM = "https://www.instagram.com/the.marush.eu/";
const LINKEDIN = "https://www.linkedin.com/in/marie-anna-mahdalov%C3%A1/";

interface Way {
  title: string;
  text: string;
  /* Decides the card's colour */
  role: "artist" | "advocate" | "scientist";
  art?: Artwork;
  /* Hand-drawn line along the top of the card, in a 320 × 16 box */
  line: string;
  links: { label: string; href: string }[];
}

const artBySrc = (src: string) => artworks.find((a) => a.src === src);

/* Pick a door. Each card takes one colour from the opening art's rainbow, and one artwork. */
const WAYS: Way[] = [
  {
    title: "Artist",
    text: "Drawing, painting, and the “Organized Chaos” collection.",
    role: "artist",
    art: artBySrc("/art/rooster-with-drawing.jpg"),
    line: "M3 9 C 45 4, 85 13, 130 8 S 205 4, 245 9 S 295 11, 317 6",
    links: [
      { label: "Gallery", href: "/gallery" },
      { label: "Shop", href: "https://the-marush.tpopsite.com/" },
    ],
  },
  {
    title: "Advocate",
    text: "Feminism, human rights, and honest conversations about mental health.",
    role: "advocate",
    art: artBySrc("/art/figure-and-mirror.jpg"),
    line: "M3 7 C 35 12, 75 4, 120 8 S 190 13, 235 7 S 290 5, 317 10",
    links: [
      { label: "Lifelong Feminist", href: "/projects/feminism" },
      { label: "Mahdalky podcast", href: "/projects/podcast" },
      { label: "EU Careers Ambassador", href: "/projects/eu-careers" },
    ],
  },
  {
    title: "Information scientist",
    text: "AI (LLMs), data, cybersecurity, and the people they affect.",
    role: "scientist",
    art: artBySrc("/art/ladder-to-the-stars.jpg"),
    line: "M3 10 C 55 5, 95 11, 145 7 S 215 11, 260 6 S 300 8, 317 9",
    links: [
      { label: "Good Enough", href: "/projects/good-enough" },
      { label: "Cybersecurity Seminars", href: "/projects/cybersecurity" },
      { label: "Study", href: "/study" },
    ],
  },
];

const isExternal = (href: string) => /^https?:\/\//.test(href);

@customElement("mm-home")
export class MMHome extends LitElement {
  @state() private openingLoaded = false;
  @query("mm-art-lightbox") private lightbox!: MMArtLightbox;
  @query(".opening img") private openingImg!: HTMLImageElement;

  firstUpdated() {
    // The image may already be cached and decoded before Lit attached the load listener
    if (this.openingImg?.complete) this.revealOpening();
  }

  private revealOpening() {
    this.openingLoaded = true;
  }

  /* Client-side routing for internal links, but leave ctrl/cmd/middle clicks to the browser */
  private go(e: MouseEvent, href: string) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    navigate(href);
  }

  private link(href: string, content: unknown, className = "") {
    return isExternal(href)
      ? html`<a class=${className} href=${href} target="_blank" rel="noopener">${content}</a>`
      : html`<a class=${className} href=${withSlash(href)} @click=${(e: MouseEvent) => this.go(e, href)}>${content}</a>`;
  }

  private openArt(art: Artwork) {
    this.lightbox.show([art]);
  }

  render() {
    return html`
      <div class="opening ${this.openingLoaded ? "loaded" : ""}">
        <img
          src="/home/opening-1024.webp"
          srcset="/home/opening-640.webp 640w, /home/opening-1024.webp 1024w, /home/opening-1600.webp 1600w, /home/opening-2048.webp 2048w"
          sizes="(min-width: 1040px) 1040px, 100vw"
          width="2048"
          height="1403"
          fetchpriority="high"
          alt="Digital drawing by Marush: patterned curtains drawn back to reveal hand-drawn flowers growing on a rainbow."
          @load=${this.revealOpening}
          @error=${this.revealOpening} />
      </div>

      <div class="page">
        ${this.renderManifesto()} ${this.renderWays()} ${this.renderTalk()}
      </div>

      <mm-art-lightbox></mm-art-lightbox>
    `;
  }

  private renderManifesto() {
    return html`
      <section class="manifesto">
        <mm-page-header headline="Organized chaos, on purpose.">
          <p slot="lead" class="perex">
            I am The Marush: <span class="artist">artist</span>, <span class="advocate">advocate</span>,
            <span class="scientist">information scientist</span>.
          </p>
        </mm-page-header>
        <p>
          I notice things. The pattern in the noise, the quiet person in the loud room, the feeling
          underneath the facts. Then I turn it into something you can hold: a drawing, a workshop, a
          conversation that stays with you.
        </p>
        <p>
          I spent twenty years surviving before I learned how to live. So I know how heavy the world can
          feel, how dark the news gets, how loud everyone is online.
        </p>
        <p>
          But there's another way to see it. I found it, and I want to show it to you. To help you stop
          waiting for the perfect moment.
        </p>
        <p>You're allowed to be more than one thing. I'm about seven.</p>
        <p class="okay perex">It's okay.</p>
      </section>
    `;
  }

  /* Artwork at the top of a card. Tapping it opens the piece large, with its details. */
  private renderCardArt(art: Artwork | undefined) {
    if (!art) return nothing;
    return html`
      <button type="button" class="card-art" aria-haspopup="dialog" @click=${() => this.openArt(art)}>
        <img
          src=${artWebp(art, 800)}
          srcset=${artSrcset(art)}
          sizes="120px"
          width=${art.width}
          height=${art.height}
          loading="lazy"
          decoding="async"
          alt=${art.alt} />
      </button>
    `;
  }

  /* Hand-drawn line that stretches to the width of its box */
  private renderLine(d: string) {
    return html`
      <svg class="card-line" viewBox="0 0 320 16" preserveAspectRatio="none" aria-hidden="true">
        ${svg`<path stroke="currentColor" d=${d} />`}
      </svg>
    `;
  }

  private renderSocial(label: string, href: string) {
    return html`
      <a class="plain social" href=${href} target="_blank" rel="noopener"><span>${label}${underline()}</span></a>
    `;
  }

  private renderWays() {
    return html`
      <section class="section" aria-labelledby="ways-title">
        <h2 id="ways-title">Pick a door</h2>
        <ul class="cards">
          ${WAYS.map(
            (way) => html`
              <li class="card ${way.role}">
                ${this.renderLine(way.line)}
                <h3>${way.title}</h3>
                <p>${way.text}</p>
                <div class="card-row">
                  ${this.renderCardArt(way.art)}
                  <ul class="card-links">
                    ${way.links.map(
                      (l) => html`<li>${this.link(l.href, html`${l.label} ${isExternal(l.href) ? "↗" : "→"}`)}</li>`,
                    )}
                  </ul>
                </div>
              </li>
            `,
          )}
        </ul>
        <p class="more">${this.link("/projects", "All projects →")}</p>
      </section>
    `;
  }

  private renderTalk() {
    return html`
      <section class="section talk" aria-labelledby="talk-title">
        <h2 id="talk-title">Find me here</h2>
        <div class="socials">
          ${this.renderSocial("Instagram", INSTAGRAM)} ${this.renderSocial("LinkedIn", LINKEDIN)}
        </div>
        <p class="more">${this.link("/contact", "Other ways to reach me →")}</p>
      </section>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }

      /* The three roles, each in its own colour, on the cards and in the lead sentence */
      .artist { --accent: var(--red); }
      .advocate { --accent: var(--green); }
      .scientist { --accent: var(--blue); }

      /* ── 1. Opening art ── */
      .opening {
        max-width: calc(var(--page-width) - 2 * var(--page-pad));
        margin: 0 auto;
        overflow: hidden;
        background: #111;
      }

      .opening img {
        display: block;
        width: 100%;
        height: auto;
        opacity: 0;
        transform: scale(1.05);
        transition:
          opacity 1.2s ease,
          transform 2.2s cubic-bezier(0.2, 0.7, 0.2, 1);
      }

      .opening.loaded img {
        opacity: 1;
        transform: none;
      }

      /* ── 2. Manifesto ── */
      .perex span {
        color: var(--accent);
      }

      .manifesto mm-page-header {
        margin-bottom: var(--space-3);
      }

      /* The quiet final beat */
      .manifesto .okay {
        margin-top: var(--space-4);
        padding-top: var(--space-3);
        border-top: 1px solid var(--border);
      }

      .more {
        margin-top: var(--space-3);
      }

      /* ── 3. Pick a door ── */
      .cards {
        list-style: none;
        margin: var(--space-3) 0 0;
        padding: 0;
        display: grid;
        gap: var(--space-3);
      }

      @media (min-width: 768px) {
        .cards {
          grid-template-columns: repeat(3, 1fr);
        }

        /* Subgrid: titles, texts and art rows line up across all three cards */
        .cards > .card {
          display: grid;
          grid-row: span 3;
          grid-template-rows: subgrid;
          row-gap: 0;
          align-content: start;
        }
      }

      .card {
        position: relative;
        display: flex;
        flex-direction: column;
        padding: calc(var(--space-3) + 5px) var(--space-3) var(--space-3);
        /* A faint glow under the line, like light spilling from the opening art */
        background:
          radial-gradient(
            ellipse 75% 5.5rem at 50% 0,
            color-mix(in srgb, var(--accent) 15%, transparent),
            transparent
          ),
          var(--surface);
        border: 1px solid var(--border);
        border-top: 0;
        border-radius: var(--radius);
      }

      /* Hand-drawn line along the top of the card */
      .card-line {
        position: absolute;
        top: -0.45rem;
        left: 0;
        width: 100%;
        height: 0.9rem;
        overflow: visible;
        fill: none;
        color: var(--accent);
        stroke-width: 4;
        stroke-linecap: round;
        pointer-events: none;
      }

      .card-line path {
        /* Keeps the pen width even when the line is stretched */
        vector-effect: non-scaling-stroke;
      }

      .card p {
        margin-bottom: var(--space-3);
      }

      /* Small artwork on the left, the card's links beside it on the right */
      .card-row {
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
      }

      /*
       * Every card's art sits in the same small frame, so the three cards line up.
       * The pieces are white lines on black: the overlay multiplies the white into the card's colour,
       * and the screen blend makes the black disappear into the card.
       */
      .card-art {
        position: relative;
        flex: 0 0 auto;
        display: block;
        width: 6.5rem;
        aspect-ratio: 4 / 5;
        /* Without this, a tall piece stretches its frame past the shared aspect ratio */
        min-height: 0;
        overflow: hidden;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: #000;
        mix-blend-mode: screen;
        cursor: zoom-in;
      }

      .card-art::after {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--accent);
        mix-blend-mode: multiply;
        pointer-events: none;
      }

      .card-art img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        transition: transform 0.4s ease;
      }

      .card-art:hover img {
        transform: scale(1.03);
      }

      .card-links {
        flex: 1;
        min-width: 0;
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.6rem;
      }

      /* ── 4. Find me here ── */
      .talk {
        text-align: center;
      }

      .talk p {
        margin-inline: auto;
      }

      .socials {
        display: flex;
        justify-content: center;
        gap: var(--space-3);
      }

      /* Comfortable to tap: at least 44px in both directions */
      a.social {
        display: inline-flex;
        align-items: center;
        min-width: 2.75rem;
        min-height: 3rem;
        padding: 0 var(--space-1);
        color: var(--accent);
      }

      a.social:hover {
        color: var(--paper);
      }

      .social .underline {
        /* As wide as the word: without this, the drawing's own size would stretch the link */
        width: 0;
        min-width: 100%;
        height: 0.6rem;
        stroke-width: 2.5;
      }

      @media (prefers-reduced-motion: reduce) {
        .opening img {
          opacity: 1;
          transform: none;
        }

        .card-art:hover img {
          transform: none;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-home": MMHome;
  }
}
