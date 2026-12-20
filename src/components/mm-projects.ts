import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { shared } from "../styles/shared.js";
import { imageSrc, imageSrcset } from "../utils/images.js";
import { navigate, takePendingAnchor, withSlash } from "../utils/navigate.js";
import "./mm-page-header.ts";

type Story = {
  id: string;
  href: string;
  img: string;
  alt: string;
  year: string;
  title: string;
  deck: string;
  cta?: string;
  /* Lead = wide headline story at the top of the grid */
  lead?: boolean;
  /* object-position, for photos whose subject sits above the middle */
  crop?: string;
};

/* Stories after this many are rendered as a full-width list instead of the grid */
const GRID_COUNT = 5;

const STORIES: Story[] = [
  {
    id: "eu-ambassador-title",
    href: "/projects/eu-careers",
    img: "/eu-careers/prague-training.jpg",
    alt: "EU Careers Student Ambassadors at Czernin Palace, Prague",
    year: "2026–2027",
    title: "EU Careers Ambassador",
    deck: "One of the students explaining to other students that working for the EU is a real job you can actually apply for. Training done in Prague. Now the actual work starts, at MUNI.",
    lead: true,
    crop: "top",
  },
  {
    id: "head-in-the-clouds-title",
    href: "/projects/head-in-the-clouds",
    img: "/head-in-the-clouds/stay-bubbly-card.jpg",
    alt: "Hand-drawn blue fish with yellow fins and bubbles, by Marush",
    year: "2026",
    title: "Head in the clouds, plan in hand",
    deck: "Three personality tests tried to tell me who I am. One of them got it very wrong.",
    cta: "Read the story",
  },
  {
    id: "good-enough-title",
    href: "/projects/good-enough",
    img: "/good-enough/Q5.png",
    alt: "Good Enough app conversation screenshot",
    year: "2026",
    title: "Good Enough",
    deck: "A planning companion for people with AuDHD, built over one semester using the Double Diamond framework. From a stuck opening message to a deployed prototype, and an honest account of what AI could and couldn't do along the way.",
  },
  {
    id: "cybersecurity-title",
    href: "/projects/cybersecurity",
    img: "/cybersecurity/roadshow-banner.jpg",
    alt: "Google.org Cybersecurity Seminars",
    year: "2025–2026",
    title: "Google Cybersecurity Seminars",
    deck: "A Google.org-funded programme at Masaryk University: placements at Amnesty International, senior care homes, and a 5-day national roadshow.",
  },
  {
    id: "ijf26-title",
    href: "/projects/ijf26",
    img: "/ijf26/intro.jpeg",
    alt: "International Journalism Festival 2026, Perugia",
    year: "2026",
    title: "IJF26",
    deck: "Three days at the International Journalism Festival in Perugia. Nineteen panels on gender, cybersecurity, conflict reporting, and the future of the craft. Notes taken in the rooms, in real time.",
    crop: "top",
  },
  {
    id: "ai-view-title",
    href: "/projects/ai-view",
    img: "/ai-gallery/grok-image.jpg",
    alt: "Grok's interpretation of identity from personal data",
    year: "2025",
    title: "Reimagined by LLM",
    deck: "Three AI systems. The same archive. Three completely different interpretations of who I am. A small lab for exploring how algorithmic systems read, misread, and construct identity from personal data.",
  },
  {
    id: "feminism-title",
    href: "/projects/feminism",
    img: "/pj-feminism/kisk-forum.webp",
    alt: "KISK Forum, feminist advocacy",
    year: "2018–present",
    title: "Lifelong Feminist",
    deck: "A photo diary from nearly a decade of feminist work. From a middle school matura to winter schools and public forums: the moments that turned feminism from an idea into a way of seeing the world.",
  },
  {
    id: "podcast-title",
    href: "/projects/podcast",
    img: "https://img.youtube.com/vi/Qn3vAJkE4ms/hqdefault.jpg",
    alt: "Mahdalky podcast: mother and daughter conversations",
    year: "2024–present",
    title: "Podcast: Mahdalky",
    deck: "Mother and daughter, two generations, one podcast. Honest conversations about mental health, money, attention, parenting, and technology. Breaking taboos so you don't have to do it alone.",
    cta: "All episodes",
  },
];

@customElement("mm-projects")
export class MMProjects extends LitElement {
  /* Arriving from a link that targets one story (e.g. from the gallery): scroll it into view */
  private _scrollToAnchor(anchor: string) {
    const el =
      this.shadowRoot?.querySelector(`[aria-labelledby="${anchor}"]`) ??
      this.shadowRoot?.querySelector(`#${anchor}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* Keep ctrl/cmd/shift/middle-click working as normal links (new tab etc.) */
  private _onLinkClick = (e: MouseEvent, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  };

  firstUpdated() {
    const anchor = takePendingAnchor();
    if (anchor) requestAnimationFrame(() => this._scrollToAnchor(anchor));
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
        --gutter: 1.25rem;
      }

      /* ── NEWSPAPER GRID ──
         Every story draws its own left column rule. The grid is pulled out by one
         gutter on each side and the wrapper clips it, so the outermost rules and
         padding disappear and content stays flush with the page edges. */
      .paper-clip {
        margin-top: var(--space-4);
        overflow: hidden;
      }

      .paper {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        row-gap: var(--space-3);
        margin: 0 calc(-1 * var(--gutter)) 0 calc(-1 * var(--gutter) - 1px);
      }

      /* Row 1: lead (4) + 2 · Row 2: 2 + 2 + 2 · then full-width list rows */
      .story       { grid-column: span 2; }
      .story-lead  { grid-column: span 4; }
      .story-wide  { grid-column: 1 / -1; }

      /* ── STORY (whole card is the link) ── */
      .story {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        padding: var(--space-2) var(--gutter) var(--space-1);
        border-top: 1px solid var(--border-strong);
        border-left: 1px solid var(--border);
        cursor: pointer;
      }

      .story-wide {
        flex-direction: row;
        align-items: flex-start;
        gap: var(--space-3);
      }

      /* ── PHOTO ── */
      .img-frame {
        overflow: hidden;
        flex-shrink: 0;
        aspect-ratio: 16 / 9;
        background: var(--surface);
      }

      .story-lead .img-frame { aspect-ratio: 2 / 1; }
      .story-wide .img-frame { width: 320px; }

      .img-frame img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
        object-position: center;
        transition: transform 0.4s ease, filter 0.4s ease;
        filter: saturate(0.9);
      }

      .story:hover .img-frame img {
        transform: scale(1.04);
        filter: saturate(1.05);
      }

      /* ── TEXT CONTENT ── */
      .story-text {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
        flex: 1;
        min-width: 0;
      }

      .headline {
        margin: 0;
        font-size: var(--text-h3);
      }

      .story-lead .headline {
        font-size: var(--text-h2);
      }

      /* Stretch the headline link over the whole card */
      .headline a::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
      }

      .headline a:focus-visible {
        outline: none;
      }

      .headline a:focus-visible::after {
        outline: 2px solid var(--accent);
        outline-offset: -4px;
      }

      .deck {
        margin: 0;
      }

      /* ── CTA (visual only; the card itself is the link) ── */
      .cta {
        margin-top: auto;
        padding-top: var(--space-1);
      }

      .story:hover .cta .link {
        background-size: 100% 3px;
      }

      /* ── RESPONSIVE ── */
      @media (max-width: 760px) {
        .paper { grid-template-columns: repeat(2, 1fr); }

        .story       { grid-column: span 1; }
        .story-lead,
        .story-wide  { grid-column: 1 / -1; }

        .story-wide .img-frame { width: 40%; }
      }

      @media (max-width: 520px) {
        .paper { grid-template-columns: 1fr; }

        .story-wide { flex-direction: column; }
        .story-wide .img-frame { width: 100%; }
        .story-lead .img-frame { aspect-ratio: 16 / 9; }
      }
    `,
  ];

  private _renderStory(s: Story, i: number) {
    const variant = i >= GRID_COUNT ? "story-wide" : s.lead ? "story-lead" : "";
    return html`
      <article class="story ${variant}" aria-labelledby=${s.id}>
        <div class="img-frame">
          <img src=${imageSrc(s.img)} srcset=${ifDefined(imageSrcset(s.img))} sizes="(max-width: 767px) 100vw, 480px" alt=${s.alt} style=${ifDefined(s.crop && `object-position: ${s.crop}`)} loading="lazy" />
        </div>
        <div class="story-text">
          <div class="label quiet">${s.year}</div>
          <h2 id=${s.id} class="headline">
            <a class="plain" href=${withSlash(s.href)} @click=${(e: MouseEvent) => this._onLinkClick(e, s.href)}>${s.title}</a>
          </h2>
          <p class="deck">${s.deck}</p>
          <div class="cta" aria-hidden="true"><span class="link">${s.cta ?? "Read more"} →</span></div>
        </div>
      </article>
    `;
  }

  render() {
    return html`
      <div class="page">
        <mm-page-header .crumbs=${[{ label: "Projects" }]} headline="Projects">
          <p slot="lead" class="perex">I said I'm about seven things, give or take. Here are the receipts.</p>
        </mm-page-header>

        <div class="paper-clip">
          <div class="paper">
            ${STORIES.map((s, i) => this._renderStory(s, i))}
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-projects": MMProjects;
  }
}
