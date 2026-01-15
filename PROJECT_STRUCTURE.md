# Spotify Music Player - Project Structure

## 📁 Directory Structure

```
spotify-player/
│
├── src/
│   ├── components/              # UI Components
│   │   ├── Sidebar.jsx          # Navigation sidebar with playlists
│   │   ├── MainView.jsx         # Main content area (library/search/playlists)
│   │   ├── PlayerBar.jsx        # Bottom playback controls
│   │   ├── TrackCard.jsx        # Reusable track display component
│   │   └── index.js             # Component exports
│   │
│   ├── context/                 # State Management
│   │   └── MusicContext.jsx    # Global music player state & actions
│   │
│   ├── hooks/                   # Custom React Hooks
│   │   └── useAudioPlayer.js   # Audio playback logic & event handling
│   │
│   ├── utils/                   # Utility Functions
│   │   └── formatters.js       # Time formatting & helpers
│   │
│   ├── data/                    # Data Layer
│   │   └── sampleData.js       # Sample tracks and playlists
│   │
│   ├── App.jsx                  # Main application component
│   └── SpotifyMusicPlayer.jsx  # Single-file version (all-in-one)
│
├── README.md                    # Documentation
└── package.json                 # Dependencies & scripts
```

## 🎯 Key Files Explained

### **Components** (`src/components/`)

#### `Sidebar.jsx`
- Navigation menu with library, search, and playlists
- Mobile-responsive with overlay
- Active state highlighting

#### `MainView.jsx`
- Displays different views (library, search, playlist details)
- Grid/list view toggle
- Search functionality with filtering

#### `PlayerBar.jsx`
- ✅ **FIXED**: Pause button now displays correctly
- Bottom playback controls
- Progress bar with seeking
- Volume control
- Shuffle, repeat, like buttons

#### `TrackCard.jsx`
- Reusable component for track display
- Supports both grid and list (compact) modes
- Play/pause overlay on hover
- Like button integration

### **Context** (`src/context/`)

#### `MusicContext.jsx`
- Global state management using React Context API
- Manages:
  - Current track & playback state
  - Queue & playlist data
  - Volume & audio settings
  - User preferences (likes, shuffle, repeat)
- Provides actions:
  - `playTrack()`, `togglePlay()`, `playNext()`, `playPrevious()`
  - `seek()`, `setVolume()`, `toggleLike()`
  - `toggleShuffle()`, `toggleRepeat()`

### **Hooks** (`src/hooks/`)

#### `useAudioPlayer.js`
- Encapsulates audio playback logic
- Manages Web Audio API integration
- Handles events: timeupdate, ended, loadedmetadata
- Returns seek function and audio ref

### **Utils** (`src/utils/`)

#### `formatters.js`
- `formatTime(seconds)`: Converts seconds to MM:SS format
- Future: Add more utility functions as needed

### **Data** (`src/data/`)

#### `sampleData.js`
- Sample tracks array with artwork & audio URLs
- Sample playlists with track IDs and colors
- Easy to extend with real data

## 🔧 How Components Communicate

```
App.jsx
  └─> MusicProvider (Context)
       └─> Sidebar, MainView, PlayerBar
            └─> TrackCard
                 └─> useMusicPlayer() hook
                      └─> Access global state & actions
```

## ✨ What Was Fixed

1. **Pause Button**: Now correctly shows/hides based on `isPlaying` state
2. **Audio Loading**: Fixed with proper `audio.load()` call
3. **Modular Structure**: Separated concerns for maintainability
4. **Click Handlers**: Improved for progress bar and volume control
5. **Mobile Responsiveness**: Better sidebar handling

## 🚀 Usage

### Option 1: Use Modular Structure
```jsx
import App from './src/App';
// App component uses all separate files
```

### Option 2: Use Single File
```jsx
import SpotifyMusicPlayer from './src/SpotifyMusicPlayer';
// All code in one file for easy deployment
```

## 📦 Dependencies

- React 18+
- lucide-react (icons)
- Tailwind CSS (styling)

## 🎨 Customization Guide

### Add New Tracks
Edit `src/data/sampleData.js`:
```js
export const sampleTracks = [
  {
    id: 7,
    title: "New Song",
    artist: "Artist",
    album: "Album",
    duration: 240,
    artwork: "https://...",
    audioUrl: "https://..."
  }
];
```

### Create Playlists
```js
export const samplePlaylists = [
  {
    id: 4,
    name: "My Mix",
    tracks: [1, 2, 3],
    color: "#FF0000"
  }
];
```

### Modify Theme
Colors are defined with Tailwind utilities:
- Primary: `text-green-400`, `bg-green-400`
- Glass effect: `backdrop-blur-2xl bg-white/10`
- Borders: `border-white/10`

## 🏗️ Architecture Benefits

✅ **Separation of Concerns**: Logic, UI, and data are clearly separated
✅ **Reusability**: Components can be used anywhere
✅ **Maintainability**: Easy to find and fix bugs
✅ **Scalability**: Add features without breaking existing code
✅ **Testability**: Each module can be tested independently
✅ **Type Safety**: Clear prop types and interfaces

## 📝 Notes

- All state management happens in `MusicContext`
- Audio logic is isolated in `useAudioPlayer` hook
- Components are pure and receive props/context
- Utilities are stateless functions
- Data is separate from logic
