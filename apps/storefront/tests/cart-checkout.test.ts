import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CartCheckout } from "~/components/CartCheckout";

describe("CartCheckout", () => {
  it("keeps checkout and does not render Shop Pay", () => {
    const html = renderToStaticMarkup(
      createElement(CartCheckout, { checkoutUrl: "https://checkout.example/cart" }),
    );

    expect(html).toContain('href="https://checkout.example/cart"');
    expect(html).toContain('data-testid="checkout"');
    expect(html).toContain("Checkout");
    expect(html).not.toContain("hydrogen-shop-pay-button");
    expect(html.toLowerCase()).not.toContain("shop pay");
  });

  it("renders nothing without a checkout url", () => {
    expect(renderToStaticMarkup(createElement(CartCheckout, { checkoutUrl: null }))).toBe("");
    expect(renderToStaticMarkup(createElement(CartCheckout, {}))).toBe("");
  });
});
