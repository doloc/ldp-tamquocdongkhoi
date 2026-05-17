"use client";

import { useState, useEffect } from "react";
import RewardPopup from "./reward-popup";

const CARD_CLIP = {
  desktop: "polygon(20px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 20px)",
  mobile:  "polygon(8% 0%, 100% 0%, 100% 92%, 92% 100%, 0% 100%, 0% 8%)",
};
const BOX_CLIP = {
  desktop: "polygon(8px 0%, 100% 0%, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0% 100%, 0% 8px)",
  mobile:  "polygon(15% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%, 0% 15%)",
};
const BTN_CLIP =
  "polygon(10% 0%, 100% 0%, 100% 50%, 90% 100%, 0% 100%, 0% 50%)";

const PaymentReward: React.FC<{ title: string, isReceived: boolean }> = ({ title, isReceived: initialReceived }) => {
  const [received, setReceived] = useState(initialReceived);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const cardClip = isMobile ? CARD_CLIP.mobile : CARD_CLIP.desktop;
  const boxClip  = isMobile ? BOX_CLIP.mobile  : BOX_CLIP.desktop;

  const handleClaim = async () => {
    if (loading) return;
    setLoading(true);
    // Mock API call – assume server always returns success
    await new Promise((r) => setTimeout(r, 600));
    setReceived(true);
    setShowPopup(true);
    setLoading(false);
  };

  return (
    <>
      <div
        className="relative w-full aspect-[276/274] flex flex-col"
        style={{
          clipPath: cardClip,
          background: received
            ? "linear-gradient(to bottom right, #D70009, #FF8B01)"
            : "linear-gradient(to bottom right, #3649FD, #55FFFD)",
        }}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-center bg-white font-race-sport font-bold uppercase 
            tracking-wider h-[18%] text-[2vw] md:text-2xl ${received ? "text-[#D90009]" : "text-[#052686]"}`}
        >
          {title}
        </div>

        {/* Reward grid */}
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col gap-[5px] w-[80%]">
            <div className="flex gap-[5px] w-full">
              <div className="flex-1 aspect-square bg-white" style={{ clipPath: boxClip }} />
              <div className="flex-1 aspect-square bg-white" style={{ clipPath: boxClip }} />
              <div className="flex-1 aspect-square bg-white" style={{ clipPath: boxClip }} />
            </div>
            <div className="flex gap-[5px] w-full justify-center">
              <div className="aspect-square bg-white" style={{ clipPath: boxClip, width: "calc((100% - 10px) / 3)" }} />
              <div className="aspect-square bg-white" style={{ clipPath: boxClip, width: "calc((100% - 10px) / 3)" }} />
            </div>
          </div>
        </div>

        {/* Footer button */}
        <div className="flex items-center justify-center h-[22.5%] px-3 pb-[4%]">
          <button
            {...(!received && !loading && { onClick: handleClaim })}
            disabled={loading}
            className={`w-full h-full text-white font-race-sport font-bold text-[1.4vw] md:text-sm tracking-widest uppercase ${!received && !loading ? "hover:brightness-110 active:scale-95 transition-all cursor-pointer" : "cursor-default"} ${loading ? "opacity-70 cursor-wait" : ""}`}
            style={{
              clipPath: BTN_CLIP,
              background: received
                ? "linear-gradient(to right, #FFB402, #F70001)"
                : "linear-gradient(to bottom, #0A2BAA, #2B8DC3)",
            }}
          >
            {loading ? "..." : received ? "Đã nhận" : "Nhận"}
          </button>
        </div>
      </div>

      {showPopup && <RewardPopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default PaymentReward;
