import { View, Text, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { contacts } from "../data";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function Profile() {
  const router = useRouter();
  const t = useTheme();
  const { id, name, color } = useLocalSearchParams<{ id?: string; name?: string; color?: string }>();
  const [notifications, setNotifications] = useState(true);

  const contact = contacts.find((c) => c.id === id) ?? contacts.find((c) => c.name === name);
  const displayName = contact?.name ?? name ?? "Contact";
  const displayColor = contact?.color ?? color ?? "#3390EC";
  const status = contact?.status ?? "online";
  const username = contact?.username ?? "@" + displayName.toLowerCase().replace(/[^a-z0-9]+/g, "_");

  return (
    <View style={styles.container}>
      <Header title="Profile" />

      <View style={styles.top}>
        <Avatar name={displayName} color={displayColor} size={110} />
        <Text style={styles.name}>{displayName}</Text>
        <Text style={[styles.status, status === "online" && { color: t.accent }]}>{status}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.infoRow}>
          <View>
            <Text style={styles.value}>{username}</Text>
            <Text style={styles.label}>Username</Text>
          </View>
        </View>

        <View style={[styles.infoRow, styles.between]}>
          <View>
            <Text style={styles.value}>Notifications</Text>
            <Text style={styles.label}>{notifications ? "On" : "Off"}</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: t.accent }} />
        </View>
      </View>

      <TouchableOpacity style={styles.action} onPress={() => router.back()}>
        <Text style={[styles.actionText, { color: t.accent }]}>💬  Send Message</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.action}
        onPress={() => router.push({ pathname: "/shared-media", params: { title: displayName } })}
      >
        <Text style={[styles.actionText, { color: t.accent }]}>🖼️  Shared Media</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F3F4" },
  top: { alignItems: "center", backgroundColor: "#fff", paddingVertical: 24 },
  name: { fontSize: 22, fontWeight: "700", marginTop: 12 },
  status: { fontSize: 15, color: "#707579", marginTop: 4 },
  card: { backgroundColor: "#fff", marginTop: 10 },
  infoRow: { paddingVertical: 12, paddingHorizontal: 18 },
  between: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  value: { fontSize: 16, color: "#000" },
  label: { fontSize: 13, color: "#707579", marginTop: 2 },
  action: { backgroundColor: "#fff", marginTop: 10, paddingVertical: 14, paddingHorizontal: 18 },
  actionText: { fontSize: 17, fontWeight: "500" },
});