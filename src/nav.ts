import type { useRouter } from "expo-router";
import type { ChatRow } from "./data";

type AppRouter = ReturnType<typeof useRouter>;

// Opens the right screen for a row of the chat list (private chat, group or channel)
export function openChatRow(router: AppRouter, row: ChatRow) {
  if (row.kind === "group") {
    router.push({ pathname: "/group", params: { id: row.id } });
  } else if (row.kind === "channel") {
    router.push({ pathname: "/channel", params: { id: row.id } });
  } else {
    router.push({ pathname: "/chat", params: { id: row.id, name: row.name, color: row.color } });
  }
}