import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../store";

type Props = {
  text: string;
  time: string;
  mine: boolean;
  read?: boolean;
  sender?: string;
  senderColor?: string;
};

// Reusable message bubble (Telegram style).
// Used by the private chat, the group chat and the appearance preview.
export default function MessageBubble({ text, time, mine, read, sender, senderColor }: Props) {
  const t = useTheme();
  const tickColor = t.dark ? "#8EC8FF" : "#4FAE4E";

  // Short messages: the time sits next to the text on the same line.
  // Long messages: the time sits under the text, aligned to the right.
  // Both use normal layout (no absolute position), so the time can never cover the text.
  const isShort = text.length <= 24 && !text.includes("\n");

  const meta = (
    <View style={[styles.meta, isShort ? styles.metaInline : styles.metaBelow]}>
      <Text style={[styles.time, { color: t.subtext }]}>{time}</Text>
      {mine ? <Text style={[styles.ticks, { color: tickColor }]}>{read ? "✓✓" : "✓"}</Text> : null}
    </View>
  );

  const message = <Text style={[styles.message, { fontSize: t.fontSize, color: t.text }]}>{text}</Text>;

  return (
    <View
      style={[
        styles.bubble,
        mine
          ? { alignSelf: "flex-end", backgroundColor: t.bubbleOut, borderBottomRightRadius: 4 }
          : { alignSelf: "flex-start", backgroundColor: t.bubbleIn, borderBottomLeftRadius: 4 },
      ]}
    >
      {sender ? <Text style={[styles.sender, { color: senderColor ?? t.accent }]}>{sender}</Text> : null}

      {isShort ? (
        <View style={styles.row}>
          {message}
          {meta}
        </View>
      ) : (
        <View>
          {message}
          {meta}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "80%",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  sender: { fontSize: 13, fontWeight: "700", marginBottom: 2 },
  row: { flexDirection: "row", alignItems: "flex-end" },
  message: { flexShrink: 1 },
  meta: { flexDirection: "row", alignItems: "center" },
  metaInline: { marginLeft: 10, flexShrink: 0 },
  metaBelow: { alignSelf: "flex-end", marginTop: 2 },
  time: { fontSize: 11 },
  ticks: { fontSize: 11, marginLeft: 3 },
});