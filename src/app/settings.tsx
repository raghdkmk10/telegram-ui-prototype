import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../store";
import Avatar from "../components/Avatar";
import Header from "../components/Header";

type SettingRow = { icon: string; label: string; route?: "/appearance" };
type Section = { title: string; rows: SettingRow[] };

const SECTIONS: Section[] = [
  {
    title: "Account",
    rows: [
      { icon: "📱", label: "Phone Number" },
      { icon: "👤", label: "Username" },
      { icon: "ℹ️", label: "Bio" },
    ],
  },
  {
    title: "Settings",
    rows: [
      { icon: "🎨", label: "Chat Appearance", route: "/appearance" },
      { icon: "🔔", label: "Notifications and Sounds" },
      { icon: "🔒", label: "Privacy and Security" },
      { icon: "💾", label: "Data and Storage" },
    ],
  },
  {
    title: "Help",
    rows: [
      { icon: "❓", label: "Ask a Question" },
      { icon: "📖", label: "Telegram FAQ" },
    ],
  },
];

export default function Settings() {
  const router = useRouter();
  const t = useTheme();

  return (
    <View style={styles.container}>
      <Header title="Settings" />

      <ScrollView>
        <View style={styles.profile}>
          <Avatar name="Demo User" color="#3390EC" size={72} />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Demo User</Text>
            <Text style={styles.sub}>+970 599 123 456</Text>
            <Text style={[styles.sub, { color: t.accent }]}>@demo_user</Text>
          </View>
        </View>

        {SECTIONS.map((section) => (
          <View key={section.title}>
            <Text style={[styles.sectionTitle, { color: t.accent }]}>{section.title}</Text>
            <View style={styles.card}>
              {section.rows.map((row) => (
                <TouchableOpacity
                  key={row.label}
                  style={styles.row}
                  onPress={() => {
                    if (row.route) router.push(row.route);
                  }}
                >
                  <Text style={styles.rowIcon}>{row.icon}</Text>
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  {row.route ? <Text style={styles.chevron}>›</Text> : null}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F3F4" },
  profile: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 18 },
  profileInfo: { marginLeft: 16 },
  name: { fontSize: 20, fontWeight: "700" },
  sub: { fontSize: 14, color: "#707579", marginTop: 2 },
  sectionTitle: { fontWeight: "700", paddingHorizontal: 18, paddingTop: 16, paddingBottom: 6 },
  card: { backgroundColor: "#fff" },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 18 },
  rowIcon: { fontSize: 20, width: 36 },
  rowLabel: { flex: 1, fontSize: 16 },
  chevron: { fontSize: 22, color: "#B0B8BF" },
});