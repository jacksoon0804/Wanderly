<p align="center">
  <img src="assets/icon.png" alt="Wanderly app icon" width="120" />
</p>

<h1 align="center">Wanderly</h1>

<p align="center">
  A polished day-trip planner for Jaipur, India — browse 35 curated places, build a drag-and-drop itinerary, and review your trip at a glance.
</p>

<p align="center">
  <a href="#-try-the-app">Try the app</a> ·
  <a href="#-setup-instructions">Setup</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-known-issues">Known issues</a>
</p>

---

## Repository

> **GitHub:** Replace this with your public repository URL before submission.  
> Example: `https://github.com/Jacksoon0804/wanderly`

## Table of contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Try the app](#try-the-app)
- [Setup instructions](#setup-instructions)
- [Running the app](#running-the-app)
- [Building an installable APK (Android)](#building-an-installable-apk-android)
- [Architecture](#architecture)
- [State management](#state-management)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Mock data](#mock-data)
- [Tradeoffs](#tradeoffs)
- [Known issues](#known-issues)
- [What I would improve with more time](#what-i-would-improve-with-more-time)
- [Screen recording](#screen-recording)

---

## Overview

Wanderly helps travelers plan a single day in Jaipur without feeling overwhelmed. The app focuses on four core experiences:

| Screen | What it does |
|--------|----------------|
| **Explore** | Search, filter by category and tags, sort places, switch grid/list view, and open place details |
| **Place Detail** | Full-screen bottom sheet with photo carousel, zoom viewer, save/share actions, and add-to-plan |
| **My Plan** | Draggable timeline with travel gaps, start-time picker, undo on remove, and live summary strip |
| **Trip Summary** | Route preview, category breakdown, cost estimate, animated timeline, and share affordance |

The goal was **craft over completeness** — fewer screens, executed well, with thoughtful motion, haptics, and copy.

---

## Screenshots

### 1 · Explore — discover places

Browse Jaipur POIs with search, category chips, sorting, and grid/list toggle. Tap any card to open details.

<p align="center">
  <img src="docs/screenshots/01-explore1.jpg" alt="Explore screen with search, filters, and place cards" width="280" />
</p>
<p align="center">
  <img src="docs/screenshots/01-explore2.jpg" alt="Explore screen with search, filters, and place cards" width="280" />
</p>
<p align="center">
  <img src="docs/screenshots/01-explore3.jpg" alt="Explore screen with search, filters, and place cards" width="280" />
</p>
<p align="center">
  <img src="docs/screenshots/01-explore4.jpg" alt="Explore screen with search, filters, and place cards" width="280" />
</p>

### 2 · Place detail — learn before you commit

A 90% height bottom sheet with a swipeable photo gallery, ratings, duration, distance, tags, and sticky footer actions.

<p align="center">
  <img src="docs/screenshots/02-place-detail1.jpg" alt="Place detail bottom sheet for Elefantastic" width="280" />
</p>

### 3 · On your plan — context at a glance

Places already in your itinerary show an “On your Jaipur day” banner so users always know what is booked.

<p align="center">
  <img src="docs/screenshots/03-place-on-plan1.jpg" alt="Place detail showing on-plan status for Hawa Mahal" width="280" />
</p>
<p align="center">
  <img src="docs/screenshots/03-place-on-plan2.jpg" alt="Place detail showing on-plan status for Hawa Mahal" width="280" />
</p>

### 4 · Trip summary — review the day

See stop count, total duration, estimated spend, a stylized route preview, and a scrollable timeline.

<p align="center">
  <img src="docs/screenshots/04-trip-summary1.jpg" alt="Trip summary with stats, map preview, and timeline" width="280" />
</p>

## Try the app

You do **not** need to understand React Native to try Wanderly. Pick one option below.

### Option A · Install a preview build (recommended for reviewers)

> **Android APK:** Add your EAS build download link here after running `npm run build:preview:android`.  
> Example format: `https://expo.dev/accounts/<your-account>/projects/wanderly/builds/<build-id>`

1. Open the link on your Android phone.
2. Download and install the APK (you may need to allow installs from unknown sources).
3. Launch **Wanderly** from your home screen.

### Option B · Run with Expo Go (fastest for developers)

1. Install **[Expo Go](https://expo.dev/go)** on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) · [iOS](https://apps.apple.com/app/expo-go/id982107779)).
2. Follow the [setup instructions](#setup-instructions) on your computer.
3. Run `npm start` and scan the QR code with Expo Go.

> **Note:** Expo Go works well for this project. A development build (`expo-dev-client`) is configured if you need native modules not supported in Expo Go.

---

## Setup instructions

These steps assume **no prior React Native experience**. If something fails, see [Known issues](#known-issues).

### Prerequisites

Install the following **before** cloning the repo:

| Tool | Minimum version | Install |
|------|-----------------|---------|
| **Node.js** | 20 LTS | [nodejs.org](https://nodejs.org/) |
| **npm** | 10+ | Included with Node.js |
| **Git** | any recent | [git-scm.com](https://git-scm.com/) |

**Optional (for emulators):**

| Tool | Purpose | Install |
|------|---------|---------|
| **Android Studio** | Android emulator | [developer.android.com/studio](https://developer.android.com/studio) |
| **Xcode** (macOS only) | iOS simulator | Mac App Store |

Verify installations:

```bash
node -v    # should print v20.x or higher
npm -v     # should print 10.x or higher
git --version
```

### 1 · Clone the repository

```bash
git clone https://github.com/Jacksoon0804/wanderly.git
cd wanderly
```

Replace the URL with your actual public GitHub repository.

### 2 · Install dependencies

```bash
npm install
```

This downloads all packages and applies a small patch to `react-native-draggable-flatlist` automatically (`postinstall`).

**Expected time:** 1–3 minutes depending on your connection.

### 3 · Start the development server

```bash
npm start
```

A terminal UI opens with a QR code and keyboard shortcuts.

---

## Running the app

### On a physical phone (easiest)

1. Connect your phone and computer to the **same Wi‑Fi network**.
2. Run `npm start`.
3. **Android:** Open Expo Go → Scan QR code.  
   **iOS:** Open the Camera app → Scan QR code → Open in Expo Go.

### On an Android emulator

1. Open Android Studio → **Device Manager** → start a virtual device.
2. Run:

```bash
npm run android
```

### On an iOS simulator (macOS only)

```bash
npm run ios
```

### Other useful commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server (Expo Go) |
| `npm run start:dev` | Start with dev client |
| `npm run web` | Run in the browser (limited native features) |

---

## Building an installable APK (Android)

To share a standalone install link (no Expo Go required):

```bash
# One-time: log in to Expo
npm run eas:login

# Build a preview APK
npm run build:preview:android
```

When the build finishes, Expo provides a download URL. Add that link to the [Try the app](#try-the-app) section above.

---

## Architecture

Wanderly uses a **feature-first folder structure** with a thin navigation shell and shared UI primitives. Data flows in one direction: mock JSON → services → hooks/stores → screens → components.

### Key decisions

- **Screens own layout; components own presentation.** Each screen composes feature components (`PlaceCard`, `TimelineItem`) and shared UI (`Button`, `Chip`).
- **Navigation is split by responsibility.** `RootNavigator` hosts the modal place-detail route; `TabNavigator` handles Explore / Plan / Summary tabs with a custom tab bar.
- **Side effects live in services.** Persistence (`planStorage`, `savedStorage`) and analytics (`analytics.ts`) are isolated from UI.
- **Hooks bridge data and derived state.** `usePlaces` loads the catalog; `useItineraryTimeline` computes schedule rows, travel gaps, and totals.

---

## State management

**Choice:** [Zustand](https://github.com/pmndrs/zustand) with selective subscriptions.

**Why Zustand over Redux or Context:**

| Consideration | Zustand |
|---------------|---------|
| Boilerplate | Minimal — no providers beyond React Navigation |
| Performance | Components subscribe to slices (`usePlanStore(s => s.count)`) |
| Persistence | Plan and saved places hydrate from AsyncStorage on launch |
| Scope | Four small stores instead of one global god-object |

| Store | Responsibility |
|-------|----------------|
| `useExploreStore` | Search query, category, tags, sort field/direction, view mode |
| `usePlanStore` | Ordered place IDs, start time, add/remove/reorder, debounced persist |
| `useSavedStore` | Bookmarked places |
| `useToastStore` | Global toast messages with optional undo action |

Explore filters are **session-only** (reset on relaunch). The itinerary and saved list **persist** across sessions.

---

## Tech stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Expo SDK 56** + React Native 0.85 | Fast iteration, OTA-friendly, strong device APIs |
| Language | **TypeScript** | Safer refactors across stores, navigation types, and mock data |
| Navigation | **React Navigation 7** | Tabs + transparent modal for place detail |
| Gestures & motion | **Reanimated 3**, Gesture Handler | Smooth sheet drag, list reorder, entry animations |
| Bottom sheet | **@gorhom/bottom-sheet** | Native-feeling detail modal with scroll + footer |
| Lists | **Draggable FlatList** | Plan timeline reorder with haptic feedback |
| Images | **expo-image** | Caching and transitions for remote place photos |
| Icons | **lucide-react-native** | Consistent stroke icons |
| Fonts | **Inter** + **Playfair Display** | Modern UI body + editorial headings |
| Build | **EAS Build** | Preview APKs for reviewers without local Android setup |

---

## Project structure

```
wanderly/
├── App.tsx                 # Root: fonts, hydration, navigation shell
├── app.json                # Expo config (icons, splash, bundle IDs)
├── eas.json                # EAS build profiles
├── assets/                 # App icon, splash, adaptive icon layers
├── docs/screenshots/       # README screenshots
├── patches/                # patch-package overrides
└── src/
    ├── components/
    │   ├── detail/         # Image carousel, zoom viewer
    │   ├── explore/        # Filters, place cards, sort controls
    │   ├── plan/           # Timeline rows, travel gaps, time picker
    │   ├── summary/        # Map preview, entry animations
    │   └── ui/             # Button, Toast, Chip, SearchBar, etc.
    ├── data/
    │   └── mock_data.json  # 35 Jaipur POIs (unchanged schema)
    ├── hooks/              # usePlaces, useItineraryTimeline
    ├── navigation/         # Root, tab, and plan stack navigators
    ├── screens/            # Explore, Plan, Summary, PlaceDetail
    ├── services/
    │   ├── api/            # placesApi (reads mock JSON)
    │   ├── storage/        # AsyncStorage adapters
    │   └── analytics/      # Lightweight event tracking
    ├── store/              # Zustand stores
    ├── theme/              # Colors, typography, spacing, shadows
    ├── types/              # Place, category, itinerary types
    └── utils/              # Time, cost, filters, tags, timeline math
```

---

## Mock data

The app ships with the provided **`src/data/mock_data.json`** file.

- **35 places** across landmarks, restaurants, cafés, shopping, and activities
- **Schema is unchanged** — `id`, `name`, `category`, `rating`, `image_url`, `estimated_duration_min`, `distance_km`, `description`, `opening_hours`, `price_level`, `tags`
- Images use remote `picsum.photos` URLs (requires internet on first load)

---

## Tradeoffs

| Prioritized | Deprioritized | Reason |
|-------------|---------------|--------|
| Polish on 4 core flows | Extra screens (profile, settings) | Better to nail the challenge journey end-to-end |
| Perceived performance (skeletons, haptics, animations) | Real-time backend | Scope is a local-first prototype |
| Readable feature folders | Heavy abstraction layers | Easier for reviewers to navigate |
| Custom tab bar + bottom sheet UX | Platform share sheet integration | Share is stubbed with analytics + toast for now |
| Static SVG route preview | Live map SDK | Avoids API keys and keeps bundle lean |

---

## Known issues

| Issue | Impact | Workaround |
|-------|--------|------------|
| **Share is not a native share sheet** | Tapping Share shows a confirmation toast only | Full `expo-sharing` integration planned |
| **Route map is a static preview** | Map shows relative stop order, not real geography | Sufficient for summary context in v1 |
| **Place photos require network** | Offline mode shows broken images | Connect to Wi‑Fi or mobile data |
| **Carousel inside bottom sheet** | Horizontal swipe can conflict with sheet dismiss on some devices | Swipe photos horizontally in the gallery area; dismiss sheet by dragging the handle down |
| **Expo Go vs dev client** | Some gesture edge cases differ between environments | Use preview APK for final QA |

---

## What I would improve with more time

- **Native share** — wire Share to `expo-sharing` with a formatted day-itinerary text block
- **Real maps** — Mapbox or Google Maps polylines between stops with travel-time estimates
- **Saved places screen** — surface bookmarked POIs from `useSavedStore`
- **Opening-hours awareness** — warn when a stop falls outside `opening_hours`
- **Accessibility audit** — screen reader labels, reduced motion, larger tap targets
- **Unit tests** — timeline math, filter/sort utilities, and store reducers
- **iOS TestFlight build** — parity with the Android preview APK


## License

This project was built as a mobile development challenge submission.  
Mock data and challenge materials belong to their respective owners.
