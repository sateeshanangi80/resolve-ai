import { useState } from "react";
import {
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/context/AuthContext";
import { loginUser } from "@/services/authService";
import { isAxiosError } from "axios";
import { WelcomeArt, Wordmark } from "@/components/WelcomeArt";
import { Redirect, useRouter } from "expo-router";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { Colors } from "../../constants/colors";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { width, height } = useWindowDimensions();
  const wide = width >= 900;
  const compact = !wide && height < 660;
  const [message, setMessage] = useState("");
  const router = useRouter();
  const { login, isLoading, isAuthenticated } = useAuth();

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Redirect href="/dashboard" />;

  const handleLogin = async () => {
    if (loading || isLoading) return;
    setMessage("");
    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    if (newErrors.email || newErrors.password) return;

    try {
      setLoading(true);

      const data = await loginUser({
        email: email.trim(),
        password,
      });

      login(data.user, data.accessToken);

    } catch (error) {
      if (isAxiosError(error)) {
        setMessage(error.response?.data?.message || (error.response
          ? "Sign-in failed. Please try again."
          : "Unable to reach the server. Check your connection and try again."));
      } else {
        setMessage("Sign-in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={[styles.content, wide && styles.wideContent]}
          keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Pressable accessibilityRole="button" accessibilityLabel="Back to welcome"
              style={styles.back} onPress={() => router.canGoBack() ? router.back() : router.replace("/")}>
              <Text style={styles.arrow}>←</Text>
            </Pressable>
            <Wordmark />
          </View>
          <View style={[styles.main, wide && styles.split]}>
            {!compact && <WelcomeArt size={wide ? Math.min(width * 0.38, 450) : Math.min(170, height * 0.19)} />}
            <View style={[styles.form, wide && styles.card]}>
              <Text accessibilityRole="header" style={styles.title}>Welcome back</Text>
              <Text style={styles.subtitle}>Sign in to your ResolveAI workspace.</Text>
              <Input label="Email address" placeholder="you@example.com" value={email}
                onChangeText={setEmail} keyboardType="email-address" autoComplete="email"
                autoCapitalize="none" autoCorrect={false} error={errors.email} />
              <Input label="Password" placeholder="Enter your password" value={password}
                onChangeText={setPassword} secureTextEntry={!showPassword} autoComplete="current-password"
                autoCapitalize="none" autoCorrect={false} error={errors.password}
                returnKeyType="go" onSubmitEditing={handleLogin}
                trailing={
                  <Pressable accessibilityRole="button" accessibilityLabel={showPassword ? "Hide password" : "Show password"}
                    onPress={() => setShowPassword(value => !value)} style={styles.toggle}>
                    <Text style={styles.link}>{showPassword ? "Hide" : "Show"}</Text>
                  </Pressable>
                }
              />
              {message ? <Text accessibilityRole="alert" style={styles.error}>{message}</Text> : null}
              <View style={styles.action}>
                <Button title="Sign in" onPress={handleLogin} loading={loading || isLoading} />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { flexGrow: 1, padding: 24, alignItems: "center" },
  wideContent: { maxWidth: 1230, width: "100%", alignSelf: "center", padding: 40 },
  header: { alignItems: "center", width: "100%", flexDirection: "row", justifyContent: "center", minHeight: 45 },
  back: { position: "absolute", left: 0, backgroundColor: Colors.white, borderColor: Colors.border,
    borderWidth: 1, borderRadius: 24, height: 44, width: 44, alignItems: "center", justifyContent: "center" },
  arrow: { fontSize: 24, color: Colors.text },
  main: { flexGrow: 1, width: "100%", alignItems: "center", justifyContent: "center", gap: 26, paddingVertical: 28 },
  split: { flexDirection: "row", justifyContent: "space-evenly", paddingBottom: 60 },
  form: { width: "100%", maxWidth: 446 },
  card: { padding: 38, flexShrink: 1, borderColor: Colors.border, borderWidth: 1, borderRadius: 30,
    backgroundColor: Colors.white, boxShadow: "0 18px 60px rgba(53,33,118,0.07)" },
  title: { fontSize: 34, letterSpacing: -1.5, fontWeight: "700", color: Colors.text },
  subtitle: { fontSize: 15, color: Colors.secondaryText, marginTop: 8, marginBottom: 28, lineHeight: 22 },
  toggle: { padding: 15 },
  link: { color: Colors.primary, fontSize: 14, fontWeight: "600" },
  error: { color: Colors.error, lineHeight: 20, marginBottom: 12 },
  action: { marginTop: 8 },
});
