import type { PropertyValues } from "lit";
import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { AiSystemData, AiSystemId } from "../data/aiView.js";
import { aiSystems } from "../data/aiView.js";
import { shared } from "../styles/shared.js";
import "./mm-ai-exhibit.ts";
import type { MMAiExhibit } from "./mm-ai-exhibit.js";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

@customElement("mm-ai-system-page")
export class MMAiSystemPage extends LitElement {
  @property({ type: String })
  systemId: AiSystemId = "claude";

  private get system(): AiSystemData {
    return aiSystems[this.systemId] ?? aiSystems.claude;
  }

  firstUpdated(_changedProperties: PropertyValues) {
    super.firstUpdated(_changedProperties);
    // Start all exhibits simultaneously after first render
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.startAllExhibits();
      });
    });
  }

  private startAllExhibits() {
    const exhibits = this.shadowRoot?.querySelectorAll("mm-ai-exhibit");
    exhibits?.forEach((exhibit) => {
      // Trigger animation start on each exhibit
      (exhibit as MMAiExhibit).startAnimationOnLoad?.();
    });
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }

      .exhibits {
        display: flex;
        flex-direction: column;
        gap: var(--space-section);
        margin-top: var(--space-section);
      }
    `,
  ];

  render() {
    const system = this.system;

    return html`
      <div class="page">
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Reimagined by LLM", href: "/projects/ai-view" }, { label: system.title }]}
          headline=${system.title}>
          <p slot="lead" class="perex">${system.descriptor}</p>
        </mm-page-header>

        <section class="exhibits" style="--accent: ${system.accent}" aria-label="Gallery exhibits">
          ${system.exhibits.map(
            (exhibit, index) => html`
              <mm-ai-exhibit
                .exhibit=${exhibit}
                .systemId=${system.id}
                .index=${index + 1}
                .animationDelay=${index * 400}
              ></mm-ai-exhibit>
            `,
          )}
        </section>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-ai-system-page": MMAiSystemPage;
  }
}
