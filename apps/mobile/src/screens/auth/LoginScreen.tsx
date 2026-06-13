import { useState } from "react";
import { Alert, Button, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Screen } from "../../components/Screen";
import { useAuth } from "../../context/AuthContext";

export function LoginScreen({ navigation }: any) {
  const { login } = useAuth();
  const [email, setEmail] = useState("customer@delivery.local");
  const [password, setPassword] = useState("Password123!");
  const [loading, setLoading] = useState(false);

  async function submit() {
    try {
      setLoading(true);
      await login(email, password);
    } catch (error) {
      Alert.alert("Login failed", error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen title="Delivery login">
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" placeholder="Email" />
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" />
      <Button title={loading ? "Loading..." : "Login"} onPress={submit} disabled={loading} />
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Create account</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12 },
  link: { color: "#2563eb", fontWeight: "700", textAlign: "center", marginTop: 12 }
});
