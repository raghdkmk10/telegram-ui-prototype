# AI Usage

**Tool used:** Claude (Anthropic)

## The prompt I used
I asked Claude to help me phrase this prompt, then I sent it:

> I am building a Telegram UI prototype with React Native (Expo Router, TypeScript) for a university project.
>
> Task: improve my reusable component src/components/MessageBubble.tsx so that it looks closer to the Telegram Android app.
>
> Requirements:
> - Rounded bubble with a small corner on the sender side, like Telegram.
> - Time and read ticks (✓ / ✓✓) aligned at the bottom-right inside the bubble.
> - Outgoing and incoming messages must use different colors and alignment.
> - Support an optional sender name with its own color (used in group chats).
> - It must keep using my theme values (accent color, dark mode and text size).
> - Keep the same props: text, time, mine, read, sender, senderColor.
>
> Please return the full updated file, then explain briefly what you changed and why, so I can describe it in my video.

## What the AI generated
An updated `src/components/MessageBubble.tsx` with:
- the time and read ticks inside the bubble,
- more rounded corners with a small tail on the sender side,
- a light shadow,
- the same props and the same theme values (accent color, dark mode, text size).

## Problem I found while testing
When I ran the first version on my phone, short messages were written on top of the time and the ticks.

## What I changed
I asked for a fix. The time is no longer positioned absolutely. Now short messages show the time next to the text on the same line, and long messages show it under the text on the right. I tested it again on my phone and the problem was gone.

## Where I used it
- `src/app/chat.tsx` (private chat)
- `src/app/group.tsx` (group chat)
- `src/app/appearance.tsx` (live preview)

I also used the AI during the project to generate and fix the code of the other screens, and to solve errors I got while running the app (for example, a missing `_layout.tsx` file that caused the error "AppProvider is missing").