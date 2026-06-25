# Wanderly

A trip day planner for Jaipur, India. Browse 35 points of interest, build a personalized itinerary with drag-and-drop, and view a trip summary.

## Features

- **Explore** — Search, filter by category, sort places, add to plan
- **Place Detail** — Draggable bottom sheet with peek + full snap points
- **My Plan** — Timeline with drag-and-drop reorder, travel gaps, undo remove
- **Trip Summary** — Category breakdown, cost estimate, animated timeline

## Tech Stack

- Expo SDK 56 + React Native
- React Navigation (tabs + stack)
- Zustand (state) + AsyncStorage (persistence)
- @gorhom/bottom-sheet, react-native-draggable-flatlist
- Reanimated 3, expo-haptics, expo-image

## Getting Started

```bash
cd wanderly
npm install
npm start
```

Then press `a` for Android, `i` for iOS, or scan the QR code with Expo Go.

## Project Structure

```
src/
├── components/   # UI primitives + feature components
├── screens/      # Explore, Plan, Summary
├── navigation/   # Tab + stack navigators
├── store/        # Zustand stores
├── services/     # API, storage, analytics
├── hooks/        # usePlaces, useItineraryTimeline
├── theme/        # Colors, typography, spacing
├── types/        # TypeScript interfaces
└── data/         # mock_data.json
```
