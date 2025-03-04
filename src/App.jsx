import React, { useEffect } from 'react'  // Import React explicitly
import { Canvas } from "@react-three/fiber" // Canvas component
import { OrbitControls } from "@react-three/drei" // OrbitControls for camera control
import useSound from "use-sound"  // Use-sound hook for handling audio

import MainContainer from "./MainContainer" // Import MainContainer 

function App() {
  const [play, { stop }] = useSound("/assets/background.mp3", { loop: true }) // Load + loop background music

  useEffect(() => {
    play()  // Start playing audio when component mounts

    return () => stop()  // Stop audio when component unmounts
  }, [play, stop])  // Depend on play + stop functions to restart/stop audio

  return (
    <div>
      <Canvas
        shadows
        camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 50, 50] }} // Camera properties
        style={{ width: "100vw", height: "100vh" }} // Full width + height
      >
        <OrbitControls />  {/* Enable orbit controls in canvas*/}
        <MainContainer />  {/* Render MainContainer component */}
      </Canvas>
    </div>
  )
}

export default App // Export App component

