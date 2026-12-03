import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { useTheme } from "../store";

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  hideBack?: boolean;
  avatar?: ReactNode;
  right?: ReactNode;
  onPressTitle?: () => void;
};

export default function Header({ title, subtitle, onBack, hideBack, avatar, right, onPressTitle }: Props) {
  const router = useRouter();
  const t = useTheme();

  return (
    <View style={[styles.header, { backgroundColor: t.header }]}>
      {!hideBack && (
        <TouchableOpacity onPress={onBack ?? (() => router.back())}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.titleArea} onPress={onPressTitle} disabled={!onPressTitle} activeOpacity={0.7}>
        {avatar}
        <View style={avatar ? styles.withAvatar : undefined}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </TouchableOpacity>

      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 12,
  },
  back: { color: "#fff", fontSize: 34, marginRight: 10, marginTop: -4 },
  titleArea: { flexDirection: "row", alignItems: "center", flex: 1 },
  withAvatar: { marginLeft: 10 },
  title: { color: "#fff", fontSize: 18, fontWeight: "600" },
  subtitle: { color: "#DCE9F2", fontSize: 13, marginTop: 1 },
});