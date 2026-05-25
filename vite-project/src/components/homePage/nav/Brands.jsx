import { useNavigate } from "react-router-dom";

export default function Brands() {
  const navigate = useNavigate();

  const partners = [
    { name: "BMW", logo: "B M W" },
    { name: "Mercedes", logo: "Mercedes" },
    { name: "Toyota", logo: "Toyota" },
    { name: "Hyundai", logo: "Hyundai" },
    { name: "Peugeot", logo: "Peugeot" },
  ];

  const handleBrandSelect = (brandName) => {
    setSelectedBrandFilters([brandName]);
    navigate("/cars");
  };

  return (
    <section
      id="partner-brands-showroom"
      className="bg-neutral-900 text-white py-12 mb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center font-sans tracking-[0.2em] font-semibold text-xs text-gray-500 uppercase mb-8">
          Partner Brands
        </p>

        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16">
          {partners.map((p, idx) => (
            <button
              key={idx}
              id={`partner-brand-${p.name.toLowerCase()}`}
              onClick={() => handleBrandSelect(p.name)}
              className="font-sans font-extrabold text-gray-400 hover:text-white hover:scale-105 pointer-events-auto transition-all text-xl sm:text-3xl tracking-widest cursor-pointer border border-gray-800 hover:border-gray-500 px-6 py-2.5 rounded-xl bg-black/40"
            >
              {p.logo}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
