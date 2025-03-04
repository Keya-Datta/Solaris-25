import { Stars } from "@react-three/drei" // Import Stars component
import { useFrame } from "@react-three/fiber" // Animation
import { useRef } from "react" // Reference stars

const AnimatedStars = () => {
    const starsRef = useRef() // Stars component reference
    
    useFrame(() => {
        //Rotate stars on ()-axis
        starsRef.current.rotation.x += 0.0001
        starsRef.current.rotation.y += 0.0001
        starsRef.current.rotation.z += 0.0001
    })
    
    return <Stars ref={(starsRef)} /> // Render Stars component + reference
}

export default AnimatedStars // Export AnimatedStars component
