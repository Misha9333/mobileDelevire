import { Text } from "react-native";
import { Screen } from "../../components/Screen";

export function SettingsScreen() {
  return (
    <Screen title="Settings">
      <Text>API URL is configured by EXPO_PUBLIC_API_URL.</Text>
    </Screen>
  );
}
