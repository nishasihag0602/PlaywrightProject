
import { test } from '@playwright/test';

import { WorkflowEngine } from '../engine/workflowEngine.js';
import { readJson } from '../logs/dataReader.js';
import { log } from '../logs/logger.js';

interface WorkflowFile {
  name: string;
  baseUrl?: string;

  steps: Array<{
    keyword: string;
    url?: string;
    dataKey?: string;
    expected?: string;
    product?: string;
  }>;
}

interface UsersFile {
  [key: string]: {
    username: string;
    password: string;
  };
}

interface ProductsFile {
  [key: string]: {
    name: string;
    price: string;
  };
}

test(
  'Execute JSON-driven automation workflow',
  async ({ page }) => {

    log('========== WORKFLOW STARTED ==========');

    try {

      const workflow =
        readJson<WorkflowFile>(
          'workflows/product-workflow.json'
        );

      const users =
        readJson<UsersFile>(
          'test-data/users.json'
        );

      const products =
        readJson<ProductsFile>(
          'test-data/products.json'
        );

      const engine = new WorkflowEngine(page);

      await engine.execute(
        workflow.steps,
        {
          users,
          products
        }
      );

      log(
        'Workflow completed successfully',
        'PASS'
      );

    } catch (error) {

      log(
        `Workflow execution failed: ${
          error instanceof Error
            ? error.message
            : String(error)
        }`,
        'ERROR'
      );

      throw error;

    } finally {

      log('========== WORKFLOW ENDED ==========');

    }

  }
);
