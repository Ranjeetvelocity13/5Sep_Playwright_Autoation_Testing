# Mobile & Device Emulation

## 1. Introduction

Mobile and device emulation allows Playwright tests to simulate real mobile and tablet devices.

It helps verify:

- Responsive layouts
- Mobile viewport size
- Touch interactions
- Device pixel ratio
- User agent
- Geolocation
- Browser permissions
- Mobile browser behavior

Playwright can use predefined device profiles or custom viewport settings.

---

# 2. Viewport

## 2.1 What Is a Viewport?

The viewport is the visible browser area available to a web page.

Desktop example:

```javascript
await page.setViewportSize({
  width: 1280,
  height: 900,
});
```

Mobile example:

```javascript
await page.setViewportSize({
  width: 390,
  height: 844,
});
```

## 2.2 Viewport vs Screen Size

- **Viewport:** Browser content area.
- **Screen size:** Physical screen dimensions.
- **Browser bars and tabs:** Reduce the available viewport area.

## 2.3 Responsive Testing

```javascript
const { test, expect } = require('@playwright/test');

test('verify mobile layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('https://example.com');

  await expect(page.locator('nav')).toBeVisible();
});
```

## 2.4 Common Viewports

| Device Type | Width | Height |
|---|---:|---:|
| Small mobile | 360 | 800 |
| iPhone 13/14 | 390 | 844 |
| iPhone 14 Pro Max | 430 | 932 |
| Android tablet | 768 | 1024 |
| Laptop | 1366 | 768 |
| Desktop | 1920 | 1080 |

## 2.5 Test Multiple Viewports

```javascript
const viewports = [
  { name: 'Mobile', width: 390, height: 844 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1366, height: 768 },
];

for (const viewport of viewports) {
  test(`layout at ${viewport.name} viewport`, async ({ page }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });

    await page.goto('https://example.com');
  });
}
```

---

# 3. Device Emulation

## 3.1 Using Predefined Devices

Playwright provides device profiles in `devices`.

```javascript
import { test, devices } from '@playwright/test';

const iPhone13 = devices['iPhone 13'];

test.use(iPhone13);

test('iPhone test', async ({ page }) => {
  await page.goto('https://example.com');
});
```

A device profile can configure:

- Viewport
- User agent
- Device scale factor
- Touch support
- Mobile mode

## 3.2 Device Configuration in `playwright.config.js`

```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'Desktop Chrome',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'iPhone 13',
      use: {
        ...devices['iPhone 13'],
      },
    },
  ],
});
```

Run all projects:

```bash
npx playwright test
```

Run only the mobile project:

```bash
npx playwright test --project="iPhone 13"
```

## 3.3 Custom Mobile Context

```javascript
import { test, devices } from '@playwright/test';

test('custom mobile context', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    userAgent: 'Custom Mobile Browser',
  });

  const page = await context.newPage();
  await page.goto('https://example.com');

  await context.close();
});
```

## 3.4 Important Device Options

| Option | Description |
|---|---|
| `viewport` | Width and height of the browser page |
| `deviceScaleFactor` | Screen pixel density |
| `isMobile` | Enables mobile browser behavior |
| `hasTouch` | Enables touch support |
| `userAgent` | Identifies the browser/device to the website |
| `locale` | Browser language and regional format |
| `timezoneId` | Browser time zone |

---

# 4. Mobile Browser Features

## 4.1 Touch Support

Enable touch in the browser context:

```javascript
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});
```

Tap an element:

```javascript
await page.getByRole('button', { name: 'Submit' }).tap();
```

Use `tap()` instead of `click()` when testing touch behavior.

## 4.2 Browser Zoom and Viewport Meta Tag

Mobile web pages should contain:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

Without this tag, a mobile browser may render and scale the page incorrectly.

## 4.3 Responsive CSS

```css
.container {
  width: 100%;
}

@media (max-width: 768px) {
  .container {
    display: block;
  }
}
```

Example Playwright check:

```javascript
const container = page.locator('.container');
await expect(container).toBeVisible();

const box = await container.boundingBox();
expect(box.width).toBeLessThanOrEqual(390);
```

## 4.4 Orientation

```javascript
await page.setViewportSize({
  width: 844,
  height: 390,
});
```

This simulates a device in landscape orientation.

Test portrait and landscape layouts:

```javascript
for (const size of [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
]) {
  await page.setViewportSize(size);
  await expect(page.locator('#main-content')).toBeVisible();
}
```

---

# 5. Geolocation

## 5.1 What Is Geolocation?

Geolocation provides a device's latitude and longitude to a website.

It is commonly used by:

- Maps
- Delivery applications
- Ride-sharing applications
- Weather applications
- Location-based search
- Store locators

## 5.2 Configure Geolocation

```javascript
import { test } from '@playwright/test';

test.use({
  geolocation: {
    latitude: 18.5204,
    longitude: 73.8567,
  },
  permissions: ['geolocation'],
});

test('Pune location test', async ({ page }) => {
  await page.goto('https://example.com');
});
```

Pune coordinates:

- Latitude: `18.5204`
- Longitude: `73.8567`

## 5.3 Configure Geolocation Dynamically

```javascript
await browserContext.grantPermissions(['geolocation']);

await browserContext.setGeolocation({
  latitude: 19.0760,
  longitude: 72.8777,
});
```

Mumbai coordinates:

- Latitude: `19.0760`
- Longitude: `72.8777`

## 5.4 Read Geolocation in the Browser

```javascript
await page.goto('https://example.com/location');

const result = await page.evaluate(() => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      position => resolve({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      }),
      error => reject(error.message),
    );
  });
});

console.log(result);
```

## 5.5 Change Location During a Test

```javascript
await context.setGeolocation({
  latitude: 28.6139,
  longitude: 77.2090,
});
```

This helps test location switching without changing devices or browsers.

---

# 6. Browser Permissions

## 6.1 What Are Permissions?

Browser permissions control access to sensitive features.

Examples:

- Geolocation
- Camera
- Microphone
- Notifications
- Clipboard
- Screen sharing
- Bluetooth
- Storage access

## 6.2 Grant Permissions for a Context

```javascript
await context.grantPermissions(['geolocation']);
```

For multiple permissions:

```javascript
await context.grantPermissions([
  'geolocation',
  'notifications',
]);
```

## 6.3 Configure Permissions in Tests

```javascript
import { test } from '@playwright/test';

test.use({
  permissions: ['geolocation', 'notifications'],
});
```

## 6.4 Clear Permissions

```javascript
await context.clearPermissions();
```

This returns permission handling to the browser's normal state.

## 6.5 Deny or Test Permission Behavior

```javascript
await context.clearPermissions();
await page.goto('https://example.com/location');

await page.evaluate(() => {
  navigator.permissions.query({ name: 'geolocation' }).then(result => {
    console.log(result.state);
  });
});
```

Possible states:

- `granted`
- `denied`
- `prompt`

## 6.6 Permission for a Specific Origin

```javascript
await context.grantPermissions(['geolocation'], {
  origin: 'https://example.com',
});
```

## 6.7 Notifications

```javascript
await context.grantPermissions(['notifications']);

const result = await page.evaluate(() => Notification.permission);
console.log(result);
```

---

# 7. Locale and Time Zone

## 7.1 Locale

The locale controls language and regional formats.

```javascript
import { test } from '@playwright/test';

test.use({
  locale: 'en-IN',
});
```

Examples:

- `en-US`
- `en-IN`
- `hi-IN`
- `fr-FR`
- `de-DE`

## 7.2 Time Zone

```javascript
import { test } from '@playwright/test';

test.use({
  timezoneId: 'Asia/Kolkata',
});
```

## 7.3 Verify Date and Time

```javascript
const browserTime = await page.evaluate(() => {
  return new Date().toString();
});

console.log(browserTime);
```

---

# 8. Complete Mobile Context Example

```javascript
import { test, expect } from '@playwright/test';

test('complete mobile test', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',
    permissions: ['geolocation'],
    geolocation: {
      latitude: 18.5204,
      longitude: 73.8567,
    },
  });

  const page = await context.newPage();

  await page.goto('https://example.com');

  await expect(page.locator('body')).toBeVisible();

  await context.close();
});
```

---

# 9. Mobile Test in `playwright.config.js`

```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'https://example.com',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'Desktop Chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
        permissions: ['geolocation'],
        geolocation: {
          latitude: 19.0760,
          longitude: 72.8777,
        },
      },
    },
  ],
});
```

---

# 10. Mobile Testing Checklist

## Layout

- Page fits the viewport.
- Text is readable.
- Buttons have usable touch size.
- No horizontal scrolling.
- Images resize correctly.
- Navigation works in mobile layout.
- Dialogs fit within the viewport.

## Touch

- Buttons respond to tap.
- Input fields open correctly.
- Swipe and scroll behave correctly.
- Dropdowns are usable.
- Click and hover-dependent UI has touch alternatives.

## Geolocation

- Permission is granted or denied correctly.
- Page handles denied location access.
- Location changes update the UI.
- Coordinates are correctly sent to APIs.

## Permissions

- Camera and microphone prompts work correctly.
- Notification permission handling is correct.
- Clipboard behavior is expected.
- Permission denial does not crash the application.

## Device

- Test portrait and landscape modes.
- Test low and high DPR devices.
- Test common mobile browsers.
- Test with and without touch support.
- Test slow network conditions if required.

---

# 11. Common Errors and Solutions

| Problem | Possible Cause | Solution |
|---|---|---|
| Mobile layout does not activate | Missing mobile viewport meta tag | Add the viewport meta tag |
| `tap()` does not work | Touch not enabled | Set `hasTouch: true` |
| Geolocation is unavailable | Permission not granted | Grant `geolocation` permission |
| Wrong location | Old geolocation value | Call `context.setGeolocation()` |
| Desktop layout appears on mobile | Mobile project or user agent missing | Configure a mobile device profile |
| Elements are clipped | Fixed width or overflow | Use responsive CSS and test smaller viewports |

---

# 12. Summary

- Viewport emulation tests responsive layouts at fixed widths and heights.
- Device profiles simulate real mobile and tablet devices.
- `isMobile` enables mobile browser behavior.
- `hasTouch` enables touch interaction testing.
- Geolocation emulates latitude and longitude values.
- Permissions control access to geolocation, camera, microphone, notifications, and clipboard.
- `locale` and `timezoneId` test regional behavior.
- Mobile testing should include portrait, landscape, touch, permission denial, geolocation, and responsive layout checks.
