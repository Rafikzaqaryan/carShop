import React, { useState } from "react";
import { Heart } from "lucide-react";

export default function Like() {
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <button
      onClick={() => setProfileOpen(true)}
      className="relative p-1.5 rounded-full hover:bg-gray-100 text-gray-700 hover:text-black transition-colors cursor-pointer"
    >
      <Heart className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
    </button>
  );
}
