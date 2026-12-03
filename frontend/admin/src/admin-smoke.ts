// Defines the Stage 0 Lit smoke component.
import { html, LitElement } from "lit";

export class AdminSmoke extends LitElement {
  static properties = {
    ready: { type: Boolean },
  };

  declare ready: boolean;

  constructor() {
    super();
    this.ready = false;
  }

  render() {
    return html`<p>${this.ready ? "Ready" : "Not ready"}</p>`;
  }
}

customElements.define("admin-smoke", AdminSmoke);

declare global {
  interface HTMLElementTagNameMap {
    "admin-smoke": AdminSmoke;
  }
}
