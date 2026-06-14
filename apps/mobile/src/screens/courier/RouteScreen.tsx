import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Alert, Button, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Screen } from "../../api/components/Screen";

export function RouteScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  async function loadLocation() {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Location", "Location permission is required for courier route.");
      return;
    }
    setLocation(await Location.getCurrentPositionAsync({}));
  }

  useEffect(() => {
    loadLocation();
  }, []);

  return (
    <Screen title="Route">
      {location ? (
        <MapView
          style={{ flex: 1, borderRadius: 8 }}
          initialRegion={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05
          }}
        >
          <Marker coordinate={location.coords} title="Current position" />
        </MapView>
      ) : (
        <Text>Location is not available yet.</Text>
      )}
      <Button title="Update location" onPress={loadLocation} />
    </Screen>
  );
}
