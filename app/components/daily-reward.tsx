"use client";

import { useState } from "react";
import RewardPopup from "./reward-popup";

const CARD_CLIP =
  "polygon(20px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 20px)";
const BOX_CLIP =
  "polygon(8px 0%, 100% 0%, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0% 100%, 0% 8px)";

const DailyReward: React.FC<{ day: number, isReceived: boolean }> = ({ day, isReceived: initialReceived }) => {
  const [received, setReceived] = useState(initialReceived);
  const [showPopup, setShowPopup] = useState(false);

  const handleClaim = () => {
    setReceived(true);
    setShowPopup(true);
  };

  return (
    <>
      <div
        className="relative w-full flex flex-col aspect-[151/195]"
        style={{
          clipPath: CARD_CLIP,
          background: received
            ? "linear-gradient(to bottom right, #C9262F, #FF9A01)"
            : "linear-gradient(to bottom, #0A34AC, #16EBC5)",
        }}
      >
        {/* Header */}
        <div
          className="h-[20%] text-sm flex items-center justify-center text-white font-race-sport font-bold uppercase tracking-wider"
        >
          NGÀY {day}
        </div>

        {/* Reward grid */}
        <div
          className="h-[57.75%] flex flex-col items-center pb-2 gap-[5px] w-[65%] mx-auto"
        >
          {/* Top row: 2 boxes */}
          <div className="flex gap-[5px] w-full flex-1">
            <div className="flex-1 aspect-square bg-white" style={{ clipPath: BOX_CLIP }} />
            <div className="flex-1 aspect-square bg-white" style={{ clipPath: BOX_CLIP }} />
          </div>
          {/* Bottom row: 1 centered box */}
          <div className="flex justify-center w-full flex-1">
            <div
              className="aspect-square bg-white"
              style={{ width: "calc((100% - 5px)/2)", clipPath: BOX_CLIP }}
            />
          </div>
        </div>

        {/* Button */}
        <button
          {...(!received && { onClick: handleClaim })}
          className={`h-[22.25%] text-sm flex items-center justify-center text-white font-race-sport font-bold uppercase tracking-wider ${!received ? "hover:brightness-110 active:scale-95 transition-all cursor-pointer" : "cursor-default"}`}
          style={{
            background: received
              ? "linear-gradient(to bottom, #C3000C, #FF2500)"
              : "linear-gradient(to bottom, #0A2BAA, #257FC1)",
          }}
        >
          {received ? (
            <span
              style={{
                background: "linear-gradient(to bottom, #FBED43, #FFFFFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ĐÃ NHẬN
            </span>
          ) : "NHẬN"}
        </button>
      </div>

      {showPopup && <RewardPopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default DailyReward;
