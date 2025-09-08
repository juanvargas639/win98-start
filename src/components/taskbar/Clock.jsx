// src/components/taskbar/Clock.jsx
import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // actualiza cada minuto
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-xs font-mono px-2">{time}</div>
  );
};

export default Clock;
