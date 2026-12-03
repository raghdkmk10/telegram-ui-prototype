import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useApp, useTheme } from "../store";
import Header from "../components/Header";

export default function NewChannel() {
  const router = useRouter();
  const t = useTheme();
  const { addChannel } = useApp();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const canCreate = name.trim() !== "";

  const create = () => {
    if (!canCreate) return;
    const channel = addChannel(name.trim(), description.trim());
    router.replace({ pathname: "/channel", params: { id: channel.id } });
  };

  return (
    <View style={styles.container}>
      <Header title="New Channel" />

      <View style={styles.body}>
        <View style={styles.photo}>
          <Text style={styles.photoIcon}>📷</Text>
        </View>

        <TextInput
          style={[styles.input, { borderBottomColor: t.accent }]}
          placeholder="Channel name"
          placeholderTextColor="#707579"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[styles.input, { borderBottomColor: "#DADCE0" }]}
          placeholder="Description (optional)"
          placeholderTextColor="#707579"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <Text style={styles.hint}>You can provide an optional description for your channel.</Text>

        <TouchableOpacity
          style={[styles.create, { backgroundColor: t.accent }, !canCreate && styles.createDisabled]}
          disabled={!canCreate}
          onPress={create}
        >
          <Text style={styles.createText}>Create Channel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  body: { padding: 20, alignItems: "stretch" },
  photo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#C4C9CC",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 24,
  },
  photoIcon: { fontSize: 36 },
  input: { fontSize: 17, paddingVertical: 10, borderBottomWidth: 2, marginBottom: 18 },
  hint: { fontSize: 13, color: "#707579", marginBottom: 30 },
  create: { paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  createDisabled: { opacity: 0.4 },
  createText: { color: "#fff", fontSize: 17, fontWeight: "700" },
});
