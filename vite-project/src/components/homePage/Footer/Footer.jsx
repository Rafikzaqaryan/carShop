import { Link } from "react-router-dom";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 sm:py-16 mt-auto border-t border-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 sm:gap-12">
        <div className="space-y-4">
          <Link
            to="/"
            className="font-bold text-xl tracking-[0.22em] text-white hover:opacity-80 transition-opacity cursor-pointer block text-left"
          >
            CARZONE
          </Link>

          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            Find your dream car under the best conditions. Exclusive imports of
            premium grade cars, comprehensive backing plans, and low interest
            leasing rates for your satisfaction.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm tracking-widest text-gray-200 uppercase mb-4 text-left">
            NAVIGATION
          </h3>

          <ul className="space-y-2.5 text-sm text-left">
            <li>
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition-colors cursor-pointer block"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/cars"
                className="text-gray-400 hover:text-white transition-colors cursor-pointer block"
              >
                Cars
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="text-gray-400 hover:text-white transition-colors cursor-pointer block"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/faq"
                className="text-gray-400 hover:text-white transition-colors cursor-pointer block"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm tracking-widest text-gray-200 uppercase mb-4 text-left">
            SERVICES
          </h3>

          <ul className="space-y-2.5 text-sm text-gray-400 text-left">
            <li>Free Test Drive</li>
            <li>Car Leasing from 10%</li>
            <li>Custom Vehicle Imports</li>
            <li>Registration Assistance</li>
          </ul>
        </div>

        <div className="space-y-3.5 text-sm text-gray-400 text-left">
          <h3 className="font-semibold text-sm tracking-widest text-gray-200 uppercase mb-4">
            CONTACT US
          </h3>

          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 shrink-0 text-white" />
            <span>15 Mashtots Ave, Yerevan, Armenia</span>
          </div>

          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 shrink-0 text-white" />
            <a
              href="tel:+37410555555"
              className="hover:text-white transition-colors"
            >
              +374 10 55-55-55
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 shrink-0 text-white" />
            <a
              href="mailto:info@carzone.am"
              className="hover:text-white transition-colors"
            >
              info@carzone.am
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
        <p>&copy; 2026 CARZONE Armenia. All rights reserved.</p>

        <p className="mt-2 sm:mt-0">
          Crafted with premium standards in Armenia
        </p>
      </div>
    </footer>
  );
}
