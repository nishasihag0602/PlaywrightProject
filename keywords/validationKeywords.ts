
import { expect, type Page } from '@playwright/test';

interface ProductData {
  name: string;
  price: string;
}

export class ValidationKeywords {

  constructor(
    private readonly page: Page
  ) {}

  async verifyTitle(
    expectedTitle: string
  ): Promise<void> {

    await expect(
      this.page.locator('.title')
    ).toHaveText(expectedTitle);

  }

  async verifyProduct(
    expectedProduct: ProductData
  ): Promise<void> {

    const product = this.page
      .locator('.inventory_item')
      .filter({
        hasText: expectedProduct.name
      });

    await expect(product).toBeVisible();

    await expect(
      product.locator('.inventory_item_price')
    ).toHaveText(expectedProduct.price);

  }

}
