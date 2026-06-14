import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput } from "react-native";
import { api } from "../../api/client";
import { Screen } from "../../api/components/Screen";

export function OrderTrackingScreen() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<any>(null);

  async function track() {
    try {
      setOrder(await api.trackOrder(orderId));
    } catch (error) {
      Alert.alert("Tracking error", error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <Screen title="Track order">
      <TextInput style={styles.input} value={orderId} onChangeText={setOrderId} placeholder="Order id" />
      <Button title="Track" onPress={track} />
      {order ? (
        <>
          <Text style={styles.status}>{order.status}</Text>
          <Text>{order.trackingNumber}</Text>
          <Text>Courier: {order.courier?.fullName ?? "Not assigned"}</Text>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12 },
  status: { fontSize: 22, fontWeight: "700", color: "#0f766e" }
});
