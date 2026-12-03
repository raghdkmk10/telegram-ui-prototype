import { View, Text, SectionList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { contacts } from "../data";
import type { Contact } from "../data";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

function groupByLetter(list: Contact[]) {
  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name));
  const sections: { title: string; data: Contact[] }[] = [];
  sorted.forEach((c) => {
    const letter = c.name[0].toUpperCase();
    const last = sections[sections.length - 1];
    if (last && last.title === letter) {
      last.data.push(c);
    } else {
      sections.push({ title: letter, data: [c] });
    }
  });
  return sections;
}

export default function Contacts() {
  const router = useRouter();
  const t = useTheme();
  const sections = groupByLetter(contacts);

  return (
    <View style={styles.container}>
      <Header title="Contacts" />

      <SectionList
        sections={sections}
        keyExtractor={(c) => c.id}
        renderSectionHeader={({ section }) => (
          <Text style={[styles.section, { color: t.accent }]}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              router.push({ pathname: "/chat", params: { id: item.id, name: item.name, color: item.color } })
            }
          >
            <Avatar name={item.name} color={item.color} />
            <View style={styles.middle}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={[styles.status, item.status === "online" && { color: t.accent }]}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  section: { backgroundColor: "#F1F3F4", fontWeight: "700", paddingVertical: 6, paddingHorizontal: 16 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14 },
  middle: { marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "600", color: "#000" },
  status: { fontSize: 14, color: "#707579", marginTop: 2 },
});