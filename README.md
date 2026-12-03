# Telegram UI Prototype (React Native + Expo)

A UI prototype that recreates 20 Telegram screens using React Native, Expo and Expo Router.
All data (contacts, chats, media, groups, channels) is fictional and stored locally.
There is no backend and no real SMS verification.

## Setup
1. Install Node.js (LTS): https://nodejs.org
2. Install dependencies: `npm install`
3. Start the app: `npx expo start`
4. Open it on your phone with the Expo Go app (scan the QR code),
   or run it on an Android emulator (press `a`).

## Demo verification code
`12345`

(On the phone number screen you can leave the number empty to use a sample number.)

## Screens
1 Welcome, 2 Phone Number, 3 Verification Code, 4 Chat List, 5 Global Search,
6 Contacts, 7 New Message, 8 Private Chat, 9 Contact Profile, 10 Shared Media,
11 Media Viewer, 12 Group Chat, 13 Group Information, 14 New Group (Select Members),
15 New Group (Details), 16 Channel Feed, 17 Channel Information, 18 New Channel,
19 Settings, 20 Chat Appearance.

## Project structure
- `src/app/` one file per screen (Expo Router file-based navigation)
- `src/components/` reusable components (`MessageBubble`, `Header`, `Avatar`)
- `src/data.ts` fictional sample data
- `src/store.tsx` shared state (groups, channels, theme, accent color, text size)

## AI usage
An AI assistant (Claude) was used during development.
See [AI_PROMPT.md](AI_PROMPT.md) for the real prompt I used, its output and my changes.
