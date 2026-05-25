import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import { featuredCars } from "../../../data/Data";

export default function FeaTured() {
  const navigate = useNavigate();
  const onSelectCar = (id) => {
    navigate(`/cars/${id}`);
  };
  return (
    <section
      id="featured-cars-showcase"
      className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 font-sans"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 sm:mb-12">
        <div className="text-center sm:text-left">
          <h2 className="font-sans font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
            Featured Models
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Premium selections with special pricing status
          </p>
        </div>
        <button
          id="view-all-cars-btn text"
          onClick={() => navigate("/cars")}
          className="mt-4 sm:mt-0 text-sm font-semibold flex items-center space-x-1.5 text-black hover:opacity-75 transition-opacity cursor-pointer group"
        >
          <span>"See all items</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featuredCars.map((car) => (
          <div
            key={car.id}
            onClick={() => onSelectCar(car.id)}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          >
            <div className="relative bg-slate-100 h-52 flex items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-white to-gray-200/30"></div>

              <img
                src={car.image}
                alt={car.name}
                referrerPolicy="no-referrer"
                className="w-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-105 drop-shadow-[2px_12px_20px_rgba(0,0,0,0.1)]"
              />

              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg border border-gray-150 flex items-center space-x-1 z-20">
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                <span className="font-mono text-[11px] font-bold text-gray-850">
                  {car.rating}
                </span>
              </div>

              <div className="absolute bottom-4 right-4 bg-black text-white font-mono text-xs px-3 py-1.5 rounded-xl font-bold z-20">
                ${car.price.toLocaleString()}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="text-gray-400 text-xs font-semibold tracking-wide uppercase font-mono">
                  {car.brand}
                </div>
                <h3 className="font-sans font-bold text-lg text-gray-900 group-hover:text-emerald-850 transition-colors">
                  {car.name}
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-gray-100 pt-4 text-center">
                <div>
                  <div className="text-stone-400 text-[10px] uppercase tracking-wider font-mono">
                    Max Torque
                  </div>
                  <div className="text-black font-semibold text-sm mt-0.5">
                    {car.stats.maxTorque}
                  </div>
                </div>
                <div>
                  <div className="text-stone-400 text-[10px] uppercase tracking-wider font-mono">
                    0–100 km/h
                  </div>
                  <div className="text-black font-semibold text-sm mt-0.5">
                    {car.stats.acceleration}
                  </div>
                </div>
                <div>
                  <div className="text-stone-400 text-[10px] uppercase tracking-wider font-mono">
                    Top Speed
                  </div>
                  <div className="text-black font-semibold text-sm mt-0.5">
                    {car.stats.topSpeed}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
