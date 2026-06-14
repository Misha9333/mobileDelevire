import { useCallback, useState } from "react";
import { Button, FlatList, RefreshControl, Text } from "react-native";
import { api } from "../../api/client";
import { OrderCard } from "../../api/components/OrderCard";
import { Screen } from "../../api/components/Screen";

export function CustomerHomeScreen({ navigation }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      setOrders(await api.meOrders());
    } finally {
      setRefreshing(false);
    }
  }, []);

  return (
    <Screen title="My deliveries">
      <Button title="Refresh" onPress={load} />
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
        ListEmptyComponent={<Text>No orders yet. Pull to refresh or create a delivery request.</Text>}
        renderItem={({ item }) => <OrderCard order={item} onPress={() => navigation.navigate("OrderDetails", { order: item })} />}
      />
    </Screen>
  );
}
