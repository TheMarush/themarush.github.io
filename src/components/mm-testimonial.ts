import { css, html, LitElement } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Testimonial } from "../types/testimonial.js";

@customElement("mm-testimonial")
export class MMTestimonial extends LitElement {
  @property({ type: Object })
  testimonial!: Testimonial;

  @state()
  private isFlipped = false;

  private handleClick() {
    this.isFlipped = !this.isFlipped;
  }

  render() {
    if (!this.testimonial) {
      return html``;
    }

    return html`
      <div
        class="flip-card ${this.isFlipped ? "flip" : ""}"
        @click=${this.handleClick}
      >
        <div class="flip-card-inner tm-border tm-border-${this.testimonial.color}">
          <div class="front">
            <p>${this.testimonial.front}</p>
            <footer>${this.testimonial.footer}</footer>
          </div>
          <div class="back">
            <p>${this.testimonial.back}</p>
            <footer>${this.testimonial.footer}</footer>
          </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .flip-card {
      width: 100%;
      perspective: 1000px;
      cursor: pointer;
      box-sizing: border-box;
    }

    .flip-card:hover .flip-card-inner {
      transform: scale(1.02);
    }

    /* Both sides share one grid cell, so the card is as tall as the longer one */
    .flip-card-inner {
      display: grid;
      width: 100%;
      transition: transform 0.6s;
      transform-style: preserve-3d;
      border-radius: var(--radius);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      box-sizing: border-box;
    }

    .flip-card.flip .flip-card-inner {
      transform: rotateY(180deg) scale(1);
    }

    .front,
    .back {
      grid-area: 1 / 1;
      min-width: 0;
      backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 1.5em;
      border-radius: var(--radius);
      box-sizing: border-box;
      background-color: var(--surface);
      color: var(--text);
      overflow: hidden;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }

    .back {
      transform: rotateY(180deg);
    }

    .tm-border {
      border-width: 0.125rem;
      border-style: solid;
    }

    .flip-card-inner.tm-border {
      border-width: 0.125rem;
      border-style: solid;
    }

    .tm-border-red {
      border-color: #fbadad;
    }

    .tm-border-blue {
      border-color: #c3ddfd;
    }

    .tm-border-yellow {
      border-color: #fef3b5;
    }

    .tm-border-purple {
      border-color: #d8b4fe;
    }

    .tm-border-green {
      border-color: #b7e4c7;
    }

    .tm-border-orange {
      border-color: #fcd5b5;
    }

    p {
      margin: 0 0 1em 0;
      line-height: 1.6;
      white-space: pre-line;
      word-wrap: break-word;
      overflow-wrap: break-word;
      hyphens: auto;
      max-width: 100%;
      overflow: hidden;
    }

    footer {
      text-align: right;
      font-family: var(--font-accent);
      font-size: var(--text-accent);
      font-weight: var(--accent-weight);
      line-height: var(--leading-accent);
      color: var(--muted);
      margin-top: auto;
    }

    @media (max-width: 768px) {
      .front,
      .back {
        padding: 1rem;
      }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-testimonial": MMTestimonial;
  }
}
