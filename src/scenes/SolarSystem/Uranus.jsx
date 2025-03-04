import { useRef } from "react" // Reference Uranus
import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import * as THREE from "three" // THREE utilities

const Uranus = () => {
    const uranusRef = useRef() // Uranus reference

    // Loading planet/ring texture
    const [uranusTexture, uranusRingTexture, uranusRingTransparent] = useTexture([
        '/assets/uranus_map.jpg',         // Uranus surface texture
        '/assets/uranus_loop.jpg',        // Ring texture
        '/assets/uranus_transparent.jpg'   // Ring transparency texture
    ])

    // Uranus distance + speed orbit from the Sun
    const orbitRadius = 115 // Distance of Uranus from the Sun
    const orbitSpeed = 0.008 // Speed of Uranus’s orbit around the Sun

    useFrame(({ clock }) => {
        if (uranusRef.current) {
            // Uranus orbital movement around Sun
            uranusRef.current.position.x = Math.sin(clock.getElapsedTime() * orbitSpeed) * orbitRadius // X-axis movement
            uranusRef.current.position.z = Math.cos(clock.getElapsedTime() * orbitSpeed) * orbitRadius // Z-axis movement
            // Uranus rotation
            uranusRef.current.rotation.y += 0.02 // Uranus Y-axis rotation
        }
    })

    return (
        <group ref={uranusRef}>
            {/* Uranus planet */}
            <mesh>
                <sphereGeometry args={[1.25, 32, 32]} /> {/* Sphere geometry */}
                <meshPhongMaterial 
                    map={uranusTexture} // Apply Uranus surface texture
                    shininess={30} // Uranus reflectivity
                    specular={new THREE.Color(0xaaaaaa)} // Uranus Light reflection
                />
            </mesh>

            {/* Uranus Rings on Y-Z axis */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
                <ringGeometry args={[1.5, 3, 64]} /> {/* Ring geometry */}
                <meshPhongMaterial 
                    map={uranusRingTexture} // Apply ring texture
                    alphaMap={uranusRingTransparent} // Apply ring transparency texture 
                    transparent={true} // Enable ring transparency
                    opacity={1} // Set ring opacity 
                    depthWrite={false} // Avoid depth writing for transparent rings
                    shininess={100} // Ring reflectivity 
                    specular={new THREE.Color(0x888888)} // Ring light reflection 
                    side={THREE.DoubleSide} // Rings visible from both sides
                />
            </mesh>
        </group>
    )
}

export default Uranus // Export Uranus
