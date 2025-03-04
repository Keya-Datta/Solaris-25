import AnimatedStars from "./scenes/SolarSystem/AnimatedStars" // AnimatedStars
import Sun from "./scenes/SolarSystem/Sun" // Import Sun

const MainContainer = () => {
  const scaleFactor = 1.25 // Scaling testing best visualisation

  return (
    <>
      <color attach="background" args={["black"]} /> {/* background colour = black */}
      <AnimatedStars /> {/* Render AnimatedStars */}

      {/* Grid Helper 
       <gridHelper args={[50, 100]} position={[0, 0, 0]} /> */}

      {/* Apply scale to entire scene */}
      <group scale={[scaleFactor, scaleFactor, scaleFactor]}>
        <Sun /> {/* Render Sun component */}
        <ambientLight intensity={2} /> {/* Ambient light */}
      </group>
    </>
  )
}

export default MainContainer // Export MainContainer


