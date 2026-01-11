import { useState } from "react";
import "./SpeechControls.css";

// Preset demo texts for AI interviewer simulation
const demoTexts = {
  greeting:
    "Hello! Welcome to your interview. I'm your AI interviewer today. Please take a moment to introduce yourself.",
  question1:
    "Tell me about your experience with React and Three.js. What projects have you worked on?",
  question2:
    "How do you handle state management in large-scale applications? What are your preferred tools?",
  followup:
    "That's interesting. Can you elaborate on the challenges you faced and how you overcame them?",
  closing:
    "Thank you for your time today. We'll be in touch soon. Have a great day!",
};

// Available avatar models
const avatarModels = [
  {
    id: "female",
    name: "Female Avatar",
    path: "/models/3d24d93d-111f-4693-b6a3-6b556f1ae730 (1).glb",
  },
  {
    id: "male",
    name: "Male Avatar",
    path: "/models/646d9dcdc8a5f5bddbfac913.glb",
  },
];

export function SpeechControls({
  speak,
  stop,
  isSpeaking,
  availableVoices,
  selectedVoice,
  setSelectedVoice,
  selectedModel,
  setSelectedModel,
}) {
  const [customText, setCustomText] = useState("");
  const [selectedDemo, setSelectedDemo] = useState("greeting");

  // Get categorized voices
  const maleVoices = availableVoices.filter((v) => v.gender === "male");
  const femaleVoices = availableVoices.filter((v) => v.gender === "female");
  const otherVoices = availableVoices.filter((v) => v.gender === "unknown");

  const handleSpeakDemo = () => {
    const text = demoTexts[selectedDemo];
    if (text) {
      speak(text, { rate: 1.0, pitch: 1.0 });
    }
  };

  const handleSpeakCustom = () => {
    if (customText.trim()) {
      speak(customText, { rate: 1.0, pitch: 1.0 });
    }
  };

  const handleVoiceChange = (e) => {
    const voiceData = availableVoices.find(
      (v) => v.voice.name === e.target.value
    );
    if (voiceData) {
      setSelectedVoice(voiceData);
    }
  };

  const handleModelChange = (e) => {
    const model = avatarModels.find((m) => m.id === e.target.value);
    if (model) {
      setSelectedModel(model);
    }
  };

  return (
    <div className="speech-controls">
      <div className="controls-panel">
        <h2>🎤 AI Interviewer - Speech Controls</h2>

        {/* Avatar Model Selection */}
        <div className="control-group">
          <label>👤 Select Avatar Model:</label>
          <select
            value={selectedModel?.id || "female"}
            onChange={handleModelChange}
            disabled={isSpeaking}
          >
            {avatarModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </select>
        </div>

        {/* Voice Selection */}
        <div className="control-group">
          <label>🎙️ Select Voice:</label>
          <select
            value={selectedVoice?.voice.name || ""}
            onChange={handleVoiceChange}
            disabled={isSpeaking || availableVoices.length === 0}
          >
            {femaleVoices.length > 0 && (
              <optgroup label="👩 Female Voices">
                {femaleVoices.map((v) => (
                  <option key={v.voice.name} value={v.voice.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </optgroup>
            )}
            {maleVoices.length > 0 && (
              <optgroup label="👨 Male Voices">
                {maleVoices.map((v) => (
                  <option key={v.voice.name} value={v.voice.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </optgroup>
            )}
            {otherVoices.length > 0 && (
              <optgroup label="🔊 Other Voices">
                {otherVoices.map((v) => (
                  <option key={v.voice.name} value={v.voice.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </optgroup>
            )}
          </select>
          {availableVoices.length === 0 && (
            <small style={{ color: "#666" }}>Loading voices...</small>
          )}
        </div>

        {/* Demo Text Selection */}
        <div className="control-group">
          <label>Select Demo Text:</label>
          <select
            value={selectedDemo}
            onChange={(e) => setSelectedDemo(e.target.value)}
            disabled={isSpeaking}
          >
            <option value="greeting">Greeting</option>
            <option value="question1">Question 1 (React/Three.js)</option>
            <option value="question2">Question 2 (State Management)</option>
            <option value="followup">Follow-up</option>
            <option value="closing">Closing</option>
          </select>
          <button
            onClick={handleSpeakDemo}
            disabled={isSpeaking}
            className="btn-primary"
          >
            Speak Demo Text
          </button>
        </div>

        {/* Demo Text Preview */}
        <div className="text-preview">
          <small>{demoTexts[selectedDemo]}</small>
        </div>

        {/* Custom Text Input */}
        <div className="control-group">
          <label>Or Enter Custom Text:</label>
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Type any text for the avatar to speak..."
            rows="3"
            disabled={isSpeaking}
          />
          <button
            onClick={handleSpeakCustom}
            disabled={isSpeaking || !customText.trim()}
            className="btn-secondary"
          >
            Speak Custom Text
          </button>
        </div>

        {/* Stop Button */}
        {isSpeaking && (
          <div className="control-group">
            <button onClick={stop} className="btn-stop">
              ⏹ Stop Speaking
            </button>
          </div>
        )}

        {/* Status Indicator */}
        <div className="status">
          Status: {isSpeaking ? "🟢 Speaking..." : "⚪ Idle"}
        </div>
      </div>
    </div>
  );
}
