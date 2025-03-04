import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Moon

const Moon = ({ earthPosition }) => {
    const moonRef = useRef()  // Reference Moon 
    const [moonTexture] = useTexture(['/assets/moon_map.jpg'])  // Moon texture

    const moonOrbitRadius = 2.5  // Distance Moon from Earth 
    const orbitSpeed = 0.1  // Speed of Moon orbit around Earth

    useFrame(({ clock }) => {
        if (earthPosition) {
            // Moon orbital movement around Earth
            moonRef.current.position.x = earthPosition.x + Math.sin(clock.getElapsedTime() * orbitSpeed) * moonOrbitRadius // X-axis movement
            moonRef.current.position.z = earthPosition.z + Math.cos(clock.getElapsedTime() * orbitSpeed) * moonOrbitRadius // Z-axis movement

            // Moon rotation (axis rotation)
            moonRef.current.rotation.y += 0.01 // Moon Y-axis rotation
        }
    })

    return (
        <mesh ref={moonRef} position={[moonOrbitRadius, 0, 0]}>
            <sphereGeometry args={[0.15, 32, 32]} /> {/* Moon geometry */}
            <meshPhongMaterial map={moonTexture} /> {/* Apply Moon texture */}
        </mesh>
    )
}

export default Moon // Export Moon
