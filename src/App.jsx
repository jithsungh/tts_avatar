import { Canvas } from "@react-three/fiber";
import { Experience } from "./components/Experience";
import { SpeechControls } from "./components/SpeechControls";
import { useSpeechTTS } from "./hooks/useSpeechTTS";

function App() {
  const { speak, stop, isSpeaking, currentViseme } = useSpeechTTS();

  return (
    <>
      <SpeechControls speak={speak} stop={stop} isSpeaking={isSpeaking} />
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 42 }}>
        <color attach="background" args={["#ececec"]} />
        <Experience currentViseme={currentViseme} isSpeaking={isSpeaking} />
      </Canvas>
    </>
  );
}

export default App;
