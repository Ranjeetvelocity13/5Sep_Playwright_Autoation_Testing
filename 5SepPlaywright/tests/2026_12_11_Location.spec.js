import { test, expect } from '@playwright/test';

test('Check geolocation permission and location', async ({ page }) => {
    const expectedLocation = { latitude: 37.7749, longitude: -122.4194 };
    const context = page.context();

    await context.grantPermissions(['geolocation']);
    await context.setGeolocation(expectedLocation);
    await page.goto('https://www.google.com/');

    const result = await page.evaluate(async () => {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        return {
            permission: permission.state,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        };
    });

    console.log('Geolocation permission:', result.permission);
    console.log('Geolocation coordinates:', result.latitude, result.longitude);
    expect(result.permission).toBe('granted');
    expect(result.latitude).toBe(expectedLocation.latitude);
    expect(result.longitude).toBe(expectedLocation.longitude);
});

/*
Geolocation interview questions:

1. What does grantPermissions(['geolocation']) do?
   It allows the page to request geolocation; it does not set coordinates.

2. How do you set a predictable location in Playwright?
   Use context.setGeolocation({ latitude, longitude }).

3. How does a web page access the location?
   Through navigator.geolocation.getCurrentPosition(), which is asynchronous.

4. Why use fixed coordinates in a test?
   They make the test repeatable and independent of the computer's actual location.

5. Are the coordinates in this test the computer's real location?
   No. Playwright simulates the configured coordinates for the browser context.

6. What does this test verify?
   That permission is granted and the browser returns the configured coordinates.
*/
test('Check camera and microphone permissions', async ({ page }) => {
    // Allow the website to use the camera and microphone.
    await page.context().grantPermissions(['camera', 'microphone']);
    await page.goto('https://webcamtests.com/');

    // Read both permission statuses.
    const permissions = await page.evaluate(async () => {
        const camera = await navigator.permissions.query({ name: 'camera' });
        const microphone = await navigator.permissions.query({ name: 'microphone' });

        return {
            camera: camera.state,
            microphone: microphone.state
        };
    });

    console.log('Camera permission:', permissions.camera);
    console.log('Microphone permission:', permissions.microphone);

    // Check that both permissions were granted.
    expect(permissions.camera).toBe('granted');
    expect(permissions.microphone).toBe('granted');
});
