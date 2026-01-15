# Spotify-Inspired Music Player

A modern, responsive web music player built with React, featuring glassmorphism design and full playback controls.

## Features

- 🎵 Full playback controls (play/pause, next/previous, shuffle, repeat)
- 🎨 Glassmorphism dark theme with smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔊 Volume control with mute toggle
- ❤️ Like/favorite tracks
- 🎼 Multiple playlists
- 🔍 Search functionality
- 📋 Grid and list view modes
- ⌨️ Keyboard accessible

## Project Structure

```
spotify-player/
├── src/
│   ├── components/          # UI Components
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── MainView.jsx     # Main content area
│   │   ├── PlayerBar.jsx    # Bottom playback controls
│   │   ├── TrackCard.jsx    # Individual track display
│   │   └── index.js         # Component exports
│   ├── context/             # State Management
│   │   └── MusicContext.jsx # Global music player state
│   ├── hooks/               # Custom Hooks
│   │   └── useAudioPlayer.js # Audio playback logic
│   ├── utils/               # Utility Functions
│   │   └── formatters.js    # Time formatting helpers
│   ├── data/                # Sample Data
│   │   └── sampleData.js    # Tracks and playlists
│   └── App.jsx              # Main app component
└── README.md
```

## Architecture

### Components
- **Sidebar**: Navigation menu with playlists
- **MainView**: Displays library, search results, or playlist content
- **PlayerBar**: Bottom controls with progress bar and playback buttons
- **TrackCard**: Reusable component for displaying tracks in grid or list view

### State Management
- **MusicContext**: React Context API for global state
- Manages playback state, queue, volume, and user preferences

### Custom Hooks
- **useAudioPlayer**: Encapsulates audio playback logic using Web Audio API
- Handles track changes, volume, and playback events

### Utilities
- **formatters.js**: Time formatting and other helper functions

## Key Improvements

✅ **Fixed Pause Button**: Properly displays pause icon when playing
✅ **Modular Structure**: Separated concerns for better maintainability
✅ **Clean Architecture**: Logic, UI, and data are properly separated
✅ **Reusable Components**: TrackCard works in both grid and list modes
✅ **Type Safety**: Better prop handling and validation
✅ **Performance**: Optimized re-renders with proper React hooks

## Usage

Import the main App component:

```jsx
import App from './App';

// Render in your root
<App />
```

## Customization

### Adding New Tracks
Edit `src/data/sampleData.js`:

```js
export const sampleTracks = [
  {
    id: 7,
    title: "Your Track",
    artist: "Artist Name",
    album: "Album Name",
    duration: 180,
    artwork: "https://...",
    audioUrl: "https://..."
  }
];
```

### Creating Playlists
Edit `src/data/sampleData.js`:

```js
export const samplePlaylists = [
  {
    id: 4,
    name: "My Playlist",
    tracks: [1, 2, 3],
    color: "#FF5733"
  }
];
```

### Styling
The app uses Tailwind CSS utility classes. Main theme colors:
- Primary: Green (#1DB954)
- Background: Black/Gray gradients
- Glassmorphism: `backdrop-blur-2xl` with transparency

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Dependencies

- React 18+
- Lucide React (icons)
- Tailwind CSS (styling)

## License

MIT
