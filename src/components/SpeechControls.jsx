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

export function SpeechControls({ speak, stop, isSpeaking }) {
  const [customText, setCustomText] = useState("");
  const [selectedDemo, setSelectedDemo] = useState("greeting");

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

  return (
    <div className="speech-controls">
      <div className="controls-panel">
        <h2>🎤 AI Interviewer - Speech Controls</h2>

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
