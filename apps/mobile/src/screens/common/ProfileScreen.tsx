import { Button, Text, StyleSheet } from "react-native";
import { Screen } from "../../api/components/Screen";
import { useAuth } from "../../context/AuthContext";

export function ProfileScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  return (
    <Screen title="Profile">
      <Text style={styles.name}>{user?.fullName}</Text>
      <Text style={styles.text}>{user?.email}</Text>
      <Text style={styles.role}>{user?.role}</Text>
      <Button title="Settings" onPress={() => navigation.navigate("Settings")} />
      <Button title="Logout" onPress={logout} color="#dc2626" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 20, fontWeight: "700" },
  text: { color: "#374151" },
  role: { color: "#0f766e", fontWeight: "700" }
});
