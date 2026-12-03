import { View, Text } from "react-native";

type Props = { name: string; color: string; size?: number };

export default function Avatar({ name, color, size = 48 }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ color: "#fff", fontSize: size * 0.42, fontWeight: "600" }}>
        {name.length > 0 ? name[0].toUpperCase() : "?"}
      </Text>
    </View>
  );
}