import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./components/homePage/HomePage";

import Logo from "./components/homePage/Header/Logo";

import AboutPage from "./components/AboutPage/AboutPage";
import CarPage from "./components/CarPage/CarPage";
import FaqPage from "./components/FaqPage/FaqPage";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/Cars" element={<CarPage />} />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/" element={<Logo />} />
        <Route path="/Faq" element={<FaqPage />} />
      </Routes>
    </>
  );
}
