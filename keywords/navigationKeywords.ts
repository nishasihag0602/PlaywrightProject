
import type { Page } from '@playwright/test';

export class NavigationKeywords {

  constructor(
    private readonly page: Page
  ) {}

  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async refresh(): Promise<void> {
    await this.page.reload();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

}
