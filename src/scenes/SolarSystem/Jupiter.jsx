import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Jupiter

const Jupiter = () => {
    const jupiterRef = useRef()  // Jupiter reference
    
    // Loading planet texture 
    const [jupiterTexture] = useTexture([
        '/assets/jupiter_map.jpg', // Jupiter texture map
    ])

    // Set distance + speed for planet's orbit from sun
    const orbitRadius = 75 // Jupiter distance from the Sun
    const orbitSpeed = 0.015 // Jupiter orbit speed around the Sun
    
    useFrame(({ clock }) => {
        // Planet's orbital movement around Sun
        jupiterRef.current.position.x = Math.sin(clock.getElapsedTime()*orbitSpeed)*orbitRadius // X-axis movement
        jupiterRef.current.position.z = Math.cos(clock.getElapsedTime()*orbitSpeed)*orbitRadius // Z-axis movement

        // Planet's daily rotation
        jupiterRef.current.rotation.y += 0.02 // Jupiter Y-axis rotation
    })

    return (
        <mesh ref={jupiterRef} position = {[orbitRadius, 0, 0]}>
            {/* Planet shape: radius, segments */}
            <sphereGeometry args={[1.5, 32, 32]} /> {/* Sphere geometry */}
            <meshPhongMaterial 
                map={jupiterTexture}  // Apply Jupiter texture
            />
        </mesh>
    )
}

export default Jupiter // Export Jupiter
