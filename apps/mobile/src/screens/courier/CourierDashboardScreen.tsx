import { useEffect, useState } from "react";
import { Button, Text } from "react-native";
import { api } from "../../api/client";
import { Screen } from "../../api/components/Screen";

export function CourierDashboardScreen() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    api.courierOrders().then((orders) => setCount(orders.length)).catch(() => setCount(0));
  }, []);
  return (
    <Screen title="Courier dashboard">
      <Text>Active deliveries: {count}</Text>
      <Button title="Refresh dashboard" onPress={() => api.courierOrders().then((orders) => setCount(orders.length))} />
    </Screen>
  );
}
