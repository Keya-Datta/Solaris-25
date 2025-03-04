import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Venus

const Venus = () => {
    const venusRef = useRef()  // Reference for Venus planet object
    
    // Loading planet texture 
    const [venusTexture, venusAtmosphere] = useTexture([
        '/assets/venus_map.jpg', // Venus texture map
        '/assets/venus_atmosphere.jpg' // Venus atmosphere texture
    ])

    // Set distance + speed for planet's orbit from central object [sun]
    const orbitRadius = 35  // Distance of Venus from the Sun
    const orbitSpeed = 0.04 // Speed of Venus's orbit
    
    useFrame(({ clock }) => {
        // Planet's orbital movement around the Sun
        venusRef.current.position.x = Math.sin(clock.getElapsedTime()*orbitSpeed)*orbitRadius // X-axis movement
        venusRef.current.position.z = Math.cos(clock.getElapsedTime()*orbitSpeed)*orbitRadius // Z-axis movement

        // Planet's daily rotation)
        venusRef.current.rotation.y += 0.003 // Venus Y-axis rotation
    })

    return (
        <mesh ref={venusRef} position = {[orbitRadius, 0, 0]}>
            {/* Planet shape: radius, segments */}
            <sphereGeometry args={[0.5, 32, 32]} /> {/* Sphere geometry */}
            <meshPhongMaterial 
                map={venusTexture}  // Apply Venus texture
                atmosphere={venusAtmosphere} // Apply Venus atmosphere texture
            />
        </mesh>
    )
}

export default Venus // Export Venus
