import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Neptune

const Neptune = () => {
    const neptuneRef = useRef()  // Neptune reference
    
    // Loading planet texture 
    const [neptuneTexture] = useTexture([
        '/assets/neptune_map.jpg', // Neptune texture map
    ])

    // Set distance + speed for planet's orbit from central object [sun]
    const orbitRadius = 135 // Neptune distance from the Sun
    const orbitSpeed = 0.006 // Neptune orbit speed around the Sun
    
    useFrame(({ clock }) => {
        // Planet's orbital movement around Sun
        neptuneRef.current.position.x = Math.sin(clock.getElapsedTime()*orbitSpeed)*orbitRadius // X-axis movement
        neptuneRef.current.position.z = Math.cos(clock.getElapsedTime()*orbitSpeed)*orbitRadius // Z-axis movement

        // Planet's daily rotation)
        neptuneRef.current.rotation.y += 0.02 // Neptune Y-axis rotation
    })

    return (
        <mesh ref={neptuneRef} position = {[orbitRadius, 0, 0]}>
            {/* Planet shape: radius, segments */}
            <sphereGeometry args={[1.25, 32, 32]} /> {/* Sphere geometry */}
            <meshPhongMaterial 
                map={neptuneTexture}  // Apply Neptune texture
            />
        </mesh>
    )
}

export default Neptune // Export Neptune
