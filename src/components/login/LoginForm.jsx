import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import avatar from "../../assets/avatar.png";

const LoginForm = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("angelica4398"); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "angelica4398" && password === "chance6708") {
      setError("");
      login(username);
    } else {
      setError("Nombre de usuario o contraseña incorrectos.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-sm">
      {/* Avatar + título */}
      <div className="flex flex-col items-center">
        <img
          src={avatar}
          alt="avatar"
          className="w-16 h-16 pixelated mb-2"
        />
        <span className="text-win98">Angélica Torres</span>
      </div>

      {/* Usuario */}
      <div>
        <label className="block mb-1">Nombre de usuario:</label>
        <input
          type="text"
          value={username}
          readOnly
          className="input-win98"
        />
      </div>

      {/* Contraseña */}
      <div>
        <label className="block mb-1">Contraseña:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-win98"
        />
      </div>

      {/* Mensaje de error */}
      {error && (
        <div className="mt-2 p-2 bg-white border border-black text-red-600 text-xs font-sans shadow-[inset_2px_2px_0_#808080,inset_-2px_-2px_0_#fff]">
          {error}
        </div>
      )}

      {/* Botones estilo Win98 */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="submit"
          className="btn-win98 px-5"
        >
          OK
        </button>
        <button
          type="button"
          className="btn-win98 px-5"
          onClick={() => setPassword("")}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
