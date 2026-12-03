// Verifies the smoke component renders and reacts to property changes.
import { afterEach, describe, expect, it } from "vitest";
import "./admin-smoke";

describe("admin-smoke", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("renders the initial state", async () => {
    const element = document.createElement("admin-smoke");
    document.body.append(element);
    await element.updateComplete;

    expect(element.shadowRoot?.textContent).toContain("Not ready");
  });

  it("updates when its property changes", async () => {
    const element = document.createElement("admin-smoke");
    document.body.append(element);
    element.ready = true;
    await element.updateComplete;

    expect(element.shadowRoot?.textContent).toContain("Ready");
    expect(element.shadowRoot?.textContent).not.toContain("Not ready");
  });
});
