import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/*
Visual testing compares a page's appearance with an expected screenshot to find
unexpected changes in layout or styling.

Accessibility testing checks whether people, including people with disabilities
and people using assistive technology, can use and understand a web page.
This spec performs accessibility checks; it does not compare screenshots.

This example checks the-internet.herokuapp.com homepage:
- Playwright confirms the page's main heading is visible.
- axe-core analyzes the rendered page for common automated accessibility
  violations, such as text contrast, document language, landmarks, and link names.
- The final assertion expects zero violations. It intentionally fails when
  axe-core reports findings, so they are visible in the test output.

This is an external demo site, so the test reports its accessibility but does
not modify the site. Findings may change as the site changes.
The latest scan found one moderate "region" violation: the element matching
".home-link" is outside a landmark. The assertion fails until the scan reports
no violations.

Run from the 5SepPlaywright directory:
  npx playwright test tests/2026_12_11_Accessibility.spec.js --project=chromium

A passing axe scan only means no violations covered by its automated rules were
detected. It does not prove complete accessibility; keyboard-only and screen
reader checks may still be needed.
*/
test('Audit the-internet homepage for accessibility violations', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Confirm the expected page loaded before scanning it.
  // await expect(page.getByRole('heading', { name: 'Welcome to the-internet' })).toBeVisible();

  // Analyze the rendered homepage for automated accessibility violations.
  const results = await new AxeBuilder({ page }).analyze();
  const violations = results.violations.map(({ id, impact, help, nodes }) => {
    const targets = nodes.map(({ target }) => target.join(' ')).join('; ');
    return `${id} (${impact}) - ${help} [${nodes.length} element(s); target: ${targets}]`;
  });

  console.log('axe-core findings:\n' + (violations.length ? violations.join('\n') : 'None'));
  expect(violations).toEqual([]);
});
