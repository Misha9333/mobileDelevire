import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Text, View } from "react-native";
import { api } from "../../api/client";
import { OrderCard } from "../../api/components/OrderCard";
import { Screen } from "../../api/components/Screen";

export function MyDeliveriesScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const load = () => api.courierOrders().then(setOrders).catch(() => setOrders([]));
  useEffect(() => {
    void load();
  }, []);

  async function status(id: string, value: string) {
    try {
      await api.changeCourierStatus(id, value);
      load();
    } catch (error) {
      Alert.alert("Status error", error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <Screen title="My deliveries">
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No assigned deliveries.</Text>}
        renderItem={({ item }) => (
          <View style={{ gap: 8, marginBottom: 8 }}>
            <OrderCard order={item} />
            <Button title="Picked up" onPress={() => status(item.id, "PICKED_UP")} />
            <Button title="In transit" onPress={() => status(item.id, "IN_TRANSIT")} />
            <Button title="Delivered" onPress={() => status(item.id, "DELIVERED")} />
          </View>
        )}
      />
    </Screen>
  );
}
