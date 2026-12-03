import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { contacts } from "../data";
import { useApp, useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function GroupDetails() {
  const router = useRouter();
  const t = useTheme();
  const { addGroup } = useApp();
  const { members } = useLocalSearchParams<{ members?: string }>();
  const [name, setName] = useState("");

  const ids = members ? members.split(",").filter((x) => x !== "") : [];
  const selected = ids
    .map((id) => contacts.find((c) => c.id === id))
    .filter((c): c is (typeof contacts)[number] => c !== undefined);
  const canCreate = name.trim() !== "";

  const create = () => {
    if (!canCreate) return;
    const group = addGroup(name.trim(), ids);
    router.replace({ pathname: "/group", params: { id: group.id } });
  };

  return (
    <View style={styles.container}>
      <Header title="New Group" subtitle="Group details" />

      <ScrollView>
        <View style={styles.top}>
          <View style={styles.photo}>
            <Text style={styles.photoIcon}>📷</Text>
          </View>
          <TextInput
            style={[styles.nameInput, { borderBottomColor: t.accent }]}
            placeholder="Group name"
            placeholderTextColor="#707579"
            value={name}
            onChangeText={setName}
          />
        </View>

        <Text style={[styles.section, { color: t.accent }]}>{selected.length + 1} members</Text>

        <View style={styles.memberRow}>
          <Avatar name="You" color="#3390EC" size={44} />
          <Text style={styles.memberName}>You</Text>
        </View>
        {selected.map((m) => (
          <View key={m.id} style={styles.memberRow}>
            <Avatar name={m.name} color={m.color} size={44} />
            <Text style={styles.memberName}>{m.name}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[styles.create, { backgroundColor: t.accent }, !canCreate && styles.createDisabled]}
        disabled={!canCreate}
        onPress={create}
      >
        <Text style={styles.createText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  top: { flexDirection: "row", alignItems: "center", padding: 18 },
  photo: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#C4C9CC", alignItems: "center", justifyContent: "center" },
  photoIcon: { fontSize: 26 },
  nameInput: { flex: 1, fontSize: 18, marginLeft: 16, paddingVertical: 8, borderBottomWidth: 2 },
  section: { backgroundColor: "#F1F3F4", fontWeight: "700", paddingVertical: 8, paddingHorizontal: 16 },
  memberRow: { flexDirection: "row", alignItems: "center", paddingVertical: 8, paddingHorizontal: 16 },
  memberName: { fontSize: 16, fontWeight: "600", marginLeft: 12 },
  create: { margin: 16, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  createDisabled: { opacity: 0.4 },
  createText: { color: "#fff", fontSize: 17, fontWeight: "700" },
});