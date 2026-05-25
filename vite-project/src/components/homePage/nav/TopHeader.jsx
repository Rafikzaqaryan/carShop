import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function TopHeader() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-emerald-50/20 py-16 sm:py-24 border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div
          id="hero-left-intro"
          className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left"
        >
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200/50 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>27 DELUXE MODELS IN STOCK</span>
          </div>

          <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-gray-900">
            FIND Your Perfect Companion on the Road
          </h1>

          <p className="text-gray-600 text-sm sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            CARZONE presents an exclusive line of premium vehicles from leading
            global brands, provided with comprehensive warranties &
            custom-tailored financial packages.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              id="cta-explore-catalog"
              onClick={() => navigate("/Cars")}
              className="w-full sm:w-auto bg-black text-white hover:bg-neutral-900 font-semibold text-sm px-8 py-4 rounded-xl flex items-center justify-center space-x-2 transition-all hover:translate-y-[-1px] active:translate-y-[1px] hover:shadow-lg cursor-pointer"
            >
              <span>Explore Catalog</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              id="cta-about-more"
              onClick={() => navigate("/About")}
              className="w-full sm:w-auto bg-transparent text-gray-700 border border-gray-300 hover:border-black font-semibold text-sm px-8 py-4 rounded-xl transition-all cursor-pointer"
            >
              About Us
            </button>
          </div>
        </div>

        <div
          id="hero-interactive-car"
          className="lg:col-span-6 relative flex justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200/20 to-lime-200/30 rounded-[3rem] filter blur-3xl opacity-60"></div>

          <motion.div
            initial={{ rotate: -3, scale: 0.95, opacity: 0 }}
            animate={{ rotate: 1, scale: 1.05, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative max-w-md sm:max-w-xl cursor-pointer hover:scale-110 transition-transform duration-500"
            onClick={() => onSelectCar("bmw-x5-m")}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#bef264]/40 to-[#047857]/20 rounded-[2.5rem] transform rotate-1 scale-95 border border-white/40 shadow-xl"></div>

            <img
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhISERMVFRUVFhYWFRAYExYRFhUYFRcWFhUVFRMYHSghGBolHhUVITEhJSkrLi4uFx8zODMwNyguLisBCgoKDg0NFQ8PFSsZFRktLTcrKy0rNystLS0tKzg0ODcrLTcuKysrKzctLCsrLi0rMjcyLysrNzg3KzgtLjc3L//AABEIALcBEwMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQYDBAcCAQj/xABKEAACAgEBBQQHBQMICAYDAAABAgADEQQFEiExQQYTUWEiMkJxgZGhBxRScrFiksEjM0NTY4Ky0RVUosLD0uHwRISTs7TiFhck/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGREBAQEBAQEAAAAAAAAAAAAAAAERAlFB/9oADAMBAAIRAxEAPwDqsREoREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBEQTjienMwESu67tro6yVFgdhz3MsPgw4H9PORV3b9PYU+9v5P8AQWQLvE51b29b2XUe6l7j891RNRu29nXUXD3aFf1JMg6hE5a/b0D1tZcvn92rX9UMw19rbiwZbb7AThVbdpzn1fRRcknw4e4wOsz4TjnOZavtFqVyLnooOM7tp334+NDGyxf3BI5+1uOesOf7LTf861yjrner+IfMQLB4j5icW1nbc143tTrOPI/dqsf/ACp7p7aFlDDU6rBzjOmqPIkcvvPlA7QJ9nG07a+Oou+OjoP/ABzNyvtzgZGoA/NpWT61bxhNdXicz032gf22nJPLL3U59x1CqsmdJ2xZhvd2XHVq2TUIPe1WQPi0KucSu6LtfQ+AxwD7eOHxAzgfEyd0+qSwZrdWH7JB+eOUDLERAREQEREBERAREQEREBERAREQERKptXtI1parREY5PrMBlHiKAeFjftn0AfxEEAJTbfaGvTkIAbbiAV06Y3sHk9jcq04H0jzwcAnhKnr1u1XHVPlemmTK1L4ZHOw8vSbwyAvKbOj0K15xksx3nsYlmduRZ3PFm4DifCZ3cLy5yJqH1uzmWpu6AVscFGFJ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"
              alt="Featured BMW X5 M Series"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full drop-shadow-[5px_22px_32px_rgba(0,0,0,0.15)] filter saturate-105"
            />

            <div className="absolute bottom-6 right-6 z-20 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-gray-100 shadow-lg flex items-center space-x-2">
              <span className="font-sans font-bold text-black text-sm">
                BMW X5 M
              </span>
              <span className="font-mono text-xs text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-lg">
                $49,500
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
