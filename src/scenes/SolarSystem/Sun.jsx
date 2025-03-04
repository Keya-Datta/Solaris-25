import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference the sun
import * as THREE from "three" // 3D utilities
// Import planet components
import Mercury from "./Mercury" 
import Venus from "./Venus" 
import Earth from "./Earth" 
import Mars from "./Mars" 
import Jupiter from "./Jupiter" 
import Saturn from "./Saturn" 
import Uranus from "./Uranus" 
import Neptune from "./Neptune" 

const Sun = () => {
  const sunRef = useRef() // Sun reference

  // Use texture + Load
  const [sunTexture] = useTexture(['/assets/sun_map.jpg'])

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001 // Sun Y-axis rotation
    }
  })

  return (
    <>
      <group>
        {/* The Sun Geometry */}
        <mesh ref={sunRef} position={[0, 0, 0]}>
          <sphereGeometry args={[15, 32, 32]} /> {/* sphere geometry */}
          {/* Sun emissive glow */}
          <meshStandardMaterial
            map={sunTexture} // Apply texture
            emissive="yellow" // Emissive colour = yellow for a glowing effect
            emissiveIntensity={0.3} // Glow intensity
          />
        </mesh>
        {/* Render planet components */}
        <Mercury /> 
        <Venus /> 
        <Earth displacementScale={0.0225} /> {/* Earth map displacement variable */}
        <Mars /> 
        <Jupiter /> 
        <Saturn /> 
        <Uranus /> 
        <Neptune />
      </group>

      {/* Sun's Light Source (point light) */}
      <pointLight
        position={[0, 0, 0]} // Light source position variable
        intensity={2} // Light intensity variable
        color="yellow" // Light colour 
        distance={50} // Light fade distance vaiable
        decay={2} // Light decay variable
      />
    </>
  )
}

export default Sun // Export The Sun 


