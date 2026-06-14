import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput } from "react-native";
import { api } from "../../api/client";
import { Screen } from "../../api/components/Screen";

export function CreateOrderScreen() {
  const [cargoDescription, setCargoDescription] = useState("Documents");
  const [pickupStreet, setPickupStreet] = useState("Tverskaya");
  const [dropoffStreet, setDropoffStreet] = useState("Arbat");
  const [deliveryPrice, setDeliveryPrice] = useState("450");

  async function submit() {
    try {
      await api.createOrder({
        cargoDescription,
        deliveryPrice: Number(deliveryPrice),
        pickupAddress: { city: "Moscow", street: pickupStreet, house: "1" },
        dropoffAddress: { city: "Moscow", street: dropoffStreet, house: "10" }
      });
      Alert.alert("Order created", "A manager will assign a courier soon.");
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <Screen title="Create order">
      <TextInput style={styles.input} value={cargoDescription} onChangeText={setCargoDescription} placeholder="Cargo description" />
      <TextInput style={styles.input} value={pickupStreet} onChangeText={setPickupStreet} placeholder="Pickup street" />
      <TextInput style={styles.input} value={dropoffStreet} onChangeText={setDropoffStreet} placeholder="Dropoff street" />
      <TextInput style={styles.input} value={deliveryPrice} onChangeText={setDeliveryPrice} keyboardType="numeric" placeholder="Delivery price" />
      <Button title="Submit request" onPress={submit} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12 }
});
