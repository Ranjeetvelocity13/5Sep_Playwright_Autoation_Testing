
import { test, expect } from "@playwright/test";
import productData from "../TestData/productData.json";

// Nested Parameterization using JSON

// Outer loop: Iterate through each category
for (const category of productData.categories) {

    // Inner loop: Iterate through products inside the current category
    for (const product of category.Product) {

        // Create a separate test case for each product
        test(`${category.categoryName} - ${product}`, async ({ page }) => {

            console.log("Category:", category.categoryName);
            console.log("Product:", product);

        });
    }
}
