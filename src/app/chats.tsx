import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useChatRows, useTheme } from "../store";
import { openChatRow } from "../nav";
import type { ChatRow } from "../data";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

function Row({ item, onPress }: { item: ChatRow; onPress: () => void }) {
  const t = useTheme();
  const icon = item.kind === "group" ? "👥 " : item.kind === "channel" ? "📢 " : "";

  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Avatar name={item.name} color={item.color} size={54} />

      <View style={styles.middle}>
        <Text style={styles.name} numberOfLines={1}>
          {icon}
          {item.name}
          {item.muted ? "  🔇" : ""}
        </Text>
        <Text style={[styles.preview, { color: t.subtext }]} numberOfLines={1}>
          {item.preview}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.time, { color: t.subtext }]}>{item.time}</Text>
        {item.unread ? (
          <View style={[styles.badge, { backgroundColor: item.muted ? "#C4C9CC" : t.accent }]}>
            <Text style={styles.badgeText}>{item.unread}</Text>
          </View>
        ) : item.pinned ? (
          <Text>📌</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

export default function Chats() {
  const router = useRouter();
  const rows = useChatRows();
  const sorted = [...rows].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

  return (
    <View style={styles.container}>
      <Header
        title="Telegram"
        hideBack
        right={
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => router.push("/contacts")}>
              <Text style={styles.icon}>👤</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/search")}>
              <Text style={styles.icon}>🔍</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/settings")}>
              <Text style={styles.icon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <FlatList
        data={sorted}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => <Row item={item} onPress={() => openChatRow(router, item)} />}
      />

      <TouchableOpacity style={[styles.fab, { backgroundColor: "#3390EC" }]} onPress={() => router.push("/new-message")}>
        <Text style={styles.fabText}>✎</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerRight: { flexDirection: "row", gap: 16 },
  icon: { color: "#fff", fontSize: 22 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14 },
  middle: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 16, fontWeight: "600", color: "#000" },
  preview: { fontSize: 14, marginTop: 3 },
  right: { alignItems: "flex-end", minWidth: 50 },
  time: { fontSize: 12, marginBottom: 6 },
  badge: {
    borderRadius: 11,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  fabText: { color: "#fff", fontSize: 26 },
});