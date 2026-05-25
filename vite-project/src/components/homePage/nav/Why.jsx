import { ShieldCheck, Percent, Wrench } from "lucide-react";

export default function Why() {
  return (
    <section
      id="key-benefits-showroom"
      className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none font-sans"
    >
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
        <h2 className="font-sans font-bold text-2xl sm:text-4xl text-gray-900 tracking-tight">
          Why Choose CARZONE
        </h2>
        <div className="h-1 w-12 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-emerald-50 text-emerald-700 h-12 w-12 rounded-xl flex items-center justify-center mb-6">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-sans font-bold text-lg text-gray-900 mb-2">
            Full Factory Warranty
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Every car is backed by up to 3 years or 100,000 km of premium
            coverage.
          </p>
        </div>

        {/* Benefit 2 */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-lime-50 text-lime-700 h-12 w-12 rounded-xl flex items-center justify-center mb-6">
            <Percent className="h-6 w-6" />
          </div>
          <h3 className="font-sans font-bold text-lg text-gray-900 mb-2">
            Attractive Leasing
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            We cooperate with leading banks to offer customized rates starting
            from 10% downpayment.
          </p>
        </div>

        {/* Benefit 3 */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-slate-50 text-slate-700 h-12 w-12 rounded-xl flex items-center justify-center mb-6">
            <Wrench className="h-6 w-6" />
          </div>
          <h3 className="font-sans font-bold text-lg text-gray-900 mb-2">
            Professional Care
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Our modern automotive service center handles routine diagnostics and
            customized upgrades.
          </p>
        </div>
      </div>
    </section>
  );
}
