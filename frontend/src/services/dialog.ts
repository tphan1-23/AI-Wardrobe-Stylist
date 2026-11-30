// Confirm pop-ups that also work in a web browser. On a phone React Native's Alert shows a native dialog; on the web
// it does nothing at all, so "Remove this garment?" would silently never ask or remove anything. In a browser the same
// call uses the browser's own alert and confirm boxes. Pure TypeScript with the browser injected, so it is unit-tested
// (tests/dialog.test.ts); frontend/src/utils/alert.ts picks the right one for the platform.
export interface DialogButton {
  text: string;
  style?: "default" | "cancel" | "destructive";
  onPress?: () => void | Promise<void>;
}

export interface BrowserDialogs {
  alert(message: string): void;
  confirm(message: string): boolean;
}

// The text a browser box shows: the title, then the message under it.
export const dialogText = (title: string, message?: string) => (message ? `${title}\n\n${message}` : title);

// Same meaning as Alert.alert(title, message, buttons):
//  - no buttons, or a single one: show the message and then run that button;
//  - several buttons: ask OK / Cancel. OK runs the first button that is not "cancel" (the action), Cancel runs the
//    "cancel" button if there is one. A browser box cannot show three choices, so only the main action and the cancel
//    are offered.
export function showBrowserDialog(
  dialogs: BrowserDialogs,
  title: string,
  message?: string,
  buttons?: readonly DialogButton[],
): void {
  const text = dialogText(title, message);
  const list = buttons ?? [];
  if (list.length <= 1) {
    dialogs.alert(text);
    void list[0]?.onPress?.();
    return;
  }
  const action = list.find((b) => b.style !== "cancel");
  const cancel = list.find((b) => b.style === "cancel");
  if (dialogs.confirm(text)) void action?.onPress?.();
  else void cancel?.onPress?.();
}
