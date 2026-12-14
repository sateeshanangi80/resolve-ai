import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resolve AI</Text>

      <Text style={styles.subtitle}>Smart support. Faster resolutions.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#2563EB",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 8,
  },
});
