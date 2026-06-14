import { Text } from "react-native";
import { Screen } from "../../api/components/Screen";

export function SystemSettingsScreen() {
  return (
    <Screen title="System settings">
      <Text>System dictionaries, order statuses and notification settings are documented in docs/PROJECT_GUIDE.md.</Text>
    </Screen>
  );
}
