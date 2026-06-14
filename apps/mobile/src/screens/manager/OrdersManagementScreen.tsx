import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import { api } from "../../api/client";
import { OrderCard } from "../../api/components/OrderCard";
import { Screen } from "../../api/components/Screen";

export function OrdersManagementScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    api.allOrders().then(setOrders).catch(() => setOrders([]));
  }, []);
  return (
    <Screen title="Orders management">
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No orders.</Text>}
        renderItem={({ item }) => <OrderCard order={item} />}
      />
    </Screen>
  );
}
