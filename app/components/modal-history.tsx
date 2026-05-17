"use client";

import Modal from "./modal";

const ModalHistory = ({ setShowPopup }: { setShowPopup: (show: boolean) => void }) => {
  return (
      <Modal onClose={() => setShowPopup(false)}>
        <div className="relative w-4/5 md:w-[36.30%] aspect-[697/599] bg-cover bg-center bg-no-repeat bg-[url('/images/modal-rule-panel.png')] flex flex-col items-center" onClick={e => e.stopPropagation()}>
          <img src="/images/modal-his-title.png" alt="" className="w-[87.23%]" />
          <div className="mt-[4%] mb-[6%] w-[80%] flex-1 flex flex-col border-2 border-[#1a2ecc]">
            {/* Header */}
            <div className="grid grid-cols-[1fr_1fr_2fr] border-b-2 border-[#1a2ecc]">
              {["ID", "THỜI GIAN", "MỐC PHẦN THƯỞNG"].map((col) => (
                <div key={col} className="font-race-sport text-center border-r-2 last:border-r-0 border-[#1a2ecc] py-[2%]"
                  style={{
                    fontSize: "clamp(7px, 0.9vw, 13px)",
                    background: "linear-gradient(to right, #FFFFFF, #CECECE)",
                    color: "#191286",
                  }}>
                  {col}
                </div>
              ))}
            </div>
            {/* Rows – flex-1 chia đều chiều cao */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_2fr] flex-1 border-b-2 border-[#1a2ecc] last:border-b-0">
                <div className="border-r-2 border-[#1a2ecc]" style={{ background: "linear-gradient(to right, #FFFFFF, #CECECE)" }} />
                <div className="border-r-2 border-[#1a2ecc]" style={{ background: "linear-gradient(to right, #FFFFFF, #CECECE)" }} />
                <div style={{ background: "linear-gradient(to right, #FFFFFF, #CECECE)" }} />
              </div>
            ))}
          </div>
        </div>
      </Modal>
    );
};

export default ModalHistory;