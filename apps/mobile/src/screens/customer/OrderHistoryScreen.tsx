import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import { api } from "../../api/client";
import { OrderCard } from "../../api/components/OrderCard";
import { Screen } from "../../api/components/Screen";

export function OrderHistoryScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    api.meOrders().then(setOrders).catch(() => setOrders([]));
  }, []);
  return (
    <Screen title="Order history">
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No history.</Text>}
        renderItem={({ item }) => <OrderCard order={item} />}
      />
    </Screen>
  );
}
