import { useEffect, useState } from "react";
import { Text } from "react-native";
import { api } from "../../api/client";
import { Screen } from "../../api/components/Screen";

export function AdminStatisticsScreen() {
  const [stats, setStats] = useState<any>(null);
  useEffect(() => {
    api.statisticsOrders().then(setStats).catch(() => setStats(null));
  }, []);
  return (
    <Screen title="Statistics">
      <Text>Total orders: {stats?.total ?? 0}</Text>
      {(stats?.byStatus ?? []).map((item: any) => (
        <Text key={item.status}>{item.status}: {item.count}</Text>
      ))}
    </Screen>
  );
}
