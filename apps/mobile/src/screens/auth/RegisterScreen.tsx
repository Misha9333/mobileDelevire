import { useState } from "react";
import { Alert, Button, TextInput, StyleSheet } from "react-native";
import { Screen } from "../../api/components/Screen";
import { Role } from "../../api/client";
import { useAuth } from "../../context/AuthContext";

export function RegisterScreen() {
  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role] = useState<Role>("CUSTOMER");

  async function submit() {
    try {
      await register({ fullName, email, phone, password, role });
    } catch (error) {
      Alert.alert("Registration failed", error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <Screen title="Create account">
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Full name" />
      <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" placeholder="Email" />
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone" />
      <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" />
      <Button title="Register" onPress={submit} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12 }
});
