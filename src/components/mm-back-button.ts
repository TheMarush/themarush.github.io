import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { shared } from "../styles/shared.js";
import { navigate } from "../utils/navigate.js";

@customElement("mm-back-button")
export class MMBackButton extends LitElement {
  @property({ type: String })
  label: string = "Back";

  @property({ type: String })
  href: string | null = null;

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }
    `,
  ];

  private handleClick() {
    if (this.href) {
      navigate(this.href);
    } else {
      this.dispatchEvent(new CustomEvent("back", { bubbles: true }));
    }
  }

  render() {
    return html`
      <button type="button" class="btn" @click=${this.handleClick}>
        <span aria-hidden="true">←</span>
        <span>${this.label}</span>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-back-button": MMBackButton;
  }
}
