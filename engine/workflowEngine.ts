
import type { Page } from '@playwright/test';

import { NavigationKeywords } from '../keywords/navigationKeywords.js';
import { ActionKeywords } from '../keywords/actionKeywords.js';
import { ValidationKeywords } from '../keywords/validationKeywords.js';

import { log } from '../logs/logger.js';
import { handleError } from '../logs/errorHandler.js';

interface WorkflowStep {
  keyword: string;
  url?: string;
  dataKey?: string;
  expected?: string;
  product?: string;
}

interface TestData {
  users: Record<
    string,
    {
      username: string;
      password: string;
    }
  >;

  products: Record<
    string,
    {
      name: string;
      price: string;
    }
  >;
}

export class WorkflowEngine {

  private readonly navigation: NavigationKeywords;
  private readonly actions: ActionKeywords;
  private readonly validations: ValidationKeywords;

  constructor(
    private readonly page: Page
  ) {

    this.navigation = new NavigationKeywords(page);

    this.actions = new ActionKeywords(page);

    this.validations = new ValidationKeywords(page);

  }

  async execute(
    steps: WorkflowStep[],
    testData: TestData
  ): Promise<void> {

    for (const step of steps) {

      try {

        log(
          `Starting keyword: ${step.keyword}`
        );

        switch (step.keyword) {

          case 'navigate': {

            if (!step.url) {
              throw new Error(
                'The navigate step requires a url.'
              );
            }

            await this.navigation.navigate(
              step.url
            );

            break;
          }

          case 'login': {

            if (!step.dataKey) {
              throw new Error(
                'The login step requires a dataKey.'
              );
            }

            const user =
              testData.users[step.dataKey];

            if (!user) {
              throw new Error(
                `User data not found: ${step.dataKey}`
              );
            }

            await this.actions.login(
              user.username,
              user.password
            );

            break;
          }

          case 'verifyTitle': {

            if (step.expected === undefined) {
              throw new Error(
                'The verifyTitle step requires expected text.'
              );
            }

            await this.validations.verifyTitle(
              step.expected
            );

            break;
          }

          case 'verifyProduct': {

            if (!step.dataKey) {
              throw new Error(
                'The verifyProduct step requires a dataKey.'
              );
            }

            const product =
              testData.products[step.dataKey];

            if (!product) {
              throw new Error(
                `Product data not found: ${step.dataKey}`
              );
            }

            await this.validations.verifyProduct(
              product
            );

            break;
          }

          case 'addToCart': {

            if (!step.product) {
              throw new Error(
                'The addToCart step requires a product name.'
              );
            }

            await this.actions.addToCart(
              step.product
            );

            break;
          }

          default:

            throw new Error(
              `Unknown keyword: ${step.keyword}`
            );

        }

        log(
          `${step.keyword} executed successfully`,
          'PASS'
        );

      } catch (error) {

        log(
          `${step.keyword} execution failed`,
          'FAIL'
        );

        await handleError(
          this.page,
          error,
          step.keyword
        );

        throw error;

      }

    }

  }

}
