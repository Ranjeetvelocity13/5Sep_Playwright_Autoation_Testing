# Module 10: Visual Regression & Accessibility Testing

## Module Objective

By the end of this module, students should be able to:

1. Explain visual regression and accessibility testing.
2. Create and manage Playwright screenshot baselines.
3. Use `toHaveScreenshot()` for full-page and element screenshots.
4. Configure pixel comparison tolerance using `maxDiffPixels`.
5. Run visual tests across Chromium, Firefox, and WebKit.
6. Understand WCAG accessibility principles.
7. Perform automated accessibility audits using `@axe-core/playwright`.
8. Interpret accessibility violation reports and explain remediation.

---

# 1. Introduction to Visual Regression Testing

## 1.1 What is Visual Regression Testing?

Visual regression testing verifies that UI changes do not unexpectedly change the appearance of an application.

A visual test:

1. Opens a page or component.
2. Takes a screenshot.
3. Compares the screenshot with an approved baseline image.
4. Passes if differences are within the allowed tolerance.
5. Fails if visual changes exceed the allowed difference.

## 1.2 Visual Testing vs Functional Testing

| Functional Testing | Visual Regression Testing |
|---|---|
| Checks behavior and logic | Checks visual appearance |
| Example: button submits the form | Example: button has the wrong color or position |
| Uses assertions on values and states | Compares screenshots pixel by pixel |
| Usually detects functional defects | Detects layout, styling, overlap, clipping, and missing UI defects |

## 1.3 When Should We Use It?

Use visual regression testing for:

- Landing pages
- Login pages
- Dashboards
- Forms
- Navigation menus
- Responsive layouts
- Components such as cards, tables, alerts, and dialogs
- Cross-browser visual consistency

## 1.4 Limitations

Visual testing does not replace functional testing. It also has challenges:

- Different operating systems may render fonts differently.
- Animations can cause random failures.
- Dynamic content such as dates and advertisements changes constantly.
- High-resolution browser differences may affect pixels.
- It can create false failures due to environment differences.

For stable tests:

- Disable animations.
- Hide dynamic content.
- Use a fixed viewport.
- Wait for the page to become stable.
- Use consistent browser versions and environments.

---

# 2. Snapshot Testing with `toHaveScreenshot()`

## 2.1 Installation

In the Playwright project:

```bash
npm install --save-dev @playwright/test
npx playwright install
```

## 2.2 Basic Test Example

```javascript
const { test, expect } = require('@playwright/test');

test('home page should match the approved screenshot', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveScreenshot('home-page.png');
});
```

## 2.3 What Happens on the First Run?

On the first run, Playwright:

1. Takes a screenshot.
2. Cannot find an approved baseline snapshot.
3. Creates a baseline image.
4. Marks the test as successful or informs the developer to approve the snapshot, depending on the Playwright version and workflow.

Usually, baseline images are stored in a folder next to the test file:

```text
tests/
  visual.spec.js
  visual.spec.js-snapshots/
    visual-home-page-chromium-linux.png
```

Browser, operating system, and project settings may be included in the snapshot filename.

## 2.4 Snapshot Output

After a mismatch, Playwright generates:

- `actual` image
- `expected` baseline image
- `diff` image

Open the Playwright HTML report to inspect them.

```bash
npx playwright test
npx playwright show-report
```

---

# 3. Pixel Comparison & `maxDiffPixels`

## 3.1 Pixel Comparison

Playwright compares the pixels in the actual screenshot with the baseline screenshot.

A pixel difference may be caused by:

- Text moved
- Button resized
- Color changed
- Image missing
- Layout shifted
- Font changed
- Extra border or spacing

## 3.2 `maxDiffPixels`

`maxDiffPixels` defines how many pixels may differ before the test fails.

```javascript
await expect(page).toHaveScreenshot('home-page.png', {
  maxDiffPixels: 100,
});
```

This means that up to 100 different pixels are allowed.

## 3.3 `threshold`

`threshold` controls the acceptable difference between individual pixel values.

```javascript
await expect(page).toHaveScreenshot('home-page.png', {
  threshold: 0.2,
  maxDiffPixels: 100,
});
```

- `threshold: 0` is strict.
- Larger threshold values allow more small color changes.
- Use thresholds carefully; large values may hide real defects.

## 3.4 Recommended Starting Point

For stable CI environments:

```javascript
await expect(page).toHaveScreenshot('stable-page.png', {
  threshold: 0.1,
  maxDiffPixels: 100,
});
```

Do not decide tolerances only by trial and error. Investigate the mismatch first.

## 3.5 Screenshot Options Example

```javascript
await expect(page).toHaveScreenshot('dashboard.png', {
  animations: 'disabled',
  caret: 'hide',
  fullPage: true,
  maxDiffPixels: 150,
  threshold: 0.1,
});
```

Common options:

| Option | Purpose |
|---|---|
| `fullPage` | Capture the complete scrollable page |
| `animations: 'disabled'` | Finish finite animations before capturing |
| `caret: 'hide'` | Hide the text cursor before capturing |
| `maxDiffPixels` | Maximum allowed different pixels |
| `threshold` | Allowed difference between individual pixels |

---

# 4. Updating & Managing Baseline Snapshots

## 4.1 When to Update Baselines

Update baselines only after manually confirming that a visual change is intentional.

Examples of intentional changes:

- New design
- Button redesign
- Updated text
- Intended spacing change
- Responsive layout improvement

Do not update baselines for unknown failures.

## 4.2 Updating All Snapshots

```bash
npx playwright test --update-snapshots
```

Short form:

```bash
npx playwright test -u
```

## 4.3 Updating a Specific Test

```bash
npx playwright test visual.spec.js --update-snapshots
```

## 4.4 Baseline Management Best Practices

- Store baselines in source control.
- Review baseline changes during code review.
- Keep stable browser and operating system environments.
- Separate baseline snapshots by browser and viewport.
- Avoid many full-page snapshots for frequently changing pages.
- Prefer element snapshots for stable components.
- Investigate visual differences instead of increasing tolerance immediately.

## 4.5 Dynamic Content Handling

Example of hiding dynamic content:

```javascript
await page.addStyleTag({
  content: `
    .advertisement,
    .live-price,
    .current-time {
      visibility: hidden;
    }
  `,
});

await expect(page).toHaveScreenshot('home-page.png');
```

This removes unstable content from the screenshot, but it should be used only when that content is unrelated to the test requirement.

---

# 5. Full Page vs Element-Level Visual Testing

## 5.1 Full-Page Screenshot

```javascript
await expect(page).toHaveScreenshot('full-page.png', {
  fullPage: true,
});
```

Use full-page testing to verify:

- Complete layout
- Header, body, and footer
- Overall page structure

Disadvantages:

- Large baseline files
- Footer and lower-page changes affect the snapshot
- Dynamic content is more likely to appear
- Slower testing

## 5.2 Element-Level Screenshot

```javascript
const loginForm = page.locator('#login-form');

await expect(loginForm).toHaveScreenshot('login-form.png');
```

Use element screenshots for:

- Reusable components
- Forms
- Cards
- Tables
- Navigation menus
- Modals
- Alerts

Advantages:

- Smaller image size
- Faster comparison
- Easier defect isolation
- Less impact from unrelated page regions

## 5.3 Choosing Between Them

| Requirement | Recommended Test |
|---|---|
| Entire page layout | Full-page |
| Specific reusable component | Element-level |
| Header and navigation | Element-level |
| Landing page above-the-fold design | Page-level or element-level |
| One unstable dynamic region | Stable element-level snapshot |

---

# 6. Cross-Browser Visual Consistency

## 6.1 Purpose

Cross-browser visual testing verifies that the application appears consistently in supported browsers.

Browsers may render differently due to:

- Font rendering
- CSS support
- Scrollbars
- Form controls
- Subpixel positioning
- Default styles

## 6.2 Configure Browser Projects

```javascript
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
```

## 6.3 Run Across All Projects

```bash
npx playwright test visual.spec.js --project=chromium --project=firefox --project=webkit
```

## 6.4 Browser-Specific Snapshots

Playwright creates browser-specific baseline names when browser projects differ.

Example:

```text
home-page-chromium-linux.png
home-page-firefox-linux.png
home-page-webkit-linux.png
```

## 6.5 Cross-Browser Test Example

```javascript
const { test, expect } = require('@playwright/test');

test('navigation should look correct', async ({ page }, testInfo) => {
  await page.goto('https://example.com');

  await expect(page.locator('nav')).toHaveScreenshot(
    `navigation-${testInfo.project.name}.png`,
  );
});
```

## 6.6 Browser Consistency Policy

Set explicit acceptance criteria:

- Pixel-perfect where possible
- Minor font or scrollbar differences accepted
- Core layout must remain consistent
- Required elements must not overlap or disappear
- Responsive behavior must work at target viewports

---

# 7. Accessibility (a11y) Testing Fundamentals

## 7.1 What is Accessibility?

Accessibility ensures that people with disabilities can perceive, understand, navigate, and interact with digital products.

Users may have:

- Visual disabilities
- Hearing disabilities
- Motor disabilities
- Cognitive disabilities
- Temporary or situational limitations

## 7.2 What is WCAG?

WCAG means **Web Content Accessibility Guidelines**.

Published by the W3C, WCAG is organized around four principles:

### A. Perceivable

Users must be able to perceive content.

Examples:

- Text alternatives for images
- Captions for videos
- Sufficient color contrast
- Content that can adapt to screen size

### B. Operable

Users must be able to operate interfaces.

Examples:

- Keyboard navigation
- Visible focus indicators
- No keyboard traps
- Avoiding rapidly flashing content
- Enough time to complete tasks

### C. Understandable

Users must understand content and operation.

Examples:

- Clear language
- Consistent navigation
- Helpful form labels
- Error identification and suggestions
- Predictable behavior

### D. Robust

Content must work with assistive technologies.

Examples:

- Correct HTML semantics
- Valid ARIA usage
- Compatible with screen readers
- Proper name, role, and state for controls

## 7.3 WCAG Conformance Levels

| Level | Meaning |
|---|---|
| A | Basic minimum accessibility requirements |
| AA | Standard target for most organizations and government requirements |
| AAA | Highest level; difficult to apply broadly |

Most projects aim for **WCAG 2.1 AA** or **WCAG 2.2 AA**.

## 7.4 Automated Testing Cannot Find Everything

Automated tools can find many technical violations, but they cannot completely verify accessibility.

They cannot fully test:

- Screen reader experience
- Keyboard usability
- Reading order quality
- Meaning of alt text
- Correct focus order
- Complex interaction expectations

Manual testing is still required.

## 7.5 Manual Accessibility Checks

Perform these checks:

1. Navigate using only the keyboard.
2. Verify all controls have visible focus.
3. Use Tab, Shift+Tab, Enter, Escape, and arrow keys.
4. Verify that dialogs receive and release focus correctly.
5. Verify form errors are understandable.
6. Test with a screen reader.
7. Zoom the browser to 200% or more.
8. Test on mobile and desktop viewports.

---

# 8. Automated a11y Audits with `@axe-core/playwright`

## 8.1 Installation

```bash
npm install --save-dev @axe-core/playwright
```

## 8.2 Basic Accessibility Test

```javascript
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('home page should not have accessibility violations', async ({ page }) => {
  await page.goto('https://example.com');

  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
```

## 8.3 Run Against a Specific Region

```javascript
const results = await new AxeBuilder({ page })
  .include('#main-content')
  .analyze();

expect(results.violations).toEqual([]);
```

## 8.4 Exclude a Region

```javascript
const results = await new AxeBuilder({ page })
  .exclude('#third-party-widget')
  .analyze();

expect(results.violations).toEqual([]);
```

Exclusions should be documented and reviewed. Do not use exclusions to hide real defects.

## 8.5 Check Specific WCAG Tags

```javascript
const results = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
  .analyze();

expect(results.violations).toEqual([]);
```

## 8.6 Check One Rule

```javascript
const results = await new AxeBuilder({ page })
  .withRules(['color-contrast'])
  .analyze();

expect(results.violations).toEqual([]);
```

## 8.7 Accessibility Test with Detailed Output

```javascript
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('login page accessibility audit', async ({ page }) => {
  await page.goto('https://example.com/login');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();

  if (results.violations.length > 0) {
    console.log(JSON.stringify(results.violations, null, 2));
  }

  expect(results.violations).toEqual([]);
});
```

---

# 9. Interpreting & Reporting Accessibility Violations

## 9.1 Axe Violation Structure

A typical violation contains:

- `id`: Rule identifier, such as `color-contrast`
- `impact`: `minor`, `moderate`, `serious`, or `critical`
- `description`: Explanation of the violation
- `help`: Short recommendation
- `helpUrl`: Documentation link
- `nodes`: Affected elements

## 9.2 Example Console Report

```javascript
for (const violation of results.violations) {
  console.log(`Rule: ${violation.id}`);
  console.log(`Impact: ${violation.impact}`);
  console.log(`Description: ${violation.description}`);
  console.log(`Help: ${violation.helpUrl}`);

  for (const node of violation.nodes) {
    console.log(`Element: ${node.html}`);
    console.log(`Failure: ${node.failureSummary}`);
  }
}
```

## 9.3 Example Structured Assertion

```javascript
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('dashboard has no serious or critical accessibility issues', async ({ page }) => {
  await page.goto('https://example.com/dashboard');

  const results = await new AxeBuilder({ page }).analyze();
  const severeViolations = results.violations.filter(
    (violation) => ['serious', 'critical'].includes(violation.impact),
  );

  expect(severeViolations).toEqual([]);
});
```

Using a severity filter can provide a phased rollout, but the project policy should eventually require fixing all relevant violations.

## 9.4 Common Violations

| Violation | Example | Remediation |
|---|---|---|
| Missing image alt text | `<img src="logo.png">` | Add meaningful `alt`, or `alt=""` for decorative images |
| Empty button name | `<button><svg /></button>` | Add accessible text or `aria-label` |
| Incorrect label | Input has no associated label | Use `<label for="id">` or `aria-label` |
| Low contrast | Gray text on light gray background | Improve foreground/background contrast |
| Missing page language | `<html>` has no `lang` | Add `lang="en"` |
| Invalid heading order | H1 followed by H3 | Use heading levels logically |
| Invalid ARIA | Unsupported or conflicting ARIA | Prefer native HTML and remove invalid ARIA |
| Missing landmarks | Page content outside landmarks | Use `<main>`, `<nav>`, `<header>`, and `<footer>` |

## 9.5 Sample Defect Report

```text
Title: Sign-in button is not keyboard accessible

Environment:
Browser: Chromium
Page: /login

Steps:
1. Open the login page.
2. Press Tab until the Sign In control receives focus.

Expected:
The Sign In control should receive a visible focus indicator and activate with Enter.

Actual:
The control has no accessible name and no visible focus state.

Severity:
Critical

Related WCAG:
- 2.1.1 Keyboard
- 2.4.7 Focus Visible
- 4.1.2 Name, Role, Value

Automated rule:
button-name

Suggested remediation:
Use a semantic button element and provide visible text:
<button type="submit">Sign In</button>
```

## 9.6 Reporting Checklist

Include:

- Page URL
- Browser and viewport
- WCAG criterion
- Axe rule ID
- Impact level
- Failing element
- Screenshot or trace
- Reproduction steps
- Expected behavior
- Suggested fix
- Verification steps

---

# 10. Practical Visual and Accessibility Test Example

```javascript
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.describe('login page quality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com/login');
  });

  test('login page visual snapshot', async ({ page }) => {
    await expect(page).toHaveScreenshot('login-page.png', {
      fullPage: true,
      animations: 'disabled',
      caret: 'hide',
      threshold: 0.1,
      maxDiffPixels: 100,
    });
  });

  test('login form element snapshot', async ({ page }) => {
    const loginForm = page.locator('#login-form');
    await expect(loginForm).toHaveScreenshot('login-form.png');
  });

  test('login page accessibility', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
```

---

# 11. CI/CD Integration

Recommended CI pipeline flow:

1. Install dependencies.
2. Install Playwright browsers.
3. Start the application.
4. Run functional tests.
5. Run visual tests.
6. Run accessibility tests.
7. Upload the HTML report and screenshots.
8. Fail the build for approved policy violations.

Example commands:

```bash
npm ci
npx playwright install --with-deps
npx playwright test
```

In CI, Playwright should use the same operating system and browser versions as the baseline environment.

---

# 12. Summary

- Visual regression testing detects unintended UI changes by comparing screenshots.
- `toHaveScreenshot()` creates and compares baseline images.
- `maxDiffPixels` controls the allowed number of changed pixels.
- Baselines should be updated only after intentional design changes are approved.
- Full-page screenshots verify an entire page; element screenshots isolate components.
- Cross-browser testing verifies consistent behavior and appearance across supported browsers.
- WCAG organizes accessibility requirements around Perceivable, Operable, Understandable, and Robust principles.
- Axe can automatically detect many accessibility violations.
- Automated testing is not enough; keyboard, screen reader, zoom, and usability testing are essential.

---

# 13. Revision Questions

1. What is visual regression testing?
2. How does `toHaveScreenshot()` work?
3. What is a baseline snapshot?
4. What is `maxDiffPixels`?
5. What is the difference between `threshold` and `maxDiffPixels`?
6. How do we update Playwright snapshots?
7. What is the difference between full-page and element-level screenshots?
8. Why is cross-browser visual testing important?
9. What are the four WCAG principles?
10. What is the difference between WCAG A, AA, and AAA?
11. What does `@axe-core/playwright` detect?
12. Why can automated accessibility testing not replace manual testing?
13. How do you report an accessibility violation?
14. What information should an accessibility defect report contain?
15. Give examples of common accessibility violations.
