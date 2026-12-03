import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { searchMessages } from "../data";
import { useChatRows, useTheme } from "../store";
import { openChatRow } from "../nav";
import Avatar from "../components/Avatar";

export default function Search() {
  const router = useRouter();
  const t = useTheme();
  const rows = useChatRows();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const chatResults = q ? rows.filter((c) => c.name.toLowerCase().includes(q)) : [];
  const msgResults = q ? searchMessages.filter((m) => m.text.toLowerCase().includes(q)) : [];

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: t.header }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Search"
          placeholderTextColor="#D5E3F0"
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        {q === "" && <Text style={styles.hint}>Type to search chats and messages</Text>}
        {q !== "" && chatResults.length === 0 && msgResults.length === 0 && (
          <Text style={styles.hint}>No results found</Text>
        )}

        {chatResults.length > 0 && <Text style={[styles.section, { color: t.accent }]}>Chats</Text>}
        {chatResults.map((c) => (
          <TouchableOpacity key={c.id} style={styles.row} onPress={() => openChatRow(router, c)}>
            <Avatar name={c.name} color={c.color} />
            <View style={styles.middle}>
              <Text style={styles.name}>{c.name}</Text>
              <Text style={styles.preview} numberOfLines={1}>
                {c.preview}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {msgResults.length > 0 && <Text style={[styles.section, { color: t.accent }]}>Messages</Text>}
        {msgResults.map((m) => {
          const chat = rows.find((c) => c.id === m.chatId);
          if (!chat) return null;
          return (
            <TouchableOpacity key={m.id} style={styles.row} onPress={() => openChatRow(router, chat)}>
              <Avatar name={chat.name} color={chat.color} />
              <View style={styles.middle}>
                <Text style={styles.name}>{chat.name}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {m.sender}: {m.text}
                </Text>
              </View>
              <Text style={styles.time}>{m.time}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { flexDirection: "row", alignItems: "center", paddingTop: 50, paddingBottom: 12, paddingHorizontal: 12 },
  back: { color: "#fff", fontSize: 34, marginRight: 12, marginTop: -4 },
  input: { flex: 1, color: "#fff", fontSize: 18, paddingVertical: 6 },
  hint: { textAlign: "center", color: "#707579", marginTop: 40, fontSize: 15 },
  section: { backgroundColor: "#F1F3F4", fontWeight: "600", paddingVertical: 8, paddingHorizontal: 16 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14 },
  middle: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 16, fontWeight: "600" },
  preview: { fontSize: 14, color: "#707579", marginTop: 2 },
  time: { fontSize: 12, color: "#707579" },
});