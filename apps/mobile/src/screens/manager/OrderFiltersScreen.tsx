import { Text } from "react-native";
import { Screen } from "../../api/components/Screen";

export function OrderFiltersScreen() {
  return (
    <Screen title="Order filters">
      <Text>Filter by CREATED, ASSIGNED, IN_TRANSIT, DELIVERED or CANCELLED in the admin web panel.</Text>
    </Screen>
  );
}
