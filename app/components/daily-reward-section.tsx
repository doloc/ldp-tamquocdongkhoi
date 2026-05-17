"use client";

import { useState } from "react";
import RewardPopup from "./reward-popup";

const CARD_CLIP =
  "polygon(20px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 20px)";
const BOX_CLIP =
  "polygon(8px 0%, 100% 0%, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0% 100%, 0% 8px)";

const TOTAL_MILESTONES = 7;

const DailyRewardSection: React.FC<{ initialCheckedInDays: number }> = ({ initialCheckedInDays }) => {
  const [claimedDays, setClaimedDays] = useState(initialCheckedInDays);
  const [loadingDay, setLoadingDay] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleClaim = async (dayIndex: number) => {
    if (dayIndex === claimedDays && loadingDay === null) {
      setLoadingDay(dayIndex);
      // Mock API call – assume server always returns success
      await new Promise((r) => setTimeout(r, 600));
      setClaimedDays(dayIndex + 1);
      setShowPopup(true);
      setLoadingDay(null);
    }
  };

  return (
    <>
      <div className="mt-[2%] w-[60%] flex flex-col">
        {/* Milestone line */}
        <div className="relative flex hidden md:flex">
          <div
            className="absolute h-[8px] bg-[#052585] top-1/2 transform -translate-y-1/2"
            style={{ left: `${50 / TOTAL_MILESTONES}%`, right: `${50 / TOTAL_MILESTONES}%` }}
          />
          {claimedDays > 0 && (
            <div
              className="absolute h-[8px] top-1/2 transform -translate-y-1/2 transition-all duration-500"
              style={{
                left: `${50 / TOTAL_MILESTONES}%`,
                width: `${(Math.min(claimedDays, TOTAL_MILESTONES - 1) / TOTAL_MILESTONES) * 100}%`,
                background: "linear-gradient(to right, #FFB103, #FF2F00)",
              }}
            />
          )}
          {Array.from({ length: TOTAL_MILESTONES }).map((_, i) => (
            <div key={i} className="flex-1 flex justify-center items-center relative z-10">
              <div className={`w-[22%] aspect-square flex-shrink-0 transform skew-x-[-10deg] transition-colors duration-300 ${i < claimedDays ? "bg-[#FF4D00]" : "bg-[#052585]"}`} />
            </div>
          ))}
        </div>

        {/* Reward cards */}
        <div className="grid grid-cols-2 md:flex mt-[1%] gap-y-[2%] gap-x-[3%] md:gap-[1%]">
          {Array.from({ length: TOTAL_MILESTONES }).map((_, i) => {
            const received = i < claimedDays;
            const isLastCard = i === TOTAL_MILESTONES - 1;
            return (
              <div key={i} className={`flex justify-center ${isLastCard ? "col-span-2 md:col-span-1 md:flex-1 w-1/2 md:w-auto mx-auto md:mx-0" : "md:flex-1"}`}>
                <div
                  className="relative w-full flex flex-col aspect-[151/195]"
                  style={{
                    clipPath: CARD_CLIP,
                    background: received
                      ? "linear-gradient(to bottom right, #C9262F, #FF9A01)"
                      : "linear-gradient(to bottom, #0A34AC, #16EBC5)",
                  }}
                >
                  <div className="h-[20%] text-sm flex items-center justify-center text-white font-race-sport font-bold uppercase tracking-wider">
                    NGÀY {i + 1}
                  </div>
                  <div className="h-[57.75%] flex flex-col items-center pb-2 gap-[5px] w-[65%] mx-auto">
                    <div className="flex gap-[5px] w-full flex-1">
                      <div className="flex-1 aspect-square bg-white" style={{ clipPath: BOX_CLIP }} />
                      <div className="flex-1 aspect-square bg-white" style={{ clipPath: BOX_CLIP }} />
                    </div>
                    <div className="flex justify-center w-full flex-1">
                      <div className="aspect-square bg-white" style={{ width: "calc((100% - 5px)/2)", clipPath: BOX_CLIP }} />
                    </div>
                  </div>
                  {(() => {
                    const isNext = i === claimedDays;
                    const isLocked = i > claimedDays;
                    const isLoading = loadingDay === i;
                    return (
                      <button
                        onClick={isNext && !isLoading ? () => handleClaim(i) : undefined}
                        disabled={isLoading || isLocked}
                        className={`h-[22.25%] text-sm flex items-center justify-center text-white font-race-sport font-bold uppercase tracking-wider transition-all
                          ${received ? "cursor-default" : isLocked ? "cursor-not-allowed opacity-50" : isLoading ? "opacity-70 cursor-wait" : "hover:brightness-110 active:scale-95 cursor-pointer"}`}
                        style={{
                          background: received
                            ? "linear-gradient(to bottom, #C3000C, #FF2500)"
                            : "linear-gradient(to bottom, #0A2BAA, #257FC1)",
                        }}
                      >
                        {isLoading ? "..." : received ? (
                          <span style={{
                            background: "linear-gradient(to bottom, #FBED43, #FFFFFF)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}>
                            ĐÃ NHẬN
                          </span>
                        ) : "NHẬN"}
                      </button>
                    );
                  })()}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showPopup && <RewardPopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default DailyRewardSection;
