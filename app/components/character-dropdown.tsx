"use client";

import { useState, useRef, useEffect } from "react";

const MOCK_CHARACTERS = [
  { id: 1, server: "Server 123", name: "TrinhKhuatHuyen" },
  { id: 2, server: "Server 345", name: "DragonSlayer99" },
  { id: 3, server: "Server 789", name: "NightWolfVN" },
  { id: 4, server: "Server 979", name: "ShadowBlade2k" },
];

export default function CharacterDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof MOCK_CHARACTERS)[0] | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full h-full">
      {/* Trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full aspect-[265/52] bg-cover bg-center bg-no-repeat overflow-hidden bg-[url('/images/bg-character.png')] flex items-center justify-center text-white text-[2vw] md:text-[0.7vw]"
      >
        {selected ? `${selected.server}` : "Chọn nhân vật"}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute w-full -mt-[5%] z-50">
          {/* Wrapper: padding để layer dưới nhô ra bottom-right */}
          <div className="relative pt-[4%]">
            {/* Layer dưới – parallelogram, lệch xuống-phải */}
            <div className="absolute w-full h-full z-0"
              style={{
                clipPath: "polygon(10% 10%, 100% 0%, 90% 90%, 0% 100%)",
                background: "linear-gradient(to top right, #3DD0F2, #0F3EC3)",
              }}
            />
            {/* Layer trên – căn giữa trên layer dưới, width/height ~90% */}
            <div className="relative z-10 w-[90%] ml-[4%] mt-[4%] py-[3%] flex flex-col items-center justify-center"
              style={{
                background: "linear-gradient(to right, #3547FD, #36F0FD)",
              }}>
              {MOCK_CHARACTERS.map((char) => (
                <button
                  key={char.id}
                  onClick={() => { setSelected(char); setOpen(false); }}
                  className="bg-[#0D3DC7] mb-[2%] w-[96%] text-left px-[1%] md:px-[2%] py-[1%] md:py-[4%] text-white 
                  text-[35%] md:text-[20%] font-lens-grotesk font-bold hover:brightness-110 transition-all"
                >
                  {char.server} | {char.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
