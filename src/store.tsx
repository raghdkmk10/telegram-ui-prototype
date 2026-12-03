import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { initialGroups, initialChannels, privateChats } from "./data";
import type { Group, Channel, ChatRow } from "./data";

export type ThemeMode = "light" | "dark";

export const ACCENTS = ["#3390EC", "#E17076", "#7BC862", "#EDA86C", "#965DD4", "#6EC9CB"];
const AVATAR_COLORS = ["#E17076", "#7BC862", "#EDA86C", "#965DD4", "#6EC9CB", "#3390EC"];

type AppState = {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  accent: string;
  setAccent: (c: string) => void;
  textSize: number;
  setTextSize: (n: number) => void;
  groups: Group[];
  channels: Channel[];
  addGroup: (name: string, memberIds: string[]) => Group;
  addChannel: (name: string, description: string) => Channel;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [accent, setAccent] = useState<string>(ACCENTS[0]);
  const [textSize, setTextSize] = useState<number>(16);
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [channels, setChannels] = useState<Channel[]>(initialChannels);

  const addGroup = (name: string, memberIds: string[]) => {
    const group: Group = {
      id: "g" + Date.now(),
      name,
      description: "",
      color: AVATAR_COLORS[(groups.length + channels.length) % AVATAR_COLORS.length],
      memberIds,
      adminId: "me",
      preview: "You created the group",
      time: "now",
    };
    setGroups((prev) => [group, ...prev]);
    return group;
  };

  const addChannel = (name: string, description: string) => {
    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "") || "channel";
    const channel: Channel = {
      id: "ch" + Date.now(),
      name,
      description,
      color: AVATAR_COLORS[(groups.length + channels.length) % AVATAR_COLORS.length],
      link: "t.me/" + slug,
      subscribers: 1,
      preview: "Channel created",
      time: "now",
    };
    setChannels((prev) => [channel, ...prev]);
    return channel;
  };

  return (
    <AppContext.Provider
      value={{ mode, setMode, accent, setAccent, textSize, setTextSize, groups, channels, addGroup, addChannel }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("AppProvider is missing");
  return ctx;
}

export function useTheme() {
  const { mode, accent, textSize } = useApp();
  const dark = mode === "dark";
  return {
    dark,
    accent,
    fontSize: textSize,
    header: dark ? "#17212B" : accent,
    chatBg: dark ? "#0E1621" : "#DCE9F2",
    bubbleIn: dark ? "#182533" : "#FFFFFF",
    bubbleOut: dark ? accent : accent + "33",
    text: dark ? "#FFFFFF" : "#000000",
    subtext: dark ? "#8B9AA8" : "#707579",
    surface: dark ? "#17212B" : "#FFFFFF",
  };
}

export function useChatRows(): ChatRow[] {
  const { groups, channels } = useApp();
  return [
    ...groups.map((g) => ({
      id: g.id,
      kind: "group" as const,
      name: g.name,
      preview: g.preview,
      time: g.time,
      color: g.color,
      unread: g.unread,
      muted: g.muted,
    })),
    ...channels.map((c) => ({
      id: c.id,
      kind: "channel" as const,
      name: c.name,
      preview: c.preview,
      time: c.time,
      color: c.color,
      unread: c.unread,
      muted: c.muted,
    })),
    ...privateChats.map((p) => ({ ...p, kind: "private" as const })),
  ];
}

export function formatCount(n: number): string {
  return n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);
}