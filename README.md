# Browser Detection

A utility for detecting browser support for Braintree libs.

## Example

Import the named exports you need from the package entrypoint:

```js
import { isAndroid, isIos } from "@braintree/browser-detection";

console.log("Android", isAndroid());
console.log("iOS", isIos());
```

### Notes on isIpadOs

`isIpadOS` is a new option for browser detection, and is also included in isIos. isIos defaults to checking for iPads to maintain consistent behavior with how it acted in the past. If `checkIpadOS` is set to false, then it will only check for older gen iPads and current iOS

```js
import { isIos } from "@braintree/browser-detection";

// assume ua is from iPadOs 13 "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.4 Safari/605.1.15"
const ua = window.navigator.userAgent;

isIos(ua);
// will return true

isIos(ua, false);
// will return false
```

### Notes on Safari

`isSafari` is used for _desktop_ Safari detection, if you are trying to detect an iOS version of Safari, use `isIosSafari`.

## Testing

### Unit Tests

Run the unit tests:

```sh
npm test
```

### Integration Tests

The library includes [Vitest Browser Mode](https://vitest.dev/guide/browser/) tests that verify browser detection functions in real browsers. Vitest uses Playwright to run the tests directly in Chromium, Firefox, and WebKit. The tests are written in a single file, [browser-detection.spec.ts](./src/__tests__/integration/browser-detection.spec.ts), and all browsers can be seen at [vitest.browser.config.ts](./vitest.browser.config.ts). WebKit only runs on macOS.

Install the Playwright browsers once (WebKit is only needed on macOS):

```sh
npx playwright install chromium firefox webkit
```

Then run the integration tests:

```sh
npm run test:integration
```
