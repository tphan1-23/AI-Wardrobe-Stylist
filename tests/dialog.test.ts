// Confirm pop-ups in a browser, where React Native's Alert does nothing.
import { describe, expect, it, vi } from "vitest";
import { dialogText, showBrowserDialog, type DialogButton } from "../frontend/src/services/dialog.ts";

function browser(confirmAnswer = true) {
  return { alert: vi.fn(), confirm: vi.fn(() => confirmAnswer) };
}

const remove = () => vi.fn();
const buttons = (onRemove = remove(), onCancel = remove()): DialogButton[] => [
  { text: "Cancel", style: "cancel", onPress: onCancel },
  { text: "Remove", style: "destructive", onPress: onRemove },
];

describe("dialogText", () => {
  it("puts the message under the title, or shows the title alone", () => {
    expect(dialogText("Remove this garment?", "It will be gone.")).toBe("Remove this garment?\n\nIt will be gone.");
    expect(dialogText("Not your garment")).toBe("Not your garment");
  });
});

describe("showBrowserDialog", () => {
  it("asks OK or Cancel for a choice, and runs the action on OK", () => {
    const onRemove = remove();
    const onCancel = remove();
    const b = browser(true);
    showBrowserDialog(b, "Remove this garment?", "It will be gone.", buttons(onRemove, onCancel));
    expect(b.confirm).toHaveBeenCalledWith("Remove this garment?\n\nIt will be gone.");
    expect(onRemove).toHaveBeenCalledOnce();
    expect(onCancel).not.toHaveBeenCalled();
    expect(b.alert).not.toHaveBeenCalled();
  });

  it("runs only the cancel button, never the action, on Cancel", () => {
    const onRemove = remove();
    const onCancel = remove();
    showBrowserDialog(browser(false), "Remove?", undefined, buttons(onRemove, onCancel));
    expect(onRemove).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledOnce();
  });

  it("works when the cancel button has no handler, or when the action is listed first", () => {
    const onRemove = remove();
    showBrowserDialog(browser(false), "Remove?", undefined, [{ text: "Cancel", style: "cancel" }, { text: "Remove", onPress: onRemove }]);
    expect(onRemove).not.toHaveBeenCalled();
    showBrowserDialog(browser(true), "Remove?", undefined, [{ text: "Remove", onPress: onRemove }, { text: "Cancel", style: "cancel" }]);
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("shows a plain message when there is no choice, and runs the single button afterwards", () => {
    const b = browser();
    showBrowserDialog(b, "Not your garment", "Only Thanh can remove it.");
    expect(b.alert).toHaveBeenCalledWith("Not your garment\n\nOnly Thanh can remove it.");
    expect(b.confirm).not.toHaveBeenCalled();
    const ok = remove();
    showBrowserDialog(b, "Saved", undefined, [{ text: "OK", onPress: ok }]);
    expect(ok).toHaveBeenCalledOnce();
    expect(b.alert).toHaveBeenCalledTimes(2);
  });
});
