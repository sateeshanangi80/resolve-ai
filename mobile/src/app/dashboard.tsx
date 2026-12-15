import { View, Text, StyleSheet, Alert } from "react-native";
import { Redirect, useRouter } from "expo-router";

import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      Alert.alert("Server logout could not be confirmed");
    } finally {
      router.replace("/(auth)/login");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {user.name}</Text>

      <Text style={styles.text}>{user.email}</Text>

      <Text style={styles.text}>Role: {user.role}</Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  text: {
    fontSize: 16,
    color: "#64748B",
  },
});
