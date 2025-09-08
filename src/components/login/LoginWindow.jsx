// src/components/login/LoginWindow.jsx
import React from "react";
import LoginForm from "./LoginForm";

const LoginWindow = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
      <div className="window-win98 w-96">
        {/* Header estilo Win98 */}
        <div className="titlebar-win98">
          <span className="text-sm">Iniciar sesión</span>
          <div className="flex gap-1">
            {/* Minimizar */}
            <button className="w-4 h-4 btn-win98 text-black flex items-center justify-center text-[10px] leading-none">
              _
            </button>
            {/* Ayuda */}
            <button className="w-4 h-4 btn-win98 flex text-black items-center justify-center text-[10px] leading-none">
              ?
            </button>
            {/* Cerrar */}
            <button className="w-4 h-4 btn-win98 bg-red-600 text-black flex items-center justify-center text-[10px] leading-none">
              x
            </button>
          </div>
        </div>


        {/* Contenido */}
        <div className="p-4">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};


export default LoginWindow;
