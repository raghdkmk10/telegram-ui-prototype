import { View, Text, Switch, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useApp, useTheme, formatCount } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

export default function ChannelInfo() {
  const router = useRouter();
  const t = useTheme();
  const { channels } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const channel = channels.find((c) => c.id === id);
  const [notifications, setNotifications] = useState(true);

  if (!channel) {
    return (
      <View style={styles.missing}>
        <Text>Channel not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Channel Info" />

      <ScrollView>
        <View style={styles.top}>
          <Avatar name={channel.name} color={channel.color} size={100} />
          <Text style={styles.name}>{channel.name}</Text>
          <Text style={styles.count}>{formatCount(channel.subscribers)} subscribers</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.value}>{channel.description !== "" ? channel.description : "No description"}</Text>
          <Text style={styles.label}>Description</Text>
        </View>

        <View style={styles.card}>
          <Text style={[styles.value, { color: t.accent }]}>{channel.link}</Text>
          <Text style={styles.label}>Link</Text>
        </View>

        <View style={[styles.card, styles.between]}>
          <View>
            <Text style={styles.value}>Notifications</Text>
            <Text style={styles.label}>{notifications ? "On" : "Off"}</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: t.accent }} />
        </View>

        <TouchableOpacity style={styles.card} onPress={() => router.back()}>
          <Text style={[styles.value, { color: t.accent }]}>↩  Back to feed</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F3F4" },
  missing: { flex: 1, alignItems: "center", justifyContent: "center" },
  top: { alignItems: "center", backgroundColor: "#fff", paddingVertical: 22 },
  name: { fontSize: 22, fontWeight: "700", marginTop: 10 },
  count: { fontSize: 14, color: "#707579", marginTop: 3 },
  card: { backgroundColor: "#fff", marginTop: 10, paddingVertical: 12, paddingHorizontal: 18 },
  between: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  value: { fontSize: 16, color: "#000" },
  label: { fontSize: 13, color: "#707579", marginTop: 3 },
});