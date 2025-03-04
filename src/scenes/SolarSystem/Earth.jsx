import { useTexture } from "@react-three/drei" // Loading textures
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference Earth
import Moon from "./Moon" // Import Moon
import ISS from "./ISS" // Import ISS

const Earth = ({ displacementScale }) => {
    const earthRef = useRef()  // Reference to Earth planet object

    // Loading textures for Earth (Day, Normal, Specular, Displacement)
    const [earthTexture, earthNormalMap, earthSpecularMap, earthDisplacementMap] = useTexture([
        '/assets/earth_day.jpg', 
        '/assets/earth_normal.jpg', 
        '/assets/earth_specular.jpg', 
        '/assets/earth_displacement.jpg', 
    ])

    // Set Earth orbital radius from the Sun + orbital speed
    const orbitRadius = 45  // Distance from Sun to Earth
    const orbitSpeed = 0.03  // Speed of Earth's orbit around the Sun

    useFrame(({ clock }) => {
        // Earth orbital movement around Sun
        const earthX = Math.sin(clock.getElapsedTime() * orbitSpeed) * orbitRadius // X-axis movement
        const earthZ = Math.cos(clock.getElapsedTime() * orbitSpeed) * orbitRadius // Z-axis movement

        // Update Earth position
        if (earthRef.current) {
            earthRef.current.position.x = earthX
            earthRef.current.position.z = earthZ

            // Earth rotation (axis rotation)
            earthRef.current.rotation.y += 0.01 // Earth Y-axis rotation
        }
    })

    return (
        <group>
            <mesh receiveShadow ref={earthRef} position={[orbitRadius, 0, 0]}>
                {/* Radius, X-Axis, Y-Axis */}
                <sphereGeometry args={[0.75, 32, 32]} /> {/* Sphere geometry */}
                <meshPhongMaterial
                    map={earthTexture} // Apply Earth texture
                    normalMap={earthNormalMap} // Apply Earth normal map
                    specularMap={earthSpecularMap} // Apply Earth specular map
                    shininess={1000} // Set shininess of Earth surface
                    displacementMap={earthDisplacementMap} // Apply Earth displacement map
                    displacementScale={displacementScale} // Displacement scale for the surface
                />
            </mesh>

            {/* Children of Earth [Moon + ISS] */}
            <Moon earthPosition={earthRef.current?.position} /> {/* Render Moon */}
            <ISS earthPosition={earthRef.current?.position} /> {/* Render ISS */}
        </group>
    )
}

export default Earth // Export Earth
