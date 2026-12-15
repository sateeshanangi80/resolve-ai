import { useState } from "react";
import {
  Alert,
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
import axios from "axios";
import { useRouter } from "expo-router";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { Colors } from "../../constants/colors";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const { login } = useAuth();

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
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

      router.replace("/dashboard");
      Alert.alert(
        "Login successful",
        `Welcome ${data.user.name}\nRole: ${data.user.role}`,
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Error message:", error.message);
        console.log("Error code:", error.code);
        console.log("Status:", error.response?.status);

        if (!error.response) {
          Alert.alert(
            "Connection failed",
            "Unable to reach the backend server.",
          );
        } else if (error.response.status === 401) {
          Alert.alert("Login failed", "Invalid email or password.");
        } else {
          Alert.alert(
            "Login failed",
            error.response.data?.message || "Server error",
          );
        }
      } else {
        Alert.alert("Error", "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.logo}>Resolve AI</Text>

            <Text style={styles.title}>Welcome back</Text>

            <Text style={styles.subtitle}>
              Sign in to manage your support tickets.
            </Text>
          </View>

          <Input
            label="Email address"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            error={errors.password}
          />

          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            style={styles.passwordToggle}
          >
            <Text style={styles.link}>
              {showPassword ? "Hide password" : "Show password"}
            </Text>
          </Pressable>

          <Button title="Sign in" onPress={handleLogin} loading={loading} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  header: {
    marginBottom: 36,
  },
  logo: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.secondaryText,
    marginTop: 8,
    lineHeight: 22,
  },
  passwordToggle: {
    alignSelf: "flex-end",
    marginBottom: 24,
    paddingVertical: 8,
  },
  link: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});
