# 🎤 Transformation Complete: Real-Time Lip Sync with Web Speech API

## ✅ What Was Done

Your R3F lip sync project has been successfully transformed into a **real-time AI interviewer** with Web Speech API!

### Files Created

1. **`src/utils/visemeMapper.js`** - Maps text characters to viseme morph targets
2. **`src/hooks/useSpeechTTS.js`** - Custom hook for Web Speech API integration
3. **`src/components/SpeechControls.jsx`** - UI controls for text input and speech
4. **`src/components/SpeechControls.css`** - Styling for the controls

### Files Modified

1. **`src/components/Avatar.jsx`** - Completely rewritten for real-time viseme morphing
2. **`src/components/Experience.jsx`** - Updated to pass viseme state to Avatar
3. **`src/App.jsx`** - Integrated speech controls with Canvas

---

## 🎯 Key Features Implemented

✅ **Text-to-Speech** - Uses browser's native Web Speech API  
✅ **Real-Time Lip Sync** - Mouth moves as words are spoken  
✅ **Custom Text Input** - Type anything for avatar to speak  
✅ **Demo Presets** - 5 AI interviewer question templates  
✅ **Smooth Morphing** - Natural transitions using lerp  
✅ **Head Tracking** - Avatar looks at camera  
✅ **Animation Sync** - Switches to "Greeting" pose when speaking  
✅ **Browser-Native** - No backend or external APIs needed

---

## 🚀 How to Use

### 1. Start the Dev Server

```bash
npm run dev
```

**Already running at:** http://localhost:5174/

### 2. Interact with the Avatar

- **Select Demo Text** - Pick from 5 preset AI interviewer questions
- **Or Type Custom Text** - Enter any text in the textarea
- **Click Speak Button** - Watch the avatar talk!
- **Stop Anytime** - Use the red stop button

### 3. Try These Demo Texts

- **Greeting** - "Hello! Welcome to your interview..."
- **Question 1** - "Tell me about your React and Three.js experience..."
- **Question 2** - "How do you handle state management..."
- **Follow-up** - "Can you elaborate on the challenges..."
- **Closing** - "Thank you for your time today..."

---

## 🔧 How It Works

### Flow Diagram

```
User Types Text
    ↓
Click "Speak"
    ↓
Web Speech API (SpeechSynthesisUtterance)
    ↓
Speech Starts → Avatar switches to "Greeting" animation
    ↓
Word Boundary Events (every word spoken)
    ↓
visemeMapper.js analyzes word characters
    ↓
Returns viseme name (e.g., "viseme_PP")
    ↓
Avatar.jsx applies morph target
    ↓
useFrame() smoothly lerps between visemes
    ↓
Result: Synchronized mouth movement!
```

### Technical Details

1. **Speech Synthesis**

   - `useSpeechTTS` hook wraps Web Speech API
   - Listens to `onboundary` events for word detection
   - Updates `currentViseme` state in real-time

2. **Viseme Mapping**

   - Heuristic character analysis (no complex phoneme library)
   - Maps patterns like: b/p/m → "viseme_PP" (lips closed)
   - Fast and lightweight

3. **Morph Target Animation**

   - Every frame resets all visemes toward 0
   - Smoothly lerps current viseme toward 1
   - Result: Natural mouth movements

4. **Animation Sync**
   - `isSpeaking` state triggers "Greeting" body animation
   - Returns to "Idle" when speech ends

---

## 🎨 Customization Options

### Change Speech Speed/Pitch

In [SpeechControls.jsx](src/components/SpeechControls.jsx):

```javascript
speak(text, {
  rate: 1.2, // Faster
  pitch: 1.1, // Higher pitch
});
```

### Adjust Lip Sync Smoothness

In [Avatar.jsx](src/components/Avatar.jsx):

```javascript
const morphTargetSmoothing = 0.5; // 0.1 = very smooth, 0.9 = snappy
```

### Add More Demo Texts

In [SpeechControls.jsx](src/components/SpeechControls.jsx):

```javascript
const demoTexts = {
  myNewText: "Your custom interviewer question here",
  // ...
};
```

### Use Different Voice

```javascript
const voices = window.speechSynthesis.getVoices();
console.log(voices); // See all available voices

speak(text, { voiceName: "Google UK English Female" });
```

---

## 📊 Viseme Mapping Reference

| Characters | Viseme    | Mouth Shape    | Examples        |
| ---------- | --------- | -------------- | --------------- |
| b, p, m    | viseme_PP | Lips together  | "box", "map"    |
| f, v       | viseme_FF | Teeth on lip   | "five", "very"  |
| th, t, d   | viseme_TH | Tongue visible | "think", "data" |
| k, g, q    | viseme_kk | Back of throat | "cat", "go"     |
| a          | viseme_AA | Wide open      | "father"        |
| o          | viseme_O  | Round          | "go"            |
| u          | viseme_U  | Small round    | "you"           |
| e, i       | viseme_I  | Wide smile     | "see"           |

---

## 🐛 Troubleshooting

### Avatar not speaking?

- Check browser console for errors
- Ensure Web Speech API is supported (try Chrome/Edge)
- Check browser permissions for audio

### Mouth not moving?

- Verify demo text is selected
- Check that GLTF model has morph targets
- Look for console errors

### Jerky animations?

- Reduce `morphTargetSmoothing` value (0.2 is smoother)
- Close other heavy browser tabs
- Check system performance

### No viseme changes?

- Ensure words have recognizable characters
- Check console logs: "Speaking word: ... -> viseme: ..."
- Test with simple words like "hello"

---

## 🎯 Comparison: Before vs After

| Feature        | Before         | After            |
| -------------- | -------------- | ---------------- |
| Audio Source   | MP3 files      | Web Speech API   |
| Timing Data    | JSON (Rhubarb) | Real-time events |
| Text Input     | Fixed scripts  | Any text         |
| Lip Sync       | Pre-generated  | Dynamic          |
| Backend Needed | No             | No               |
| Flexibility    | Low            | High             |

---

## 📱 Browser Support

| Browser     | Status       | Notes                    |
| ----------- | ------------ | ------------------------ |
| Chrome/Edge | ✅ Excellent | Best quality voices      |
| Safari      | ✅ Good      | macOS/iOS native voices  |
| Firefox     | ✅ Good      | May have fewer voices    |
| Mobile      | ✅ Works     | Device-dependent quality |

---

## 🚀 Next Steps

### For AI Interviewer Use Case:

1. **Add Question Logic** - Create interview flow
2. **User Response Recording** - Capture audio/text responses
3. **Scoring System** - Evaluate answers
4. **Multiple Characters** - Different interviewer avatars
5. **Background Scenes** - Office/conference room environments

### For General Improvement:

1. **Better Phoneme Detection** - Use pronunciation dictionaries
2. **Multi-Language Support** - Extend viseme mapper
3. **Voice Selection UI** - Let users pick voices
4. **Emotion Support** - Add facial expressions
5. **Co-Speech Gestures** - Hand movements while talking

---

## 📚 Documentation

- **Full README**: [README_REALTIME.md](README_REALTIME.md)
- **Original Tutorial**: [YouTube](https://youtu.be/egQFAeu6Ihw)
- **Web Speech API**: [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

---

## ✨ Success!

Your project now has:

- ✅ Real-time text-to-speech
- ✅ Dynamic lip synchronization
- ✅ No pre-recorded files needed
- ✅ Perfect for AI interviewer applications

**Test it now at:** http://localhost:5174/

---

## 🤝 Need Help?

If you encounter issues:

1. Check browser console for errors
2. Review the troubleshooting section
3. Verify all files were created correctly
4. Test with simple demo texts first

**Have fun with your talking avatar! 🎉**
