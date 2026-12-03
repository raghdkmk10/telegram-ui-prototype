import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { useState, useRef } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { contacts } from "../data";
import { useApp, useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";
import MessageBubble from "../components/MessageBubble";

type Item =
  | { id: string; type: "note"; label: string }
  | { id: string; type: "msg"; text: string; time: string; sender: string };

function nowTime() {
  const d = new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

export default function Group() {
  const router = useRouter();
  const t = useTheme();
  const { groups } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const group = groups.find((g) => g.id === id);

  const [items, setItems] = useState<Item[]>(() => {
    if (id === "g1") {
      return [
        { id: "n1", type: "note", label: "Today" },
        { id: "a", type: "msg", text: "Who finished the lab?", time: "09:40", sender: "c6" },
        { id: "b", type: "msg", text: "I finished the lab report", time: "09:50", sender: "c7" },
        { id: "c", type: "msg", text: "Can someone share the notes?", time: "09:52", sender: "c2" },
        { id: "d", type: "msg", text: "I'll send them tonight", time: "09:55", sender: "me" },
        { id: "e", type: "msg", text: "Thanks everyone!", time: "09:58", sender: "c1" },
      ];
    }
    return [
      { id: "n1", type: "note", label: "Today" },
      { id: "n2", type: "note", label: "You created the group" },
    ];
  });
  const [text, setText] = useState("");
  const listRef = useRef<FlatList<Item>>(null);

  const send = () => {
    const clean = text.trim();
    if (clean === "") return;
    setItems((prev) => [...prev, { id: String(Date.now()), type: "msg", text: clean, time: nowTime(), sender: "me" }]);
    setText("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  if (!group) {
    return (
      <View style={styles.missing}>
        <Text>Group not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: t.chatBg }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Header
        title={group.name}
        subtitle={group.memberIds.length + 1 + " members"}
        avatar={<Avatar name={group.name} color={group.color} size={40} />}
        onBack={() => router.navigate("/chats")}
        onPressTitle={() => router.push({ pathname: "/group-info", params: { id: group.id } })}
      />

      <FlatList
        ref={listRef}
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          if (item.type === "note") {
            return (
              <View style={styles.noteWrap}>
                <Text style={styles.note}>{item.label}</Text>
              </View>
            );
          }
          const mine = item.sender === "me";
          const person = contacts.find((c) => c.id === item.sender);
          return (
            <MessageBubble
              text={item.text}
              time={item.time}
              mine={mine}
              read={mine}
              sender={mine ? undefined : person?.name}
              senderColor={person?.color}
            />
          );
        }}
      />

      <View style={[styles.composer, { backgroundColor: t.surface }]}>
        <TextInput
          style={[styles.input, { backgroundColor: t.dark ? "#0E1621" : "#F1F3F4", color: t.text }]}
          placeholder="Message"
          placeholderTextColor={t.subtext}
          value={text}
          onChangeText={setText}
          multiline
        />
        <TouchableOpacity style={[styles.sendBtn, { backgroundColor: t.accent }]} onPress={send}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  list: { padding: 12 },
  noteWrap: { alignItems: "center", marginVertical: 8 },
  note: {
    backgroundColor: "rgba(0,0,0,0.3)",
    color: "#fff",
    fontSize: 13,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: "hidden",
  },
  composer: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 10, paddingVertical: 8 },
  input: { flex: 1, fontSize: 16, maxHeight: 100, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", marginLeft: 8 },
  sendText: { color: "#fff", fontSize: 18 },
});