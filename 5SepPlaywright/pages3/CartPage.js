import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

export class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.cartItems = page.locator(".cart_item");
        this.itemNames = page.locator(".inventory_item_name");
        this.checkOutButton = page.locator("#checkout");
    }

    async verifyItemCount(expected) {
        await expect(this.cartItems).toHaveCount(expected);
    }

    async verifyItemNames(expectedNames) {
        await expect(this.itemNames).toContainText(expectedNames);
    }

    async checkout() {
        await this.clickButton(this.checkOutButton);
    }
}