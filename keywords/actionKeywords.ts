
import { expect, type Page } from '@playwright/test';

export class ActionKeywords {

  constructor(
    private readonly page: Page
  ) {}

  async login(
    username: string,
    password: string
  ): Promise<void> {

    await this.page
      .locator('[data-test="username"]')
      .fill(username);

    await this.page
      .locator('[data-test="password"]')
      .fill(password);

    await this.page
      .locator('[data-test="login-button"]')
      .click();

    await expect(
      this.page.locator('.title')
    ).toHaveText('Products');

  }

  async addToCart(
    productName: string
  ): Promise<void> {

    const product = this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await expect(product).toBeVisible();

    await product
      .locator('button')
      .click();

    await expect(
      product.locator('button')
    ).toHaveText('Remove');

  }

}
