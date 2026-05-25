import Logo from "./Logo";
// import { ShoppingBag, Heart, User, Globe, Menu, X } from "lucide-react";
import Like from "./Like";
import LogIn from "./LogIn";
import MenuItem from "./MenuItem";
import Language from "./Language";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-8">
          <MenuItem />
        </div>
        <div>
          <Logo />
        </div>

        <div className="flex items-center space-x-3 sm:space-x-5">
          <Language />
          <Like />
          <LogIn />
        </div>
      </div>
    </header>
  );
}
