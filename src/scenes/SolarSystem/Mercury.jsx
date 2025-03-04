import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Mercury

const Mercury = () => {
    const mercuryRef = useRef()  // Mercury Reference
    
    // Use texture + Load
    const [mercuryTexture] = useTexture([
        '/assets/mercury_map.jpg',
    ])

    // Set distance + speed for planet's orbit from Sun
    const orbitRadius = 25  // Distance of Mercury from the Sun
    const orbitSpeed = 0.05 // Speed of Mercury's orbit
    
    useFrame(({ clock }) => {
        // Orbital movement around the Sun
        mercuryRef.current.position.x = Math.sin(clock.getElapsedTime()*orbitSpeed)*orbitRadius // X-axis movement
        mercuryRef.current.position.z = Math.cos(clock.getElapsedTime()*orbitSpeed)*orbitRadius // Z-axis movement

        // Planet's daily rotation
        mercuryRef.current.rotation.y += 0.004 // Mercury Y-axis rotation
    })

    return (
        <mesh ref={mercuryRef} position = {[orbitRadius, 0, 0]}>
            {/* Planet shape: radius, segments */}
            <sphereGeometry args={[0.25, 32, 32]} /> {/* sphere geometry */}
            <meshPhongMaterial 
                map={mercuryTexture}  // Apply Mercury texture
            />
        </mesh>
    )
}

export default Mercury // Export Mercury


