import { html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { shared } from "../styles/shared.js";

@customElement("mm-button")
export class MMButon extends LitElement {
  @property({ type: String })
  cta: string = "Click me";

  @property({ type: Function })
  onClick?: () => void;

  render() {
    return html`
    <button class="btn" @click=${this._onClick}>
      ${this.cta}
    </button>
    `;
  }

  private _onClick() {
    this.onClick?.();
  }

  static styles = shared;
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-button": MMButon;
  }
}
