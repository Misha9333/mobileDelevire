import { Pressable, StyleSheet, Text, View } from "react-native";

export function OrderCard({ order, onPress }: { order: any; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.number}>{order.trackingNumber}</Text>
        <Text style={styles.status}>{order.status}</Text>
      </View>
      <Text style={styles.text}>{order.cargoDescription}</Text>
      <Text style={styles.muted}>
        {order.pickupAddress?.street} {"->"} {order.dropoffAddress?.street}
      </Text>
      <Text style={styles.price}>{order.deliveryPrice} RUB</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 8, padding: 14, gap: 6, borderWidth: 1, borderColor: "#e5e7eb" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  number: { fontWeight: "700", color: "#111827" },
  status: { color: "#0f766e", fontWeight: "700" },
  text: { color: "#111827" },
  muted: { color: "#6b7280" },
  price: { color: "#2563eb", fontWeight: "700" }
});
