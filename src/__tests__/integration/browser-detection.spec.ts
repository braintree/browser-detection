import { describe, expect, test } from "vitest";
import { server } from "vitest/browser";
import {
  hasSoftwareKeyboard,
  isAndroid,
  isChrome,
  isChromeOS,
  isDuckDuckGo,
  isEdge,
  isFirefox,
  isIe,
  isIe10,
  isIe11,
  isIe9,
  isIos,
  isIosFirefox,
  isIosGoogleSearchApp,
  isIosSafari,
  isIosUIWebview,
  isIosWebview,
  isIosWKWebview,
  isIpadOS,
  isMobileFirefox,
  isOpera,
  isSafari,
  isSamsungBrowser,
  isSilk,
  supportsPaymentRequestApi,
  supportsPopups,
} from "../../browser-detection";

describe.runIf(server.browser === "chromium")("in Chromium", () => {
  test("isChrome is true", () => {
    expect(isChrome()).toBe(true);
  });

  test("isFirefox is false", () => {
    expect(isFirefox()).toBe(false);
  });

  test("isSafari is false", () => {
    expect(isSafari()).toBe(false);
  });

  test("supportsPaymentRequestApi is true", () => {
    expect(supportsPaymentRequestApi()).toBe(true);
  });
});

describe.runIf(server.browser === "firefox")("in Firefox", () => {
  test("isChrome is false", () => {
    expect(isChrome()).toBe(false);
  });

  test("isFirefox is true", () => {
    expect(isFirefox()).toBe(true);
  });

  test("isSafari is false", () => {
    expect(isSafari()).toBe(false);
  });

  test("supportsPaymentRequestApi is false", () => {
    expect(supportsPaymentRequestApi()).toBe(false);
  });
});

describe.runIf(server.browser === "webkit")("in WebKit (Safari)", () => {
  test("isChrome is false", () => {
    expect(isChrome()).toBe(false);
  });

  test("isFirefox is false", () => {
    expect(isFirefox()).toBe(false);
  });

  test("isSafari is true", () => {
    expect(isSafari()).toBe(true);
  });
});

describe("in every desktop browser", () => {
  test("isAndroid is false", () => {
    expect(isAndroid()).toBe(false);
  });

  test("isChromeOS is false", () => {
    expect(isChromeOS()).toBe(false);
  });

  test("isDuckDuckGo is false", () => {
    expect(isDuckDuckGo()).toBe(false);
  });

  test("isEdge is false", () => {
    expect(isEdge()).toBe(false);
  });

  test("isIe is false", () => {
    expect(isIe()).toBe(false);
  });

  test("isIe9 is false", () => {
    expect(isIe9()).toBe(false);
  });

  test("isIe10 is false", () => {
    expect(isIe10()).toBe(false);
  });

  test("isIe11 is false", () => {
    expect(isIe11()).toBe(false);
  });

  test("isIos is false", () => {
    expect(isIos()).toBe(false);
  });

  test("isIosFirefox is false", () => {
    expect(isIosFirefox()).toBe(false);
  });

  test("isIosGoogleSearchApp is false", () => {
    expect(isIosGoogleSearchApp()).toBe(false);
  });

  test("isIosSafari is false", () => {
    expect(isIosSafari()).toBe(false);
  });

  test("isIosWebview is false", () => {
    expect(isIosWebview()).toBe(false);
  });

  test("isIosUIWebview is false", () => {
    expect(isIosUIWebview()).toBe(false);
  });

  test("isIosWKWebview is false", () => {
    expect(isIosWKWebview()).toBe(false);
  });

  test("isIpadOS is false", () => {
    expect(isIpadOS()).toBe(false);
  });

  test("isMobileFirefox is false", () => {
    expect(isMobileFirefox()).toBe(false);
  });

  test("isOpera is false", () => {
    expect(isOpera()).toBe(false);
  });

  test("isSamsungBrowser is false", () => {
    expect(isSamsungBrowser()).toBe(false);
  });

  test("isSilk is false", () => {
    expect(isSilk()).toBe(false);
  });

  test("hasSoftwareKeyboard is false", () => {
    expect(hasSoftwareKeyboard()).toBe(false);
  });

  test("supportsPopups is true", () => {
    expect(supportsPopups()).toBe(true);
  });
});
