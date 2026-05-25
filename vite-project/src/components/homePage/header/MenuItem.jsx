import React from "react";
import { useNavigate } from "react-router-dom";

export default function MenuItem() {
  const nav = useNavigate();
  const items = [
    {
      path: "/",
      element: "Home",
    },
    {
      path: "/Cars",
      element: "Cars",
    },
    {
      path: "/About",
      element: "About Us",
    },
    {
      path: "/Faq",
      element: "FAQ",
    },
  ];

  return (
    <>
      {items.map((item) => (
        <div
          key={item.path}
          onClick={() => nav(item.path)}
          className="font-sans text-sm font-medium tracking-wide transition-colors cursor-pointer"
        >
          {item.element}
        </div>
      ))}
    </>
  );
}
