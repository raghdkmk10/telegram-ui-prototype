import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { mediaItems } from "../data";

export default function MediaViewer() {
  const router = useRouter();
  const { index } = useLocalSearchParams<{ index?: string }>();
  const start = Number(index);
  const [current, setCurrent] = useState(Number.isFinite(start) && start >= 0 && start < mediaItems.length ? start : 0);
  const item = mediaItems[current];

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.close}>✕</Text>
        </TouchableOpacity>
        <View style={styles.topInfo}>
          <Text style={styles.sender}>{item.sender}</Text>
          <Text style={styles.date}>
            {item.date} · {current + 1} of {mediaItems.length}
          </Text>
        </View>
      </View>

      <View style={styles.imageArea}>
        <View style={[styles.image, { backgroundColor: item.color }]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        {item.caption ? <Text style={styles.caption}>{item.caption}</Text> : <Text style={styles.caption}> </Text>}
        <View style={styles.nav}>
          <TouchableOpacity
            style={[styles.navBtn, current === 0 && styles.navDisabled]}
            disabled={current === 0}
            onPress={() => setCurrent(current - 1)}
          >
            <Text style={styles.navText}>‹ Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.navBtn, current === mediaItems.length - 1 && styles.navDisabled]}
            disabled={current === mediaItems.length - 1}
            onPress={() => setCurrent(current + 1)}
          >
            <Text style={styles.navText}>Next ›</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  top: { flexDirection: "row", alignItems: "center", paddingTop: 50, paddingHorizontal: 16, paddingBottom: 10 },
  close: { color: "#fff", fontSize: 26, marginRight: 18 },
  topInfo: { flex: 1 },
  sender: { color: "#fff", fontSize: 17, fontWeight: "600" },
  date: { color: "#B0B8BF", fontSize: 13, marginTop: 2 },
  imageArea: { flex: 1, alignItems: "center", justifyContent: "center", padding: 12 },
  image: { width: "100%", aspectRatio: 1, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  emoji: { fontSize: 130 },
  bottom: { paddingHorizontal: 16, paddingBottom: 36 },
  caption: { color: "#fff", fontSize: 16, textAlign: "center", marginBottom: 14 },
  nav: { flexDirection: "row", justifyContent: "space-between" },
  navBtn: { backgroundColor: "#2B2F33", paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22 },
  navDisabled: { opacity: 0.35 },
  navText: { color: "#fff", fontSize: 16 },
});