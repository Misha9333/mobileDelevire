import { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import { api } from "../../api/client";
import { Screen } from "../../api/components/Screen";

export function UsersScreen() {
  const [users, setUsers] = useState<any[]>([]);
  useEffect(() => {
    api.users().then(setUsers).catch(() => setUsers([]));
  }, []);
  return (
    <Screen title="Users">
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No users.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.fullName}</Text>
            <Text>{item.email}</Text>
            <Text style={styles.role}>{item.role}</Text>
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 8 },
  name: { fontWeight: "700" },
  role: { color: "#0f766e", fontWeight: "700" }
});
