import { PropsWithChildren } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function Screen({ title, children }: PropsWithChildren<{ title?: string }>) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {children}
      </View>
    </SafeAreaView>
  );
}

export function Loading() {
  return (
    <Screen>
      <ActivityIndicator size="large" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8fafc" },
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: "700", color: "#111827" }
});
