import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import { splitLead } from "../utils/text.js";
import "./mm-page-header.ts";
import "./mm-subject.ts";
import type { Semester } from "../types/study.js";

@customElement("mm-semester")
export class MMSemester extends LitElement {
  @property({ type: Object })
  semester!: Semester;

  render() {
    if (!this.semester) {
      return html``;
    }

    const { name, note, credits } = this.semester;
    const [lead, rest] = splitLead(note);

    return html`
      <div class="page">
        <mm-page-header
          .crumbs=${[{ label: "Study", href: "/study" }, { label: name }]}
          meta=${credits ? `${credits} ECTS` : ""}
          headline=${name}>
          <p slot="lead" class="perex">${lead}</p>
          ${rest ? html`<p class="rest">${rest}</p>` : ""}
        </mm-page-header>
        <div class="subjects-container">
          ${this.semester.subjects.map(
            (subject) => html`
              <mm-subject .subject=${subject}></mm-subject>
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

      .subjects-container {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
        margin-top: var(--space-section);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-semester": MMSemester;
  }
}
