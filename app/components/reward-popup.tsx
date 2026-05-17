"use client";

import Image from "next/image";

interface RewardPopupProps {
  onClose: () => void;
}

const RewardPopup: React.FC<RewardPopupProps> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60"
    onClick={onClose}
  >
    <div
      className="relative max-w-[90vw] max-h-[90vh]"
      onClick={(e) => e.stopPropagation()}
    >
      <Image
        src="/images/popup-received-reward.png"
        alt="Phần thưởng"
        width={600}
        height={600}
        className="object-contain max-w-[90vw] max-h-[90vh]"
      />
    </div>
  </div>
);

export default RewardPopup;
