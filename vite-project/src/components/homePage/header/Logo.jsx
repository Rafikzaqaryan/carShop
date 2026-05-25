import React from "react";
import { useNavigate } from "react-router-dom";

export default function Logo() {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/")}
      className="font-sans font-bold text-lg sm:text-2xl tracking-[0.25em] text-black hover:opacity-85 transition-opacity cursor-pointer text-center"
    >
      CARZONE
    </div>
  );
}
