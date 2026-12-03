import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { contacts } from "../data";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function NewGroup() {
  const router = useRouter();
  const t = useTheme();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const list = contacts.filter((c) => c.name.toLowerCase().includes(q));
  const canContinue = selected.length >= 1;

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <View style={styles.container}>
      <Header
        title="New Group"
        subtitle={selected.length + " selected"}
        right={
          <TouchableOpacity
            disabled={!canContinue}
            onPress={() => router.push({ pathname: "/group-details", params: { members: selected.join(",") } })}
          >
            <Text style={[styles.next, !canContinue && styles.nextDisabled]}>Next</Text>
          </TouchableOpacity>
        }
      />

      <TextInput
        style={styles.search}
        placeholder="Who would you like to add?"
        placeholderTextColor="#707579"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={list}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => {
          const on = selected.includes(item.id);
          return (
            <TouchableOpacity style={styles.row} onPress={() => toggle(item.id)}>
              <Avatar name={item.name} color={item.color} size={46} />
              <View style={styles.middle}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.status}>{item.status}</Text>
              </View>
              <View style={[styles.check, on && { backgroundColor: t.accent, borderColor: t.accent }]}>
                {on ? <Text style={styles.checkMark}>✓</Text> : null}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  next: { color: "#fff", fontSize: 17, fontWeight: "700" },
  nextDisabled: { opacity: 0.4 },
  search: { fontSize: 16, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#E5E7EA" },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 8, paddingHorizontal: 14 },
  middle: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "600" },
  status: { fontSize: 13, color: "#707579", marginTop: 2 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#C4C9CC",
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: { color: "#fff", fontSize: 14, fontWeight: "700" },
});