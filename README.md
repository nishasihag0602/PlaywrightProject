
# Playwright JSON-Driven Automation Project

## Requirements

- Node.js LTS
- VS Code
- npm

## First-time setup

1. Open the project folder in VS Code.
2. Verify Node.js:

   node -v
   npm -v

3. Install dependencies:

   npm install

4. Install Chromium:

   npx playwright install chromium

## Run tests

Run all tests:

   npm test

Run tests with visible browser:

   npm run test:headed

Run in debug mode:

   npm run test:debug

Run TypeScript validation:

   npm run typecheck

Open HTML report:

   npm run report

## Framework architecture

- config: Playwright configuration
- engine: Workflow execution engine
- keywords: Reusable automation actions
- logs: Logger, data reader and error handler
- test-data: User and product test data
- tests: Playwright test specifications
- workflows: JSON-based test workflows

## Framework features

- JSON-driven test execution
- Reusable keyword implementation
- Centralized logging
- Failure screenshots
- Test data separation
- TypeScript strict checking
- HTML reporting
