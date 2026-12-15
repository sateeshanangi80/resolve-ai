import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Wordmark } from "@/components/WelcomeArt";
import { Colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";

const statusStyles = {
  Open: { color: "#99530A", backgroundColor: "#FFF2D9" },
  "In Progress": { color: "#5033BA", backgroundColor: "#EEEBFF" },
  Resolved: { color: Colors.success, backgroundColor: "#DEF8F0" },
};

const sampleTickets = [
  { id: "1048", title: "Invoice for December", category: "Billing", status: "Open",
    description: "I need a copy of this month’s invoice for our finance team." },
  { id: "1047", title: "Update account email", category: "Account", status: "In Progress",
    description: "I changed departments and need to move my account to my new work address." },
  { id: "1046", title: "File sync interrupted", category: "Technical", status: "Open",
    description: "Files stop syncing when I switch between mobile data and Wi-Fi." },
  { id: "1045", title: "Switch to annual billing", category: "Subscription", status: "Resolved",
    description: "Please switch our subscription to the annual plan at the next renewal." },
] as const;

const filters = ["All", "Open", "In Progress", "Resolved"] as const;
type Filter = typeof filters[number];

export default function Dashboard() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  if (isLoading) return <ActivityIndicator style={styles.screen} color={Colors.primary} />;
  if (!user) return <Redirect href="/(auth)/login" />;

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
    } catch {
      Alert.alert("Server logout could not be confirmed");
    } finally {
      router.replace("/(auth)/login");
    }
  };

  const visibleTickets = sampleTickets.filter(ticket => filter === "All" || ticket.status === filter);
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <Wordmark />
          <Pressable disabled={signingOut} accessibilityRole="button" onPress={handleLogout} style={styles.signOut}>
            <Text style={styles.link}>{signingOut ? "Signing out…" : "Sign out"}</Text>
          </Pressable>
        </View>
        <Text accessibilityRole="header" style={styles.heading}>Hello, {user.name.split(" ")[0]}</Text>
        <Text style={styles.meta}>{user.role === "SupportAgent" ? "Support agent" : user.role} · {user.email}</Text>

        <View style={styles.summary}>
          <View style={styles.row}>
            <Text style={styles.summaryTitle}>Ticket overview</Text>
            <Text style={styles.preview}>Sample data</Text>
          </View>
          <View style={styles.filters}>
            {filters.map(label => {
              const active = label === filter;
              const count = sampleTickets.filter(ticket => label === "All" || ticket.status === label).length;
              return (
                <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: active }}
                  style={[styles.filter, active && styles.active]}
                  onPress={() => { setFilter(label); setExpanded(null); }}>
                  <Text style={[styles.count, active && styles.selectedText]}>{count}</Text>
                  <Text style={[styles.label, active && styles.selectedText]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Text style={styles.sectionTitle}>{filter === "All" ? "Recent tickets" : filter + " tickets"}</Text>
        <View style={styles.list}>
          {visibleTickets.map((ticket, index) => {
            const open = expanded === ticket.id;
            return (
              <Pressable key={ticket.id} accessibilityRole="button" accessibilityState={{ expanded: open }}
                onPress={() => setExpanded(open ? null : ticket.id)}
                style={({ pressed }) => [styles.ticket, index > 0 && styles.divider, pressed && styles.pressed]}>
                <View style={styles.row}>
                  <View style={styles.ticketInfo}>
                    <Text style={styles.ticketTitle}>{ticket.title}</Text>
                    <Text style={styles.meta}>#{ticket.id} · {ticket.category}</Text>
                  </View>
                  <Text style={[styles.status, statusStyles[ticket.status]]}>{ticket.status}</Text>
                  <Text style={styles.expand}>{open ? "−" : "+"}</Text>
                </View>
                {open && <Text style={styles.details}>{ticket.description}</Text>}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 20, paddingBottom: 48, maxWidth: 920, width: "100%", alignSelf: "center" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  signOut: { paddingVertical: 14, paddingLeft: 8 },
  link: { color: Colors.primary, fontWeight: "600" },
  heading: { fontSize: 32, letterSpacing: -1.3, fontWeight: "700", color: Colors.text, marginTop: 32 },
  meta: { color: Colors.secondaryText, marginTop: 5, fontSize: 13, lineHeight: 19 },
  summary: { padding: 16, marginTop: 26, backgroundColor: "#332379", borderRadius: 24 },
  summaryTitle: { fontWeight: "600", fontSize: 17, color: Colors.white, flexShrink: 1 },
  preview: { fontSize: 12, color: "#DAD2FF" },
  filters: { flexDirection: "row", gap: 5, marginTop: 18, flexWrap: "wrap" },
  filter: { flexGrow: 1, backgroundColor: "#493990", borderRadius: 13, paddingVertical: 13, paddingHorizontal: 7, alignItems: "center" },
  active: { backgroundColor: Colors.white },
  label: { fontWeight: "500", fontSize: 12, color: Colors.white },
  count: { fontSize: 25, fontWeight: "700", marginBottom: 6, color: Colors.white },
  selectedText: { color: "#4328B3" },
  sectionTitle: { fontSize: 20, fontWeight: "700", letterSpacing: -0.6, color: Colors.text, marginTop: 32, marginBottom: 14 },
  list: { borderRadius: 20, overflow: "hidden", borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.white },
  ticket: { paddingVertical: 19, paddingHorizontal: 16 },
  divider: { borderTopWidth: 1, borderTopColor: Colors.border },
  pressed: { backgroundColor: Colors.background },
  ticketInfo: { flex: 1 },
  ticketTitle: { fontWeight: "600", color: Colors.text, fontSize: 15 },
  status: { fontSize: 11, paddingHorizontal: 9, paddingVertical: 6, fontWeight: "600", borderRadius: 12 },
  expand: { color: Colors.secondaryText, fontSize: 18 },
  details: { fontSize: 14, lineHeight: 22, color: Colors.secondaryText, marginTop: 14 },
});
