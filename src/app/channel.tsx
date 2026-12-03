import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useApp, useTheme, formatCount } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

type Reaction = { emoji: string; count: number; mine: boolean };
type Post = {
  id: string;
  text: string;
  image?: { emoji: string; color: string };
  time: string;
  views: string;
  reactions: Reaction[];
};

const SAMPLE_POSTS: Post[] = [
  {
    id: "p1",
    text: "New React Native release is out! Faster startup and better performance for everyone. 🚀",
    time: "Yesterday 18:20",
    views: "8.4K",
    reactions: [
      { emoji: "👍", count: 214, mine: false },
      { emoji: "🔥", count: 96, mine: false },
      { emoji: "❤️", count: 41, mine: false },
    ],
  },
  {
    id: "p2",
    text: "Photo of the week: a developer setup that looks amazing.",
    image: { emoji: "💻", color: "#3390EC" },
    time: "Yesterday 20:05",
    views: "10.2K",
    reactions: [
      { emoji: "👍", count: 302, mine: false },
      { emoji: "😍", count: 87, mine: false },
      { emoji: "🔥", count: 55, mine: false },
    ],
  },
];

export default function Channel() {
  const router = useRouter();
  const t = useTheme();
  const { channels } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const channel = channels.find((c) => c.id === id);

  const [posts, setPosts] = useState<Post[]>(() => {
    if (id === "ch1") return SAMPLE_POSTS;
    return [
      {
        id: "w1",
        text: "Welcome to the channel! 🎉",
        time: "Today",
        views: "1",
        reactions: [
          { emoji: "👍", count: 0, mine: false },
          { emoji: "❤️", count: 0, mine: false },
          { emoji: "🔥", count: 0, mine: false },
        ],
      },
    ];
  });

  const react = (postId: string, emoji: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id !== postId
          ? p
          : {
              ...p,
              reactions: p.reactions.map((r) =>
                r.emoji !== emoji ? r : { ...r, mine: !r.mine, count: r.mine ? r.count - 1 : r.count + 1 }
              ),
            }
      )
    );
  };

  if (!channel) {
    return (
      <View style={styles.missing}>
        <Text>Channel not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: t.chatBg }]}>
      <Header
        title={channel.name}
        subtitle={formatCount(channel.subscribers) + " subscribers"}
        avatar={<Avatar name={channel.name} color={channel.color} size={40} />}
        onBack={() => router.navigate("/chats")}
        onPressTitle={() => router.push({ pathname: "/channel-info", params: { id: channel.id } })}
      />

      <ScrollView contentContainerStyle={styles.list}>
        {posts.map((p) => (
          <View key={p.id} style={[styles.post, { backgroundColor: t.bubbleIn }]}>
            {p.image ? (
              <View style={[styles.image, { backgroundColor: p.image.color }]}>
                <Text style={styles.imageEmoji}>{p.image.emoji}</Text>
              </View>
            ) : null}

            <Text style={[styles.channelName, { color: t.accent }]}>{channel.name}</Text>
            <Text style={{ fontSize: t.fontSize, color: t.text }}>{p.text}</Text>

            <View style={styles.reactions}>
              {p.reactions.map((r) => (
                <TouchableOpacity
                  key={r.emoji}
                  style={[styles.reaction, { backgroundColor: r.mine ? t.accent : t.dark ? "#0E1621" : "#EEF2F5" }]}
                  onPress={() => react(p.id, r.emoji)}
                >
                  <Text style={[styles.reactionText, { color: r.mine ? "#fff" : t.text }]}>
                    {r.emoji} {r.count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.meta}>
              <Text style={[styles.metaText, { color: t.subtext }]}>👁 {p.views}</Text>
              <Text style={[styles.metaText, { color: t.subtext }]}>{p.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: t.surface }]}>
        <Text style={[styles.footerText, { color: t.accent }]}>Mute</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  list: { padding: 12 },
  post: { borderRadius: 14, padding: 12, marginBottom: 12 },
  image: { height: 200, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  imageEmoji: { fontSize: 80 },
  channelName: { fontWeight: "700", fontSize: 14, marginBottom: 4 },
  reactions: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 },
  reaction: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 14 },
  reactionText: { fontSize: 14 },
  meta: { flexDirection: "row", justifyContent: "flex-end", gap: 12, marginTop: 8 },
  metaText: { fontSize: 12 },
  footer: { alignItems: "center", paddingVertical: 14 },
  footerText: { fontSize: 16, fontWeight: "600" },
});