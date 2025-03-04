import { useRef } from "react" // Reference Saturn
import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import * as THREE from "three" // THREE utilities

const Saturn = () => {
    const saturnRef = useRef() // Saturn reference

    // Loading planet/ring/transparency texture
    const [saturnTexture, saturnRingTexture, saturnRingTransparent] = useTexture([
        '/assets/saturn_map.jpg',       // Saturn surface texture
        '/assets/saturn_loop.jpg',      // Ring texture
        '/assets/saturn_transparent.jpg', // Rings transparency map
    ])

    // Set distance + speed for planet's orbit from Sun
    const orbitRadius = 95 // Saturn distance from the Sun
    const orbitSpeed = 0.01 // Saturn speed of orbit

    useFrame(({ clock }) => {
        if (saturnRef.current) {
            // Saturn’s orbital movement around Sun
            saturnRef.current.position.x = Math.sin(clock.getElapsedTime() * orbitSpeed) * orbitRadius // X-axis movement
            saturnRef.current.position.z = Math.cos(clock.getElapsedTime() * orbitSpeed) * orbitRadius // Z-axis movement
            saturnRef.current.rotation.y += 0.02 // Saturn Y-axis rotation
        }
    })

    return (
        <group ref={saturnRef}>
            {/* Saturn planet with texture */}
            <mesh>
                <sphereGeometry args={[1.25, 32, 32]} /> {/* Sphere geometry */}
                <meshPhongMaterial 
                    map={saturnTexture} // Apply Saturn texture
                    shininess={30} // Adds some reflectivity to Saturn
                    specular={new THREE.Color(0xaaaaaa)} // Light reflection effect
                />
            </mesh>

            {/* Saturn's rings texture + transparency texture */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.75, 3.5, 64]} /> {/* Ring geometry */}
                <meshPhongMaterial 
                    map={saturnRingTexture} // Apply Saturn ring texture
                    alphaMap={saturnRingTransparent} // Apply transparency texture for rings
                    transparent={true} // Enable transparency for rings
                    opacity={1} // Set opacity of rings
                    depthWrite={false} // Avoid depth writing for transparent rings
                    shininess={100} // Reflectivity of the rings
                    specular={new THREE.Color(0x888888)} // Light reflection effect on rings
                    side={THREE.DoubleSide} // Make the rings visible from both sides
                />
            </mesh>
        </group>
    )
}

export default Saturn // Export Saturn
