import { Text } from "react-native";
import { Screen } from "../../api/components/Screen";

export function DeliveryDetailsScreen({ route }: any) {
  const order = route.params?.order;
  return (
    <Screen title="Delivery details">
      <Text>{order?.trackingNumber}</Text>
      <Text>{order?.pickupAddress?.street} {"->"} {order?.dropoffAddress?.street}</Text>
      <Text>Customer: {order?.customer?.fullName}</Text>
    </Screen>
  );
}
