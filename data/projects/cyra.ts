import { Project } from "@/types";

export const cyra: Project = {
  title: "Cyra",
  description:
    "A self-hosted movie server — point it at a folder of video files and get your own streaming library, matched to TMDB and playable in the browser.",
  fullDescription: `Cyra turns a folder of movie files into a personal streaming library that runs entirely on your own machine. It scans the folder, matches each file to its movie on TMDB, and streams it to the browser, with separate accounts for everyone in the house so each person keeps their own watched history. No cloud service, no subscription, and nothing leaves your network.

### Library & Matching
- **Folder scanning:** Cyra watches a movie directory and picks up new files on its own.
- **TMDB matching:** each file is matched to its movie, pulling in posters, titles, and metadata so the library looks like a real streaming app instead of a file list.
- **Unmatched files:** anything Cyra can't identify lands in an admin queue instead of silently disappearing.

### Playback
- **Browser streaming** through Video.js, so most movies play with one click.
- **External-player fallback** for formats browsers can't handle, so nothing in the library is unplayable.

### Accounts & Admin
- **Per-user accounts** with individual watched state.
- **Admin area** for managing users and resolving unmatched files.

### Reliability
- **Automatic database backup and migration** on every startup, so upgrading never risks the library.
- Runs with **Docker Compose** or straight from source.

### Architecture
The server and web app are developed separately and meet at an **OpenAPI contract** — the React app is built against the documented API rather than against whatever the server happens to return, which keeps the two sides honest as features change.

### Tech Stack
- **NestJS + TypeORM + SQLite** for the server
- **React + Vite** with **React Router** and **TanStack Query** for the web app
- **Tailwind CSS + shadcn/ui** for the interface
- **Video.js** for playback
- **Docker Compose** for deployment
- **Vitest** for tests
- **TypeScript** throughout`,
  projectSource: "Open Source",
  liveLink: "https://github.com/itsabubeker/cyra",
  status: "inProgress",
  featuredImage: "/assets/projects/cyra-main.png",
  images: [
    "/assets/projects/cyra-1.png",
    "/assets/projects/cyra-2.png",
    "/assets/projects/cyra-3.png",
  ],
  alt: "Cyra self-hosted movie library showing a grid of movie posters",
  contribution:
    "Designed and built the whole thing solo — the NestJS server with folder scanning and TMDB matching, the React streaming app, multi-user accounts, and a Docker setup that backs up and migrates the database on every start.",
  toolsId: [
    "react",
    "typescript",
    "nestjs",
    "vite",
    "tailwind",
    "react-query",
    "sqlite",
    "docker",
  ],
};
