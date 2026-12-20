import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { colorBorders } from "../styles/borders.js";
import { shared } from "../styles/shared.js";
import type { Semester } from "../types/study.js";
import { navigate } from "../utils/navigate.js";
import "./mm-page-header.ts";

@customElement("mm-study")
export class MMStudy extends LitElement {
  @property({ type: Array })
  semesters: Semester[] = [];

  static styles = [
    shared,
    colorBorders,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .intro {
        margin: var(--space-4) 0;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
        gap: var(--space-2);
      }

      .card {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      .card-title {
        margin: 0;
        font-size: var(--text-h3);
      }

      .card-body {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin: 0;
      }

      .cta-row {
        margin-top: auto;
        padding-top: var(--space-1);
      }
    `,
  ];

  render() {
    return html`
      <div class="page">
        <mm-page-header .crumbs=${[{ label: "Study" }]} headline="KISK MUNI">
          <p slot="lead" class="perex">Somewhere along the way, I stopped thinking of information science as a dry field with a misleading name.</p>
        </mm-page-header>
        <div class="intro">
          <p>I began to see how deeply it connects with the world around me, with ethics, with technology, with education, with people. I found a space that doesn't just teach tools but challenges ideas. A space that values reflection as much as innovation.</p>
          <p>And honestly? That's not why I came here.</p>
          <p>I chose KISK because I was looking for the theoretical side of AI. I wasn't interested in librarianship or particularly drawn to the idea of working with information. But the further I got, the more it all started making sense: how knowledge is structured, how it flows, and how much power there is in understanding it. I didn't know it then, but I had landed in exactly the right place.</p>
          <p>Explore my academic adventures semester by semester:</p>
        </div>

        <div class="grid">
          ${this.semesters.map(
            (semester) => html`
              <article class="card panel color-border color-border-${semester.color}" aria-labelledby="${semester.id}-title">
                ${semester.subjects.length ? html`<div class="label label-row quiet"><span>${semester.subjects.length} subjects</span>${semester.credits ? html`<span>${semester.credits} ECTS</span>` : ""}</div>` : ""}
                <h2 id="${semester.id}-title" class="card-title">${semester.name}</h2>
                <p class="card-body">${semester.note}</p>
                ${
                  semester.subjects.length
                    ? html`
                    <div class="cta-row">
                      <button
                        type="button"
                        class="btn"
                        @click=${() => navigate(`/study/${semester.id}`)}
                      >
                        <span>View semester</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  `
                    : ""
                }
              </article>
            `,
          )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-study": MMStudy;
  }
}
