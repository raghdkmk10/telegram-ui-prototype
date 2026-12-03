import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";

const DEMO_CODE = "12345";

export default function Verify() {
  const router = useRouter();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState("");

  const onChange = (text: string) => {
    const clean = text.replace(/[^0-9]/g, "").slice(0, 5);
    setCode(clean);
    if (clean === DEMO_CODE) {
      router.replace("/chats");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{phone}</Text>
      <Text style={styles.subtitle}>We have sent you a code. Enter it below (demo code: 12345).</Text>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.edit}>Edit number</Text>
      </TouchableOpacity>

      <View style={styles.boxes}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} style={[styles.box, code.length === i && styles.boxActive]}>
            <Text style={styles.digit}>{code[i] ?? ""}</Text>
          </View>
        ))}
        <TextInput
          style={styles.hiddenInput}
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={5}
          autoFocus
          caretHidden
        />
      </View>

      {code.length === 5 && code !== DEMO_CODE ? <Text style={styles.error}>Invalid code</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24, paddingTop: 80, alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 15, color: "#707579", textAlign: "center", marginBottom: 12 },
  edit: { color: "#3390EC", fontSize: 16, marginBottom: 40 },
  boxes: { flexDirection: "row", gap: 10 },
  box: {
    width: 48,
    height: 60,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#DADCE0",
    alignItems: "center",
    justifyContent: "center",
  },
  boxActive: { borderColor: "#3390EC" },
  digit: { fontSize: 26, fontWeight: "600" },
  hiddenInput: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity: 0 },
  error: { color: "#E53935", marginTop: 20, fontSize: 15 },
});