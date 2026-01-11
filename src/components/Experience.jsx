import { Environment, OrbitControls, useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Avatar } from "./Avatar";

export const Experience = ({ currentViseme, isSpeaking, modelPath }) => {
  const texture = useTexture("textures/youtubeBackground.jpg");
  const viewport = useThree((state) => state.viewport);

  return (
    <>
      <OrbitControls />
      <Avatar
        key={modelPath}
        position={[0, -3, 5]}
        scale={2}
        currentViseme={currentViseme}
        isSpeaking={isSpeaking}
        headFollow={true}
        modelPath={modelPath}
      />
      <Environment preset="sunset" />
      <mesh position={[0, 0, -1]}>
        <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </>
  );
};
