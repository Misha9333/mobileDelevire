import { Text } from "react-native";
import { Screen } from "../../api/components/Screen";
import { API_URL } from "../../api/client";

export function SettingsScreen() {
  return (
    <Screen title="Settings">
      <Text>API URL: {API_URL}</Text>
    </Screen>
  );
}
