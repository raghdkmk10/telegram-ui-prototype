import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useApp, useTheme, ACCENTS } from "../store";
import Header from "../components/Header";
import MessageBubble from "../components/MessageBubble";

const MIN_SIZE = 12;
const MAX_SIZE = 24;

export default function Appearance() {
  const t = useTheme();
  const { mode, setMode, accent, setAccent, textSize, setTextSize } = useApp();

  return (
    <View style={styles.container}>
      <Header title="Chat Appearance" />

      <ScrollView>
        <Text style={[styles.sectionTitle, { color: t.accent }]}>Preview</Text>
        <View style={[styles.preview, { backgroundColor: t.chatBg }]}>
          <MessageBubble text="Good morning! 👋" time="09:30" mine={false} />
          <MessageBubble text="Hi! Do you like the new theme?" time="09:31" mine read />
          <MessageBubble text="Yes, it looks great!" time="09:32" mine={false} />
        </View>

        <Text style={[styles.sectionTitle, { color: t.accent }]}>Theme</Text>
        <View style={styles.card}>
          <View style={styles.themeRow}>
            {(["light", "dark"] as const).map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.themeBtn, mode === m && { borderColor: t.accent, backgroundColor: t.accent + "22" }]}
                onPress={() => setMode(m)}
              >
                <Text style={styles.themeText}>{m === "light" ? "☀️  Light" : "🌙  Dark"}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: t.accent }]}>Accent color</Text>
        <View style={[styles.card, styles.colorsRow]}>
          {ACCENTS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.colorDot, { backgroundColor: c }, accent === c && styles.colorActive]}
              onPress={() => setAccent(c)}
            >
              {accent === c ? <Text style={styles.colorCheck}>✓</Text> : null}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: t.accent }]}>Text size</Text>
        <View style={[styles.card, styles.sizeRow]}>
          <TouchableOpacity
            style={[styles.sizeBtn, textSize <= MIN_SIZE && styles.sizeDisabled]}
            disabled={textSize <= MIN_SIZE}
            onPress={() => setTextSize(textSize - 2)}
          >
            <Text style={styles.sizeBtnText}>A−</Text>
          </TouchableOpacity>
          <Text style={styles.sizeValue}>{textSize}</Text>
          <TouchableOpacity
            style={[styles.sizeBtn, textSize >= MAX_SIZE && styles.sizeDisabled]}
            disabled={textSize >= MAX_SIZE}
            onPress={() => setTextSize(textSize + 2)}
          >
            <Text style={styles.sizeBtnText}>A+</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F3F4" },
  sectionTitle: { fontWeight: "700", paddingHorizontal: 18, paddingTop: 16, paddingBottom: 6 },
  preview: { padding: 12 },
  card: { backgroundColor: "#fff", padding: 14 },
  themeRow: { flexDirection: "row", gap: 12 },
  themeBtn: { flex: 1, borderWidth: 2, borderColor: "#DADCE0", borderRadius: 12, paddingVertical: 14, alignItems: "center" },
  themeText: { fontSize: 16, fontWeight: "600" },
  colorsRow: { flexDirection: "row", justifyContent: "space-around" },
  colorDot: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  colorActive: { borderWidth: 3, borderColor: "#222" },
  colorCheck: { color: "#fff", fontSize: 18, fontWeight: "700" },
  sizeRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 30 },
  sizeBtn: { backgroundColor: "#F1F3F4", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 22 },
  sizeDisabled: { opacity: 0.35 },
  sizeBtnText: { fontSize: 20, fontWeight: "700" },
  sizeValue: { fontSize: 22, fontWeight: "700", minWidth: 36, textAlign: "center" },
});