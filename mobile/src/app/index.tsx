import { ActivityIndicator, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Wordmark, WelcomeArt } from "@/components/WelcomeArt";
import Button from "@/components/ui/Button";
import { Colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { width, height } = useWindowDimensions();
  const wide = width >= 900;
  const compact = !wide && height < 730;
  const artSize = wide ? Math.min(width * 0.41, 510) : Math.min(width * 0.83, height * (compact ? 0.29 : 0.4), 395);
  const fontSize = wide ? Math.min(width * 0.066, 88) : Math.min(width * 0.13, 57);

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <Wordmark />
        <ActivityIndicator color={Colors.primary} accessibilityLabel="Checking your session" />
      </View>
    );
  }

  if (isAuthenticated) return <Redirect href="/dashboard" />;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, wide && styles.wideContent, compact && styles.compactContent]}>
        <Wordmark />
        <View style={[styles.hero, wide && styles.wideHero, compact && styles.compactHero]}>
          <WelcomeArt size={artSize} />
          <View style={[styles.copy, wide && styles.wideCopy]}>
            <Text accessibilityRole="header" style={[styles.title, {
              fontSize, lineHeight: fontSize * 1.08, letterSpacing: -fontSize * 0.04,
              textAlign: wide ? "left" : "center",
            }]}>
              Support,{"\n"}<Text style={styles.accent}>simplified.</Text>
            </Text>
            <Text style={[styles.description, wide && styles.wideDescription]}>
              Track requests, see who’s helping, and follow each issue through to resolution.
            </Text>
            <View style={[styles.action, wide && styles.wideAction, compact && styles.compactAction]}>
              <Button title="Get started" onPress={() => router.push("/(auth)/login")} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  loading: { flex: 1, backgroundColor: Colors.background, alignItems: "center", justifyContent: "center", gap: 28 },
  content: { flexGrow: 1, paddingHorizontal: 25, paddingTop: 22, paddingBottom: 28, alignItems: "center" },
  wideContent: { width: "100%", maxWidth: 1280, paddingHorizontal: 62, alignSelf: "center", alignItems: "flex-start", paddingTop: 36 },
  hero: { flexGrow: 1, width: "100%", alignItems: "center", justifyContent: "space-evenly", paddingTop: 26, gap: 28 },
  wideHero: { flexDirection: "row-reverse", justifyContent: "space-between", paddingBottom: 56 },
  copy: { width: "100%", maxWidth: 440, alignItems: "center" },
  wideCopy: { flex: 1, maxWidth: 560, alignItems: "flex-start" },
  title: { fontWeight: "700", color: Colors.text },
  accent: { color: Colors.primary },
  description: { textAlign: "center", fontSize: 16, lineHeight: 25, maxWidth: 335, marginTop: 18, color: Colors.secondaryText },
  wideDescription: { textAlign: "left", fontSize: 19, lineHeight: 30, maxWidth: 410, marginTop: 24 },
  action: { width: "100%", marginTop: 36 },
  wideAction: { width: 205 },
  compactContent: { paddingTop: 12, paddingBottom: 18 },
  compactHero: { paddingTop: 12, gap: 14 },
  compactAction: { marginTop: 20 },
});
