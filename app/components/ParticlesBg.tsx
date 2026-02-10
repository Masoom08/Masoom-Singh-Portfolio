"use client";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

export default function ParticlesBg() {
  const init = async (engine: Engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      init={init}
      options={{
        fullScreen: {
          enable: true,
          zIndex: 0,
        },
        background: {
          color: { value: "#000000" },
        },
        particles: {
          number: { value: 50 },
          shape: {
            type: "square",
          },
          square: {
            radius: 5, 
          },
          rotate: {
            value: 45,
          },    
          

          color: { value: ["#ffffff", "#00e5ff", "#7c4dff", "#ff9100", "#00e676"] },
          size: { value: {min: 5, max: 10} },
          opacity: { value: 0.8 },
          move: { enable: true, speed: 0.5 },
        },
      }}
    />
  );
}
