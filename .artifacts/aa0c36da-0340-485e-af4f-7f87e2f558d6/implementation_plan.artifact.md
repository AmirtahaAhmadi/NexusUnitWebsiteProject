# Implementation Plan - In-App Browser and Deep Linking

This plan outlines the steps to integrate an in-app browser (like Telegram) and configure deep linking so that users are automatically returned to the app after completing an external action (like a payment).

## User Review Required

> [!IMPORTANT]
> **Custom URL Scheme**: I will be using `com.nexusunit.app` as the custom URL scheme. This means your payment gateway `callbackUrl` will need to be updated to use this scheme (e.g., `com.nexusunit.app://payment-callback`) when running inside the Android app.

## Proposed Changes

### 1. In-App Browser Integration
We will install the `@capacitor/browser` plugin to open links within the app's context.

#### [NEW] [browser_util.js](file:///C:/Users/Ali-mo/Desktop/Final%20Task/NexusUnitWebsite/src/core/Utils/browser_util.js)
*   Create a utility function to open external links using the `Browser` plugin if the app is running on a native platform.

---

### 2. Deep Linking Configuration (Android)
We need to register the custom URL scheme in the Android manifest so the phone knows to open your app when a matching link is clicked.

#### [MODIFY] [AndroidManifest.xml](file:///C:/Users/Ali-mo/Desktop/Final%20Task/NexusUnitWebsite/android/app/src/main/AndroidManifest.xml)
*   Add an `<intent-filter>` to the `MainActivity` to handle the `com.nexusunit.app` scheme.

---

### 3. Deep Linking Configuration (Capacitor)
Ensure Capacitor is configured to handle the scheme.

#### [MODIFY] [capacitor.config.json](file:///C:/Users/Ali-mo/Desktop/Final%20Task/NexusUnitWebsite/capacitor.config.json)
*   Verify the `appId` matches and potentially add deep link configuration if needed.

---

### 4. Update Payment Logic
We will update the payment step to use the custom scheme for the callback URL when running on Android.

#### [MODIFY] [step1.js](file:///C:/Users/Ali-mo/Desktop/Final%20Task/NexusUnitWebsite/src/core/Interceptor/Services/patch/step1.js)
*   Detect if the app is running on Capacitor.
*   If so, use `com.nexusunit.app://...` as the `callbackUrl`.

## Verification Plan

### Automated Tests
*   Run the build to ensure the `@capacitor/browser` plugin is correctly integrated.

### Manual Verification
1.  Open a link in the app. It should open in a specialized browser view *inside* the app, not in Chrome.
2.  If possible, test a mock payment callback using the `adb` command to see if the app launches:
    `adb shell am start -W -a android.intent.action.VIEW -d "com.nexusunit.app://test" com.nexusunit.app`

## Open Questions
*   Do you have a specific return URL (callback) that your payment gateway expects?
*   Should all external links open in the in-app browser, or only specific ones like payment pages?
