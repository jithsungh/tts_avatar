# Real-Time AI Interviewer with Lip Sync

A web-based 3D avatar that speaks using **Web Speech API** with real-time lip synchronization. Perfect for AI interviewer applications, virtual assistants, or any interactive voice experience.

## 🎯 What Changed

This project has been transformed from using pre-recorded audio files to **real-time text-to-speech** with dynamic lip sync:

### Before

- ❌ Pre-recorded MP3 audio files
- ❌ JSON timing data from Rhubarb Lip Sync
- ❌ Fixed scripts only

### After

- ✅ **Web Speech API** - browser-native text-to-speech
- ✅ **Real-time lip sync** - mouth moves as speech happens
- ✅ **Any text input** - type or use presets
- ✅ **Fully in-browser** - no backend required

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open your browser to the local dev URL (usually `http://localhost:5173`)

---

## 🎤 How to Use

1. **Select a Demo Text** - Choose from preset AI interviewer questions
2. **Or Enter Custom Text** - Type any text you want the avatar to speak
3. **Click "Speak"** - Watch the avatar speak with synchronized lip movements
4. **Stop Anytime** - Use the stop button to interrupt speech

---

## 🧠 How It Works

### Architecture

```
Text Input
    ↓
Web Speech API (SpeechSynthesisUtterance)
    ↓
Word Boundary Events (onboundary)
    ↓
Viseme Mapper (character-based)
    ↓
Three.js Morph Targets
    ↓
Animated Avatar
```

### Key Components

1. **`useSpeechTTS.js`** - Custom hook managing Web Speech API

   - Handles speech synthesis
   - Detects word boundaries in real-time
   - Maps current word to viseme

2. **`visemeMapper.js`** - Heuristic-based viseme detection

   - Maps characters to mouth shapes
   - No external phoneme libraries
   - Simple and fast

3. **`Avatar.jsx`** - 3D character with morph targets

   - Smooth transitions using `THREE.MathUtils.lerp()`
   - Real-time viseme application
   - Head tracking to look at camera

4. **`SpeechControls.jsx`** - UI controls
   - Demo text selection
   - Custom text input
   - Speech status indicator

---

## 👄 Viseme Mapping

The system uses 8 basic visemes mapped to character patterns:

| Viseme      | Mouth Shape  | Characters | Example Words    |
| ----------- | ------------ | ---------- | ---------------- |
| `viseme_PP` | Lips closed  | b, p, m    | "Box", "Map"     |
| `viseme_FF` | Teeth on lip | f, v       | "Five", "Very"   |
| `viseme_TH` | Tongue out   | th, t, d   | "Think", "Data"  |
| `viseme_kk` | Back throat  | k, g, q    | "Cat", "Go"      |
| `viseme_AA` | Open mouth   | a          | "Palm", "Father" |
| `viseme_O`  | Round mouth  | o          | "Go", "Open"     |
| `viseme_U`  | Small round  | u          | "You", "Food"    |
| `viseme_I`  | Wide smile   | e, i       | "See", "Eat"     |

---

## 🛠️ Tech Stack

- **React** - UI framework
- **React Three Fiber** - Three.js in React
- **Three.js** - 3D graphics
- **@react-three/drei** - R3F helpers
- **Web Speech API** - Browser TTS (no external dependencies)
- **GLTF** - 3D avatar format with morph targets

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Avatar.jsx           # 3D character with morph targets
│   ├── Experience.jsx       # 3D scene setup
│   ├── SpeechControls.jsx   # UI controls
│   └── SpeechControls.css   # UI styling
├── hooks/
│   └── useSpeechTTS.js      # Web Speech API hook
├── utils/
│   └── visemeMapper.js      # Text-to-viseme mapping
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

---

## 🎨 Customization

### Change Speech Settings

Edit the `speak()` call in `SpeechControls.jsx`:

```javascript
speak(text, {
  rate: 1.0, // Speed (0.1 to 10)
  pitch: 1.0, // Pitch (0 to 2)
  volume: 1.0, // Volume (0 to 1)
});
```

### Add More Demo Texts

Edit `demoTexts` in `SpeechControls.jsx`:

```javascript
const demoTexts = {
  myCustomText: "Your custom text here",
  // ... add more
};
```

### Adjust Smoothing

Edit `morphTargetSmoothing` in `Avatar.jsx`:

```javascript
const morphTargetSmoothing = 0.3; // Lower = smoother, Higher = more responsive
```

### Change Avatar Model

Replace the GLTF model in `public/models/` with your own ReadyPlayerMe avatar or any GLTF model with facial morph targets.

---

## 🌐 Browser Compatibility

Works in all modern browsers with Web Speech API support:

- ✅ Chrome/Edge (Chromium)
- ✅ Safari (macOS/iOS)
- ✅ Firefox
- ⚠️ May have different voices per browser/OS

---

## 🔊 Voice Selection

To use a specific voice:

```javascript
const voices = window.speechSynthesis.getVoices();
console.log(voices); // See available voices

speak(text, {
  voiceName: "Google US English", // Example voice name
});
```

---

## 🐛 Troubleshooting

### No sound?

- Check browser permissions
- Ensure volume is up
- Try a different browser

### Mouth not moving?

- Check browser console for errors
- Verify GLTF model has morph targets
- Test with demo texts first

### Jerky animations?

- Adjust `morphTargetSmoothing` value
- Check system performance
- Reduce browser tab count

---

## 📝 Use Cases

- 🎙️ AI Interviewers
- 🤖 Virtual Assistants
- 📚 Educational Content
- 🎮 Game Characters
- 🎭 Interactive Presentations
- 🏥 Healthcare Communication

---

## 🎯 Success Criteria

- [x] Text input (custom or preset)
- [x] Real-time speech synthesis
- [x] Synchronized lip movements
- [x] Smooth morph target transitions
- [x] No pre-recorded audio
- [x] No JSON timing data
- [x] Fully browser-based
- [x] No backend required

---

## 🚧 Limitations

- Viseme mapping is heuristic-based (not phonetically perfect)
- Browser-dependent voice quality
- No control over exact phoneme timing
- Limited to English character patterns (can be extended)

---

## 🔮 Future Enhancements

- Add more sophisticated phoneme detection
- Support for multiple languages
- Voice selection UI
- Recording/playback functionality
- More avatar customization options
- Better viseme accuracy using ML models

---

## 📄 License

Same as original project license.

---

## 🙏 Credits

- Original tutorial by [Wawa Sensei](https://github.com/wass08)
- Modified for real-time Web Speech API by request
- ReadyPlayerMe for avatar models
- Three.js and React Three Fiber communities

---

**Enjoy your talking avatar! 🎉**
