import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>✈</Text>
      </View>

      <Text style={styles.title}>Telegram</Text>
      <Text style={styles.subtitle}>
        The world's fastest messaging app.{"\n"}It is free and secure.
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/phone")}>
        <Text style={styles.buttonText}>Start Messaging</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", padding: 24 },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#2AABEE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  logoText: { fontSize: 70, color: "#fff" },
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 12 },
  subtitle: { fontSize: 16, color: "#707579", textAlign: "center", lineHeight: 22, marginBottom: 60 },
  button: { backgroundColor: "#3390EC", paddingVertical: 14, borderRadius: 12, width: "100%", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
});