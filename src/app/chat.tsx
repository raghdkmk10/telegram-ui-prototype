import { View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Text, StyleSheet } from "react-native";
import { useState, useRef } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";
import MessageBubble from "../components/MessageBubble";

type Message = { id: string; text: string; time: string; mine: boolean; read?: boolean };

function nowTime() {
  const d = new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

export default function Chat() {
  const router = useRouter();
  const t = useTheme();
  const { id, name, color } = useLocalSearchParams<{ id?: string; name?: string; color?: string }>();
  const contactName = name || "Chat";
  const avatarColor = color || "#3390EC";

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hi! How are you?", time: "09:30", mine: false },
    { id: "2", text: "I'm good, thanks! Working on my project.", time: "09:32", mine: true, read: true },
    { id: "3", text: "Nice! Telegram clone?", time: "09:33", mine: false },
    { id: "4", text: "Yes, with React Native 😊", time: "09:35", mine: true, read: true },
    { id: "5", text: "See you tomorrow!", time: "10:15", mine: false },
  ]);
  const [text, setText] = useState("");
  const listRef = useRef<FlatList<Message>>(null);

  const send = () => {
    const clean = text.trim();
    if (clean === "") return;
    setMessages((prev) => [...prev, { id: String(Date.now()), text: clean, time: nowTime(), mine: true, read: false }]);
    setText("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: t.chatBg }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Header
        title={contactName}
        subtitle="online"
        avatar={<Avatar name={contactName} color={avatarColor} size={40} />}
        onPressTitle={() =>
          router.push({ pathname: "/profile", params: { id: id || "", name: contactName, color: avatarColor } })
        }
      />

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MessageBubble text={item.text} time={item.time} mine={item.mine} read={item.read} />
        )}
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
  list: { padding: 12 },
  composer: { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: 10, paddingVertical: 8 },
  input: { flex: 1, fontSize: 16, maxHeight: 100, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", marginLeft: 8 },
  sendText: { color: "#fff", fontSize: 18 },
});