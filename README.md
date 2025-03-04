# Solaris
Solaris is an interactive 3D visualisation of our solar system. It uses React, Three.js, and various associated libraries to create an immersive experience that lets users explore the solar system with realistic textures and animated celestial bodies.

## Features

- Animated Stars: The background stars move, adding depth to the scene.
- Solar System Model: Includes the Sun and planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune) in orbit around the Sun.
- Interactive Camera: Control the view with `OrbitControls` to navigate around the scene.
- Ambient Lighting: The scene is lit using ambient light, with additional lights applied to the planets and stars.
- Audio: A background music track is played on a loop for an immersive experience.

## Installation
### Prerequisites

Ensure you have the following software installed:

- Node.js: [Download here](https://nodejs.org/)
- npm (Node package manager) comes with Node.js, so you don’t need to install it separately.

### Steps

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/solaris.git
   ```
   
2. Navigate into the project directory:
   ```bash
   cd solaris
   ```
   
3. Install dependencies:
   ```bash
   npm install
   ```
   
4. Start the development server:
   ```bash
   npm start
   ```
   
## Usage

- Once you launch the application, you’ll be able to see an animated 3D scene of the solar system.
- Use your mouse or trackpad to rotate the view and explore the planets.
- The Sun is at the centre; all planets orbit it with realistic speeds and textures.

## Technologies Used

- React: JavaScript library for building user interfaces.
- Three.js: A 3D graphics library that renders the solar system.
- React Three Fiber: A React renderer for Three.js, used for easier integration between React and 3D objects.
- use-sound: A hook for managing sound playback in React.
- React-Three-Drei: A library with useful helpers and components for Three.js in React.
- CSS: For basic styling.

