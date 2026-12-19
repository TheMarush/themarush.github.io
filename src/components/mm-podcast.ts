import { css, html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import type { PodcastEpisode } from "../data/podcast.js";
import { podcastEpisodes, podcastIntro } from "../data/podcast.js";
import { shared } from "../styles/shared.js";
import { splitLead } from "../utils/text.js";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

/* The first two sentences are fragments that belong together */
const [LEAD, INTRO] = splitLead(podcastIntro, 2);

const PLATFORMS = [
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@DataTimesVideo",
  },
  {
    id: "spotify",
    label: "Spotify",
    href: "https://open.spotify.com/show/5xJhh6irxTHsp40qI5HoSO?si=c4546cb26ce24bad",
  },
  {
    id: "ceskepodcasty",
    label: "České Podcasty",
    href: "https://ceskepodcasty.cz/podcast/mahdalky-matka-a-dcera-dve-generace-jeden-podcast",
  },
  {
    id: "datovazurnalistika",
    label: "Datová Žurnalistika",
    href: "https://www.datovazurnalistika.cz/?s=mahdalky",
  },
  {
    id: "mahdalovaskop",
    label: "Mahdalová & Škop",
    href: "https://www.mahdalova-skop.cz/podcasty",
  },
];

@customElement("mm-podcast")
export class MMPodcast extends LitElement {
  @state()
  private _active = new Set<string>();

  @state()
  private _expanded = new Set<string>();

  private _play(id: string) {
    const next = new Set(this._active);
    next.add(id);
    this._active = next;
  }

  private _toggleExpanded(id: string) {
    const next = new Set(this._expanded);
    next.has(id) ? next.delete(id) : next.add(id);
    this._expanded = next;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      /* ── platforms ── */
      .platforms {
        display: grid;
        gap: var(--space-1);
        margin-top: var(--space-4);
      }

      .btn svg {
        fill: currentColor;
      }

      /* Each platform keeps its own colour */
      .spotify:not(:hover) svg {
        color: #1db954;
      }

      .youtube:not(:hover) svg {
        color: #ff0000;
      }

      /* ── episodes ── */
      .episodes {
        margin-top: var(--space-4);
      }

      .episode {
        display: flex;
        gap: var(--space-4);
        align-items: flex-start;
        padding: var(--space-4) 0;
        border-top: 1px solid var(--border);
      }

      .ep-media {
        width: 280px;
        flex-shrink: 0;
        border-radius: var(--radius);
        overflow: hidden;
        background: #000;
      }

      /* facade: natural image size, no crop */
      .ep-thumb {
        display: block;
        position: relative;
        width: 100%;
        cursor: pointer;
        border: none;
        padding: 0;
        background: none;
      }

      .ep-thumb img {
        width: 100%;
        height: auto;
        display: block;
      }

      .play-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.18);
        transition: background 150ms ease;
      }

      .ep-thumb:hover .play-overlay,
      .ep-thumb:focus-visible .play-overlay {
        background: rgba(0, 0, 0, 0.4);
      }

      .ep-thumb:focus-visible {
        outline-offset: -2px;
      }

      .play-overlay svg {
        width: 54px;
        height: 38px;
      }

      /* iframe: maintain 16:9 ratio in the same fixed-width container */
      .ep-iframe-wrap {
        position: relative;
        padding-top: 56.25%;
      }

      .ep-iframe-wrap iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: none;
      }

      /* ── episode content ── */
      .ep-content {
        min-width: 0;
      }

      .ep-content h2 {
        margin: 0.25rem 0 var(--space-1);
      }

      .ep-body-wrap {
        max-height: 6.5rem;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to bottom, black 45%, transparent 100%);
        mask-image: linear-gradient(to bottom, black 45%, transparent 100%);
      }

      .ep-body-wrap.expanded {
        max-height: none;
        -webkit-mask-image: none;
        mask-image: none;
      }

      .ep-readmore {
        margin-top: var(--space-1);
      }

      @media (max-width: 720px) {
        .episode {
          flex-direction: column;
          gap: var(--space-2);
        }

        .ep-media {
          width: 100%;
        }
      }
    `,
  ];

  private renderEpisode(ep: PodcastEpisode) {
    const isActive = this._active.has(ep.youtubeId);
    const isExpanded = this._expanded.has(ep.id);
    return html`
      <article class="episode" id="ep-${ep.number}" aria-labelledby="ep-title-${ep.number}">
        <div class="ep-media">
          ${isActive
            ? html`
                <div class="ep-iframe-wrap">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/${ep.youtubeId}?autoplay=1&rel=0"
                    title="${ep.title}"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  ></iframe>
                </div>
              `
            : html`
                <button
                  class="ep-thumb"
                  @click=${() => this._play(ep.youtubeId)}
                  aria-label="Play episode ${ep.number}: ${ep.title}"
                >
                  <img
                    src="https://img.youtube.com/vi/${ep.youtubeId}/maxresdefault.jpg"
                    alt="Episode ${ep.number} thumbnail"
                    loading="lazy"
                  />
                  <div class="play-overlay" aria-hidden="true">
                    <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                        fill="#f00"
                      />
                      <path d="M45 24 27 14v20" fill="#fff" />
                    </svg>
                  </div>
                </button>
              `}
        </div>

        <div class="ep-content">
          <div class="label label-row quiet"><span>Ep. ${ep.number}</span><span>${ep.date}</span></div>
          <h2 id="ep-title-${ep.number}">${ep.title}</h2>
          <div class="ep-body-wrap ${isExpanded ? 'expanded' : ''}">
            <div class="ep-body">${unsafeHTML(ep.description)}</div>
          </div>
          <button class="link ep-readmore" @click=${() => this._toggleExpanded(ep.id)}>
            ${isExpanded ? 'Read less ↑' : 'Read more ↓'}
          </button>
        </div>
      </article>
    `;
  }

  render() {
    return html`
      <div class="page">
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Mahdalky" }]}
          headline="Podcast: Mahdalky">
          <p slot="lead" class="perex">${LEAD}</p>
          <p>${INTRO}</p>
          <span class="chip">in Czech</span>
        </mm-page-header>

        <div class="platforms">
          <p class="label">Listen on</p>
          <div class="btn-row">
            <a
              class="btn spotify"
              href="https://open.spotify.com/show/5xJhh6irxTHsp40qI5HoSO?si=c4546cb26ce24bad"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Spotify
            </a>
            ${PLATFORMS.filter(p => p.id !== "spotify").map(p => p.id === "youtube" ? html`
              <a
                class="btn youtube"
                href="${p.href}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube
              </a>
            ` : html`
              <a
                class="btn"
                href="${p.href}"
                target="_blank"
                rel="noopener noreferrer"
              >${p.label} ↗</a>
            `)}
          </div>
        </div>

        <div class="episodes">
          ${[...podcastEpisodes].reverse().map((ep) => this.renderEpisode(ep))}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-podcast": MMPodcast;
  }
}
