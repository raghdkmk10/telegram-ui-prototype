import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { contacts } from "../data";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function NewMessage() {
  const router = useRouter();
  const t = useTheme();

  return (
    <View style={styles.container}>
      <Header title="New Message" />

      <ScrollView>
        <TouchableOpacity style={styles.action} onPress={() => router.push("/new-group")}>
          <Text style={styles.actionIcon}>👥</Text>
          <Text style={[styles.actionText, { color: t.accent }]}>New Group</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.action} onPress={() => router.push("/new-channel")}>
          <Text style={styles.actionIcon}>📢</Text>
          <Text style={[styles.actionText, { color: t.accent }]}>New Channel</Text>
        </TouchableOpacity>

        <Text style={[styles.section, { color: t.accent }]}>Contacts</Text>

        {contacts.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={styles.row}
            onPress={() => router.push({ pathname: "/chat", params: { id: c.id, name: c.name, color: c.color } })}
          >
            <Avatar name={c.name} color={c.color} />
            <View style={styles.middle}>
              <Text style={styles.name}>{c.name}</Text>
              <Text style={[styles.status, c.status === "online" && { color: t.accent }]}>{c.status}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  action: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 18 },
  actionIcon: { fontSize: 24, width: 40 },
  actionText: { fontSize: 17, fontWeight: "500" },
  section: { backgroundColor: "#F1F3F4", fontWeight: "700", paddingVertical: 8, paddingHorizontal: 16, marginTop: 6 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14 },
  middle: { marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "600", color: "#000" },
  status: { fontSize: 14, color: "#707579", marginTop: 2 },
});