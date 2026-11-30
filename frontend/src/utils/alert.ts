import { Alert, Platform } from "react-native";
import { showBrowserDialog, type DialogButton } from "../services/dialog";

// Alert.alert on a phone, the browser's own alert and confirm boxes on the web (where Alert.alert does nothing).
export function showAlert(title: string, message?: string, buttons?: DialogButton[]): void {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    showBrowserDialog(
      { alert: (text) => window.alert(text), confirm: (text) => window.confirm(text) },
      title,
      message,
      buttons,
    );
    return;
  }
  Alert.alert(title, message, buttons);
}
