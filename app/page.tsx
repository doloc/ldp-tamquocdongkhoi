import CharacterDropdown from "./components/character-dropdown";
import PaymentReward from "./components/payment-reward";
import NavBar from "./components/nav-bar";
import DailyRewardSection from "./components/daily-reward-section";

// ---------------------------------------------------------------------------
// Mock API
// ---------------------------------------------------------------------------
async function getUserProgress(): Promise<{
  depositedAmount: number; // VND
  checkedInDays: number;   // số ngày đã điểm danh (1-indexed count)
}> {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 0));
  return {
    depositedAmount: 350_000,
    checkedInDays: 2,
  };
}
// ---------------------------------------------------------------------------

export default async function Home() {
  const { checkedInDays } = await getUserProgress();

  return (
    <section className="relative w-full aspect-[768/2296] md:aspect-[1920/2017] bg-cover bg-center bg-no-repeat overflow-hidden
    bg-[url('/images/mb-bg.jpg')] md:bg-[url('/images/pc-bg.jpg')] flex flex-col items-center">
      <NavBar />
      <div className="relative w-full mt-[4%] text-xl md:text-5xl text-[#052686] flex flex-col items-center justify-center md:gap-2">
        <p>Tích luỹ nạp webshop</p>
        <p>Khai mở 12 cấp quà hấp dẫn</p>
        <p className="font-lens-grotesk text-[2.4vw] md:text-2xl">Chinh phục 12 mốc thưởng tích luỹ nạp - Điểm danh mỗi ngày nhận quà liền tay!</p>
        <div className="rabsolute -bottom-[42%] w-full flex flex-col items-center gap-1 md:flex-row md:justify-center">
          <div className="w-[54.04%] md:w-[25.26%] aspect-[485/52] bg-cover bg-center bg-no-repeat overflow-hidden bg-[url('/images/fr-payment.png')] flex items-center justify-center text-white text-[2vw] md:text-sm md:order-2">
            Số tiền đã nạp:
            <span className="font-bold text-[#FEFC01] text-[2vw] md:text-sm">&nbsp;XXX&nbsp;</span>VNĐ
          </div>
          <div className="w-[28.78%] md:w-[13.33%] aspect-[265/52] md:order-1">
            <CharacterDropdown />
          </div>
        </div>
      </div>      
      <div className="-mt-[4%] md:-mt-[1%] ml-[21%] md:ml-[2%] w-[87.375%] md:w-[69.375%] aspect-[1332/1015] bg-cover bg-center bg-no-repeat overflow-hidden
      bg-[url('/images/frame.png')] flex justify-center items-center">
        <div className="grid grid-cols-4 grid-rows-3 gap-x-[1.5%] gap-y-[6%] w-[86%] mt-[1%] -ml-[5%]">
          {[
            { title: "100K",  isReceived: true },
            { title: "250K",  isReceived: true },
            { title: "500K",  isReceived: false },
            { title: "1M",    isReceived: false },
            { title: "1M5",   isReceived: false },
            { title: "2M",    isReceived: false },
            { title: "5M",    isReceived: false },
            { title: "8M",    isReceived: false },
            { title: "12M",   isReceived: false },
            { title: "16M",   isReceived: false },
            { title: "20M",   isReceived: false },
            { title: "30M",   isReceived: false },
          ].map(({ title, isReceived }) => (
            <PaymentReward key={title} title={title} isReceived={isReceived} />
          ))}
        </div>
      </div>

      <div className="mt-[4%] text-xl md:text-5xl text-[#052686] flex flex-col items-center justify-center md:gap-2">
        <p>Nạp hàng ngày</p>
        <p>Nhận thưởng lớn</p>
        <p className="font-lens-grotesk text-[2.1vw] md:text-2xl">Nạp <span className="text-[#FF0200]">100.000 VNĐ</span> mỗi ngày để mở khoá phần thưởng mới</p>
      </div>

      <DailyRewardSection initialCheckedInDays={checkedInDays} />
    </section>
  );
}
