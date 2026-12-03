import { View, Text, ScrollView, TouchableOpacity, StyleSheet, useWindowDimensions } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { mediaItems, fileItems, linkItems } from "../data";
import { useTheme } from "../store";
import Header from "../components/Header";

type Tab = "Media" | "Files" | "Links";
const TABS: Tab[] = ["Media", "Files", "Links"];

export default function SharedMedia() {
  const router = useRouter();
  const t = useTheme();
  const { width } = useWindowDimensions();
  const { title } = useLocalSearchParams<{ title?: string }>();
  const [tab, setTab] = useState<Tab>("Media");
  const tile = (width - 4) / 3;

  return (
    <View style={styles.container}>
      <Header title="Shared Media" subtitle={title} />

      <View style={styles.tabs}>
        {TABS.map((name) => (
          <TouchableOpacity
            key={name}
            style={[styles.tab, tab === name && { borderBottomColor: t.accent }]}
            onPress={() => setTab(name)}
          >
            <Text style={[styles.tabText, tab === name && { color: t.accent, fontWeight: "700" }]}>{name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView>
        {tab === "Media" && (
          <View style={styles.grid}>
            {mediaItems.map((m, index) => (
              <TouchableOpacity
                key={m.id}
                style={[styles.tile, { width: tile, height: tile, backgroundColor: m.color }]}
                onPress={() => router.push({ pathname: "/media-viewer", params: { index: String(index) } })}
              >
                <Text style={styles.tileEmoji}>{m.emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {tab === "Files" &&
          fileItems.map((f) => (
            <View key={f.id} style={styles.fileRow}>
              <View style={[styles.fileIcon, { backgroundColor: t.accent }]}>
                <Text style={styles.fileIconText}>📄</Text>
              </View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName}>{f.name}</Text>
                <Text style={styles.fileMeta}>
                  {f.size} · {f.date}
                </Text>
              </View>
            </View>
          ))}

        {tab === "Links" &&
          linkItems.map((l) => (
            <View key={l.id} style={styles.linkCard}>
              <Text style={[styles.linkDomain, { color: t.accent }]}>{l.domain}</Text>
              <Text style={styles.linkTitle}>{l.title}</Text>
              <Text style={styles.linkDesc}>{l.description}</Text>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tabs: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#E5E7EA" },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: "transparent" },
  tabText: { fontSize: 16, color: "#707579" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 2, paddingTop: 2 },
  tile: { alignItems: "center", justifyContent: "center" },
  tileEmoji: { fontSize: 42 },
  fileRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14 },
  fileIcon: { width: 46, height: 46, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  fileIconText: { fontSize: 22 },
  fileInfo: { marginLeft: 12 },
  fileName: { fontSize: 16, fontWeight: "600" },
  fileMeta: { fontSize: 13, color: "#707579", marginTop: 2 },
  linkCard: { paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "#F1F3F4" },
  linkDomain: { fontSize: 13, fontWeight: "600" },
  linkTitle: { fontSize: 16, fontWeight: "600", marginTop: 2 },
  linkDesc: { fontSize: 14, color: "#707579", marginTop: 2 },
});