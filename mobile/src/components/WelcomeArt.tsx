import { Image, StyleSheet, Text, View } from "react-native";
import { Colors } from "@/constants/colors";

export function Wordmark() {
  return (
    <View style={styles.brand} accessible accessibilityLabel="Resolve AI">
      <Image source={require("@/assets/images/resolve.png")} style={styles.logo} />
      <Text style={styles.name}>Resolve<Text style={styles.ai}>AI</Text></Text>
    </View>
  );
}

export function WelcomeArt({ size }: { size: number }) {
  return (
    <View style={[styles.art, { width: size, height: size }]} accessible={false}>
      <View style={styles.outerRing} />
      <View style={styles.innerRing} />
      <Image source={require("@/assets/images/support.png")} style={styles.robot}
        resizeMode="contain" accessible={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: "row", alignItems: "center", gap: 9 },
  logo: { width: 39, height: 39 },
  name: { fontSize: 23, fontWeight: "700", color: Colors.text, letterSpacing: -1 },
  ai: { color: Colors.primary },
  art: { alignItems: "center", justifyContent: "center", alignSelf: "center" },
  outerRing: {
    position: "absolute", width: "100%", height: "100%", borderRadius: 600,
    borderWidth: 1, borderColor: "#E3DEFE", backgroundColor: "#F1EFFF",
  },
  innerRing: {
    position: "absolute", width: "84%", height: "84%", borderRadius: 600,
    backgroundColor: "#E6E0FF", borderColor: "#D9D1FA", borderWidth: 1,
  },
  robot: { width: "96%", height: "96%" },
});
