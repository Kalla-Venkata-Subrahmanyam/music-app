# music_memorie 🎧

A Telugu music streaming demo built with React, TypeScript, Vite and Tailwind CSS. It runs without Supabase or any external database.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Features
- Local demo sign-up and login
- Song catalogue and category browsing
- Search by song, singer, album or category
- Favorites, playlists and recently played history
- Audio player with queue, shuffle, repeat and volume controls

## Storage and accounts
Accounts, favorites, playlists and listening history are saved in this browser's LocalStorage. This is a front-end demo, not secure production authentication. Data does not sync between browsers or devices. Clearing browser storage removes this data.

## Demo audio
The starter catalogue uses SoundHelix sample audio and placeholder artwork. Replace these with audio and artwork you have permission to use.
