import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, FlatList } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

const countries = [
  { name: "Palestine", code: "+970", flag: "🇵🇸" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
];

export default function Phone() {
  const router = useRouter();
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState("");
  const [open, setOpen] = useState(false);

  const goNext = () => {
    const number = phone === "" ? "599 123 456" : phone;
    router.push({ pathname: "/verify", params: { phone: country.code + " " + number } });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Phone</Text>
      <Text style={styles.subtitle}>Please confirm your country code and enter your phone number.</Text>

      <TouchableOpacity style={styles.field} onPress={() => setOpen(true)}>
        <Text style={styles.fieldText}>
          {country.flag}  {country.name}
        </Text>
        <Text style={styles.arrow}>⌄</Text>
      </TouchableOpacity>

      <View style={styles.field}>
        <Text style={styles.code}>{country.code}</Text>
        <TextInput
          style={styles.input}
          placeholder="599 123 456"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={goNext}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>Choose a country</Text>
          <FlatList
            data={countries}
            keyExtractor={(c) => c.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.countryRow}
                onPress={() => {
                  setCountry(item);
                  setOpen(false);
                }}
              >
                <Text style={styles.countryName}>
                  {item.flag}  {item.name}
                </Text>
                <Text style={styles.countryCode}>{item.code}</Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity style={styles.close} onPress={() => setOpen(false)}>
            <Text style={styles.closeText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24, paddingTop: 80 },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  subtitle: { fontSize: 15, color: "#707579", textAlign: "center", marginBottom: 30 },
  field: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#DADCE0",
    paddingVertical: 12,
    marginBottom: 16,
  },
  fieldText: { fontSize: 18, color: "#222" },
  arrow: { fontSize: 20, color: "#707579" },
  code: { fontSize: 18, marginRight: 12, color: "#222" },
  input: { flex: 1, fontSize: 18, paddingVertical: 0 },
  button: { backgroundColor: "#3390EC", paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 30 },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
  modal: { flex: 1, backgroundColor: "#fff", paddingTop: 60, paddingHorizontal: 20 },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  countryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F4",
  },
  countryName: { fontSize: 17 },
  countryCode: { fontSize: 17, color: "#707579" },
  close: { alignItems: "center", paddingVertical: 20 },
  closeText: { color: "#3390EC", fontSize: 17 },
});