// src/components/taskbar/Taskbar.jsx
import React from "react";
import StartButton from "./StartButton";
import Clock from "./Clock";

const Taskbar = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full h-10 bg-win98-gray flex items-center justify-between border-t border-black shadow-inner">
      {/* Botón Inicio */}
      <div className="ml-2">
        <StartButton />
      </div>

      {/* Reloj */}
      <div className="mr-3">
        <Clock />
      </div>
    </div>
  );
};

export default Taskbar;
