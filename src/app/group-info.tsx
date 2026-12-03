import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { contacts } from "../data";
import { useApp, useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function GroupInfo() {
  const router = useRouter();
  const t = useTheme();
  const { groups } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <View style={styles.missing}>
        <Text>Group not found</Text>
      </View>
    );
  }

  const members = group.memberIds
    .map((mid) => contacts.find((c) => c.id === mid))
    .filter((c): c is (typeof contacts)[number] => c !== undefined);

  return (
    <View style={styles.container}>
      <Header title="Group Info" />

      <ScrollView>
        <View style={styles.top}>
          <Avatar name={group.name} color={group.color} size={100} />
          <Text style={styles.name}>{group.name}</Text>
          <Text style={styles.count}>{group.memberIds.length + 1} members</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.value}>{group.description !== "" ? group.description : "No description"}</Text>
          <Text style={styles.label}>Description</Text>
        </View>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push({ pathname: "/shared-media", params: { title: group.name } })}
        >
          <Text style={[styles.value, { color: t.accent }]}>🖼️  Shared Media</Text>
        </TouchableOpacity>

        <Text style={[styles.section, { color: t.accent }]}>{group.memberIds.length + 1} members</Text>

        <View style={styles.memberRow}>
          <Avatar name="You" color="#3390EC" size={44} />
          <Text style={styles.memberName}>You</Text>
          {group.adminId === "me" ? <Text style={styles.admin}>admin</Text> : null}
        </View>

        {members.map((m) => (
          <View key={m.id} style={styles.memberRow}>
            <Avatar name={m.name} color={m.color} size={44} />
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{m.name}</Text>
              <Text style={styles.memberStatus}>{m.status}</Text>
            </View>
            {group.adminId === m.id ? <Text style={styles.admin}>admin</Text> : null}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F3F4" },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  top: { alignItems: "center", backgroundColor: "#fff", paddingVertical: 22 },
  name: { fontSize: 22, fontWeight: "700", marginTop: 10 },
  count: { fontSize: 14, color: "#707579", marginTop: 3 },
  card: { backgroundColor: "#fff", marginTop: 10, paddingVertical: 12, paddingHorizontal: 18 },
  value: { fontSize: 16, color: "#000" },
  label: { fontSize: 13, color: "#707579", marginTop: 3 },
  section: { fontWeight: "700", paddingVertical: 10, paddingHorizontal: 18 },
  memberRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", paddingVertical: 8, paddingHorizontal: 16 },
  memberInfo: { flex: 1 },
  memberName: { fontSize: 16, fontWeight: "600", marginLeft: 12, flex: 1 },
  memberStatus: { fontSize: 13, color: "#707579", marginLeft: 12 },
  admin: { color: "#707579", fontSize: 13 },
});