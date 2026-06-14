import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Text, View } from "react-native";
import { api } from "../../api/client";
import { OrderCard } from "../../api/components/OrderCard";
import { Screen } from "../../api/components/Screen";

export function AvailableOrdersScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const load = () => api.availableOrders().then(setOrders).catch(() => setOrders([]));
  useEffect(() => {
    void load();
  }, []);

  async function accept(id: string) {
    try {
      await api.acceptOrder(id);
      Alert.alert("Accepted", "Order moved to your deliveries.");
      load();
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <Screen title="Available orders">
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No available orders.</Text>}
        renderItem={({ item }) => (
          <View style={{ gap: 8, marginBottom: 8 }}>
            <OrderCard order={item} />
            <Button title="Accept" onPress={() => accept(item.id)} />
          </View>
        )}
      />
    </Screen>
  );
}
