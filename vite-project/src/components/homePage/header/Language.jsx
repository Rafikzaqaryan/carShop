import React, { useState } from "react";
import { Globe } from "lucide-react";

export default function Language() {
  const [lang, setLang] = useState("en");
  return (
    <button
      onClick={() => setLang(lang === "am" ? "en" : "am")}
      className="flex items-center space-x-1 text-xs font-semibold px-2 sm:px-3 py-1.5 rounded-full border border-gray-200 hover:border-black transition-all cursor-pointer bg-gray-50 hover:bg-gray-100"
    >
      <Globe className="h-3 w-3 sm:h-3.5 sm:browse-icon" />
      <span className="font-mono text-[10px] sm:text-xs">
        {lang === "am" ? "AM" : "EN"}
      </span>
    </button>
  );
}
