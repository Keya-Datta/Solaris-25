import { useGLTF } from "@react-three/drei" // Loading GLTF model
import { useFrame } from "@react-three/fiber" // Animation
import { useRef, useMemo } from "react" // Reference ISS + memoisation

const ISS = ({ earthPosition }) => {
    const issRef = useRef() // ISS Reference 
    const memoisedISS = useMemo(() => {
        return useGLTF('/ISSModel/ISS_stationary.gltf') // Load ISS model using GLTF loader
    }, [])

    const issOrbitRadius = 0.90  // Orbit radius (distance of ISS from Earth)
    const orbitSpeed = 0.05  // ISS’s orbital speed around Earth

    const scale = 0.0020  // Set the scale of the ISS

    useFrame(({ clock }) => {
        if (earthPosition) {
            // ISS’s orbital movement around Earth
            issRef.current.position.x = earthPosition.x + Math.sin(clock.getElapsedTime() * orbitSpeed) * issOrbitRadius // X-axis movement
            issRef.current.position.z = earthPosition.z + Math.cos(clock.getElapsedTime() * orbitSpeed) * issOrbitRadius // Z-axis movement
        }
    })

    return (
        <mesh ref={issRef}>
            <primitive ref={issRef} object={memoisedISS.scene} scale={scale} /> {/* Render ISS model with scale */}
        </mesh>
    )
}

export default ISS // Export ISS


