import { Text, View, StyleSheet } from "react-native";
import { Screen } from "../../api/components/Screen";

export function OrderDetailsScreen({ route }: any) {
  const order = route.params?.order;
  return (
    <Screen title="Order details">
      <Text style={styles.number}>{order?.trackingNumber}</Text>
      <Text>Status: {order?.status}</Text>
      <Text>Cargo: {order?.cargoDescription}</Text>
      <Text>Pickup: {order?.pickupAddress?.city}, {order?.pickupAddress?.street}</Text>
      <Text>Dropoff: {order?.dropoffAddress?.city}, {order?.dropoffAddress?.street}</Text>
      <Text>Price: {order?.deliveryPrice} RUB</Text>
      <View style={styles.box}>
        <Text style={styles.subtitle}>History</Text>
        {(order?.history ?? []).map((item: any) => (
          <Text key={item.id}>{item.status} - {new Date(item.createdAt).toLocaleString()}</Text>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  number: { fontWeight: "700", fontSize: 18 },
  subtitle: { fontWeight: "700" },
  box: { backgroundColor: "#fff", padding: 12, borderRadius: 8, gap: 4 }
});
