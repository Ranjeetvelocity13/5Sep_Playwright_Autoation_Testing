import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

export class InventoryPage extends BasePage {

    constructor(page) {

        super(page);

        this.pageTitle = page.locator(".title");
        this.cartLink = page.locator('.shopping_cart_link');
        this.cartCount = page.locator('.shopping_cart_badge');

    }

    async addToCart(productName) {
        await this.clickButton(this.page.locator(`#add-to-cart-${productName}`));
    }

    async verifyCartCount(expected) {
        await expect(this.cartCount).toHaveText(String(expected));
    }

    async openCart() {
        await this.clickButton(this.cartLink);
    }
}