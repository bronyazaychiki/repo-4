/**
 * @vitest-environment jsdom
 */
import { mount } from "@vue/test-utils";
import { describe, it, expect, vi } from "vitest";
import { vNumbersOnly } from "../../../../presentation/directives/vNumbersOnly";
import { defineComponent } from "vue";

const TestComponent = defineComponent({
  directives: { NumbersOnly: vNumbersOnly },
  template: "<input v-numbers-only />",
});

describe("vNumbersOnly Directive", () => {
  it("should allow numbers from 1 to 9", async () => {
    const wrapper = mount(TestComponent);
    const input = wrapper.find("input");

    const event = new KeyboardEvent("keydown", { key: "5", cancelable: true });
    const spy = vi.spyOn(event, "preventDefault");

    await input.element.dispatchEvent(event);

    expect(spy).not.toHaveBeenCalled();
  });

  it("should prevent non-numeric characters (e.g., letters)", async () => {
    const wrapper = mount(TestComponent);
    const input = wrapper.find("input");

    const event = new KeyboardEvent("keydown", { key: "a", cancelable: true });
    const spy = vi.spyOn(event, "preventDefault");

    await input.element.dispatchEvent(event);

    expect(spy).toHaveBeenCalled();
  });

  it("should prevent '0' since Sudoku only uses 1-9", async () => {
    const wrapper = mount(TestComponent);
    const input = wrapper.find("input");

    const event = new KeyboardEvent("keydown", { key: "0", cancelable: true });
    const spy = vi.spyOn(event, "preventDefault");

    await input.element.dispatchEvent(event);

    expect(spy).toHaveBeenCalled();
  });

  it("should allow control keys like Backspace and Tab", async () => {
    const wrapper = mount(TestComponent);
    const input = wrapper.find("input");

    const allowedKeys = ["Backspace", "Tab", "ArrowLeft"];

    for (const key of allowedKeys) {
      const event = new KeyboardEvent("keydown", { key, cancelable: true });
      const spy = vi.spyOn(event, "preventDefault");

      await input.element.dispatchEvent(event);
      expect(spy).not.toHaveBeenCalled();
    }
  });
});
