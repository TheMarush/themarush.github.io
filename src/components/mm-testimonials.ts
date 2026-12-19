import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import "./mm-page-header.ts";
import "./mm-testimonial.ts";
import type { Testimonial } from "../types/testimonial.js";

@customElement("mm-testimonials")
export class MMTestimonials extends LitElement {
  @property({ type: Array })
  testimonials: Testimonial[] = [];

  render() {
    return html`
      <div class="page">
        <mm-page-header .crumbs=${[{ label: "Testimonials" }]} headline="Testimonials">
          <p slot="lead" class="perex">For English translation click on the card!</p>
        </mm-page-header>
        <div class="testimonials-grid">
          ${this.testimonials.map(
            (testimonial) => html`
              <mm-testimonial .testimonial=${testimonial}></mm-testimonial>
            `,
          )}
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

      .testimonials-grid {
        column-count: 2;
        column-gap: var(--space-3);
        margin-top: var(--space-4);
      }

      .testimonials-grid mm-testimonial {
        display: inline-block;
        width: 100%;
        margin-bottom: var(--space-3);
        break-inside: avoid;
      }

      @media (max-width: 768px) {
        .testimonials-grid {
          column-count: 1;
        }
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-testimonials": MMTestimonials;
  }
}
