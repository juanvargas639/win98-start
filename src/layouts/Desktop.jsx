// src/layouts/Desktop.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import Taskbar from "../components/taskbar/Taskbar";
import LoginWindow from "../components/login/LoginWindow";

const Desktop = () => {
  const { user } = useAuth();

  return (
    <div className="w-screen h-screen bg-pink-400 relative overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-[url('/assets/wallpaper.png')] bg-cover bg-center" />

      {/* Si no hay usuario → login */}
      {!user ? (
        <LoginWindow />
      ) : (
        <>
          {/* Escritorio (ventanas futuras irían aquí) */}

          {/* Barra de tareas solo si está logueado */}
          <Taskbar />
        </>
      )}
    </div>
  );
};

export default Desktop;
