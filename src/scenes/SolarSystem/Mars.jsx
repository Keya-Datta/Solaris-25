import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Mars

const Mars = () => {
    const marsRef = useRef()  // Reference to Mars planet object
    
    // Loading planet texture 
    const [marsTexture] = useTexture([
        '/assets/mars_map.jpg', // Mars texture map
    ])

    // Set distance + speed for planet's orbit from central object [sun]
    const orbitRadius = 55 // Mars distance from the Sun
    const orbitSpeed = 0.02 // Mars speed orbit around the Sun
    
    useFrame(({ clock }) => {
        // Mars orbital movement around Sun
        marsRef.current.position.x = Math.sin(clock.getElapsedTime()*orbitSpeed)*orbitRadius // X-axis movement
        marsRef.current.position.z = Math.cos(clock.getElapsedTime()*orbitSpeed)*orbitRadius // Z-axis movement

        // Mars rotation (e.g., daily rotation)
        marsRef.current.rotation.y += 0.01 // Mars Y-axis rotation
    })

    return (
        <mesh ref={marsRef} position = {[orbitRadius, 0, 0]}>
            {/* Planet shape: radius, segments */}
            <sphereGeometry args={[1, 32, 32]} /> {/* Sphere geometry */}
            <meshPhongMaterial 
                map={marsTexture}  // Apply Mars texture
            />
        </mesh>
    )
}

export default Mars // Export Mars
