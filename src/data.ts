export type Contact = {
  id: string;
  name: string;
  status: string;
  color: string;
  username: string;
};

export type PrivateChat = {
  id: string;
  name: string;
  preview: string;
  time: string;
  color: string;
  pinned?: boolean;
  unread?: number;
  muted?: boolean;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  color: string;
  memberIds: string[];
  adminId: string; // "me" means the current user is the admin
  preview: string;
  time: string;
  unread?: number;
  muted?: boolean;
};

export type Channel = {
  id: string;
  name: string;
  description: string;
  color: string;
  link: string;
  subscribers: number;
  preview: string;
  time: string;
  unread?: number;
  muted?: boolean;
};

export type ChatRow = {
  id: string;
  kind: "private" | "group" | "channel";
  name: string;
  preview: string;
  time: string;
  color: string;
  pinned?: boolean;
  unread?: number;
  muted?: boolean;
};

export type SearchMessage = {
  id: string;
  chatId: string;
  sender: string;
  text: string;
  time: string;
};

export type MediaItem = {
  id: string;
  emoji: string;
  color: string;
  sender: string;
  date: string;
  caption?: string;
};

export type FileItem = { id: string; name: string; size: string; date: string };
export type LinkItem = { id: string; title: string; domain: string; description: string };

export const contacts: Contact[] = [
  { id: "c1", name: "Ahmad Nasser", status: "last seen recently", color: "#3390EC", username: "@ahmad_nasser" },
  { id: "c2", name: "Amal Yousef", status: "online", color: "#E17076", username: "@amal_y" },
  { id: "c3", name: "Hassan Ali", status: "last seen yesterday", color: "#7BC862", username: "@hassan_ali" },
  { id: "c4", name: "Lina Ahmad", status: "online", color: "#E17076", username: "@lina_ahmad" },
  { id: "c5", name: "Layla Omar", status: "last seen 2 hours ago", color: "#965DD4", username: "@layla_omar" },
  { id: "c6", name: "Omar Hassan", status: "last seen recently", color: "#965DD4", username: "@omar_hassan" },
  { id: "c7", name: "Sara Khaled", status: "online", color: "#EDA86C", username: "@sara_k" },
  { id: "c8", name: "Yousef Saleh", status: "last seen last week", color: "#6EC9CB", username: "@yousef_s" },
];

export const privateChats: PrivateChat[] = [
  { id: "1", name: "Saved Messages", preview: "Project notes", time: "10:42", color: "#3390EC", pinned: true },
  { id: "2", name: "Lina Ahmad", preview: "See you tomorrow!", time: "10:15", color: "#E17076", unread: 3 },
  { id: "3", name: "Sara Khaled", preview: "Thanks a lot!", time: "Yesterday", color: "#EDA86C" },
  { id: "4", name: "Omar Hassan", preview: "Okay, sounds good", time: "Mon", color: "#965DD4" },
];

export const initialGroups: Group[] = [
  {
    id: "g1",
    name: "Study Group",
    description: "Lab work, notes and project discussions.",
    color: "#7BC862",
    memberIds: ["c1", "c2", "c6", "c7"],
    adminId: "c1",
    preview: "Omar: Who finished the lab?",
    time: "09:58",
    unread: 12,
    muted: true,
  },
];

export const initialChannels: Channel[] = [
  {
    id: "ch1",
    name: "Tech News",
    description: "Daily news about mobile development and technology.",
    color: "#6EC9CB",
    link: "t.me/technews_demo",
    subscribers: 12840,
    preview: "New React Native release is out",
    time: "Yesterday",
    muted: true,
  },
];

export const searchMessages: SearchMessage[] = [
  { id: "m1", chatId: "1", sender: "You", text: "Project notes: finish the Telegram prototype", time: "10:42" },
  { id: "m2", chatId: "2", sender: "Lina", text: "Don't forget the project files", time: "10:10" },
  { id: "m3", chatId: "2", sender: "Lina", text: "See you tomorrow!", time: "10:15" },
  { id: "m4", chatId: "g1", sender: "Sara", text: "I finished the lab report", time: "09:50" },
  { id: "m5", chatId: "g1", sender: "Omar", text: "Who finished the lab?", time: "09:58" },
  { id: "m6", chatId: "ch1", sender: "Tech News", text: "New React Native release is out", time: "Yesterday" },
  { id: "m7", chatId: "3", sender: "Sara", text: "Thanks a lot for the project files!", time: "Yesterday" },
  { id: "m8", chatId: "4", sender: "Omar", text: "Okay, sounds good", time: "Mon" },
];

export const mediaItems: MediaItem[] = [
  { id: "p1", emoji: "🏔️", color: "#6EC9CB", sender: "Lina Ahmad", date: "Nov 20", caption: "Weekend trip" },
  { id: "p2", emoji: "🌅", color: "#EDA86C", sender: "You", date: "Nov 20", caption: "Sunset" },
  { id: "p3", emoji: "🍕", color: "#E17076", sender: "Lina Ahmad", date: "Nov 21" },
  { id: "p4", emoji: "📚", color: "#965DD4", sender: "You", date: "Nov 22", caption: "Exam preparation" },
  { id: "p5", emoji: "🐱", color: "#7BC862", sender: "Lina Ahmad", date: "Nov 23", caption: "Meet Mimi" },
  { id: "p6", emoji: "☕", color: "#A0785A", sender: "You", date: "Nov 24" },
  { id: "p7", emoji: "🌊", color: "#3390EC", sender: "Lina Ahmad", date: "Nov 25", caption: "The sea today" },
  { id: "p8", emoji: "🎂", color: "#E17076", sender: "You", date: "Nov 26", caption: "Happy birthday!" },
  { id: "p9", emoji: "🌳", color: "#4FAE4E", sender: "Lina Ahmad", date: "Nov 27" },
];

export const fileItems: FileItem[] = [
  { id: "f1", name: "Project_Report.pdf", size: "2.4 MB", date: "Nov 22" },
  { id: "f2", name: "Lab_Notes.docx", size: "845 KB", date: "Nov 21" },
  { id: "f3", name: "Schedule.xlsx", size: "310 KB", date: "Nov 19" },
  { id: "f4", name: "Slides_Final.pptx", size: "5.1 MB", date: "Nov 18" },
];

export const linkItems: LinkItem[] = [
  { id: "l1", title: "React Native Docs", domain: "reactnative.dev", description: "Learn once, write anywhere." },
  { id: "l2", title: "Expo Documentation", domain: "docs.expo.dev", description: "Build universal apps with Expo." },
  { id: "l3", title: "Telegram Design Guidelines", domain: "telegram.org", description: "Fast. Secure. Powerful." },
];