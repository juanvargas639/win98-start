// src/components/taskbar/StartButton.jsx
import React from "react";

const StartButton = () => {
  return (
    <button className="flex items-center gap-2 bg-win98-gray border border-black px-3 py-1 text-sm shadow-[inset_-2px_-2px_0_#808080,inset_2px_2px_0_#fff] hover:brightness-95">
      <img
        src="/assets/icons/windows.png"
        alt="win"
        className="w-4 h-4"
      />
      Inicio
    </button>
  );
};

export default StartButton;
