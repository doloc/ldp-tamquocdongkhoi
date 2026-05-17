"use client";

import { useState } from "react";
import ModalRule from "./model-rule";
import ModalHistory from "./modal-history";

const NAV_ITEMS = [
  { label: "XEM GÓI NẠP", href: "#" },
  { label: "THỂ LỆ", href: "#" },
  { label: "LỊCH SỬ", href: "#" },
  { label: "ĐĂNG NHẬP", href: "#" },
];

const NavBar = () => {
  const [showRule, setShowRule] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <>
      <nav className="w-full aspect-[768/41] md:aspect-[1920/64] bg-cover bg-center bg-no-repeat overflow-hidden bg-[url('/images/nav-bg.jpg')] flex items-center justify-center">
        <div className="w-full md:w-[63.125%] h-full flex items-center gap-[2px]">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={
                label === "THỂ LỆ" ? (e) => { e.preventDefault(); setShowRule(true); } :
                label === "LỊCH SỬ" ? (e) => { e.preventDefault(); setShowHistory(true); } :
                undefined
              }
              className="group relative flex-1 h-full flex items-center justify-center whitespace-nowrap transform skew-x-[-10deg]"
            >
              {/* Background */}
              <span
                className="absolute inset-0 border border-[#5bb8f8] opacity-70 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: "linear-gradient(to right, #1525C0 70%, #048CF4)" }}
              />
              {label === "ĐĂNG NHẬP" && (
                <span
                  className="absolute inset-0 md:hidden"
                  style={{ background: "linear-gradient(to right, #FFB503, #FF0C01)" }}
                />
              )}
              <span
                className="relative text-white font-race-sport font-bold tracking-widest uppercase 
                drop-shadow-[0_0_4px_rgba(100,200,255,0.7)] group-hover:drop-shadow-[0_0_8px_rgba(100,200,255,1)] transition-all duration-200 
                transform skew-x-[10deg] text-[1.8vw] md:text-[0.85vw]"
              >
                {label}
              </span>
            </a>
          ))}
        </div>
      </nav>

      {showRule && <ModalRule setShowPopup={setShowRule} />}
      {showHistory && <ModalHistory setShowPopup={setShowHistory} />}
    </>
  );
};

export default NavBar;
