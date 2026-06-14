import { Text } from "react-native";
import { Screen } from "../../api/components/Screen";

export function AssignCourierScreen() {
  return (
    <Screen title="Assign courier">
      <Text>Use the web admin panel for courier assignment. The mobile screen is reserved for manager approval flow.</Text>
    </Screen>
  );
}
