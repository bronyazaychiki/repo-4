/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach } from "vitest";
import router from "../../../../presentation/router/index";
import i18n from "../../../../presentation/language/i18n";

describe("Router Configuration", () => {
  beforeEach(async () => {
    await router.push("/");
    await router.isReady();
    vi.clearAllMocks();
  });
  it("should have the correct route for the main game page", () => {
    const gameRoute = router.getRoutes().find((r) => r.name === "game");

    expect(gameRoute).toBeDefined();
    expect(gameRoute?.path).toBe("/");
    expect(gameRoute?.meta.title).toBe("app.title");
  });

  it("should update document.title after navigation using i18n", async () => {
    const expectedTitle = i18n.global.t("app.title");

    await router.push("/");
    await router.isReady();

    expect(document.title).toBe(expectedTitle);
  });

  it("should navigate to the game page by default", async () => {
    await router.push("/");

    expect(router.currentRoute.value.name).toBe("game");
  });

  it("should redirect unknown paths to the main game page", async () => {
    await router.push("/non-existent-page");

    await router.isReady();

    expect(router.currentRoute.value.path).toBe("/");
    expect(router.currentRoute.value.name).toBe("game");
  });
});
