import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { Experience } from "./components/Experience";
import { SpeechControls } from "./components/SpeechControls";
import { useSpeechTTS } from "./hooks/useSpeechTTS";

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

function App() {
  const {
    speak,
    stop,
    isSpeaking,
    currentViseme,
    availableVoices,
    selectedVoice,
    setSelectedVoice,
  } = useSpeechTTS();

  const [selectedModel, setSelectedModel] = useState(avatarModels[0]);

  return (
    <>
      <SpeechControls
        speak={speak}
        stop={stop}
        isSpeaking={isSpeaking}
        availableVoices={availableVoices}
        selectedVoice={selectedVoice}
        setSelectedVoice={setSelectedVoice}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
      />
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 42 }}>
        <color attach="background" args={["#ececec"]} />
        <Experience
          currentViseme={currentViseme}
          isSpeaking={isSpeaking}
          modelPath={selectedModel.path}
        />
      </Canvas>
    </>
  );
}

export default App;
