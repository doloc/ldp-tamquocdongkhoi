"use client";

import Modal from "./modal";

const ModalRule = ({ setShowPopup }: { setShowPopup: (show: boolean) => void }) => {
  return (
      <Modal onClose={() => setShowPopup(false)}>
        <div className="relative w-4/5 md:w-[36.30%] aspect-[697/599] bg-cover bg-center bg-no-repeat bg-[url('/images/modal-rule-panel.png')] flex flex-col items-center" onClick={e => e.stopPropagation()}>
          <img src="/images/modal-rule-title.png" alt="" className="w-[38.02%]" />
          <div className="mt-[2%] px-[8%] text-center text-white font-lens-grotesk leading-relaxed space-y-[1%] text-[2vw] md:text-md font-semibold">
            <p>Trong thời gian diễn ra sự kiện, người chơi nạp <span className="text-[#FEFC00]">bất kỳ gói nào</span> thông qua mọi hình thức thanh toán đều sẽ được tính tham gia sự kiện.</p>
            <p>Sự kiện sẽ có 2 mốc nhận quà: <span className="text-[#FEFC00]">(1) Nhận quà tương ứng khi đạt đến mốc tiền quy định</span> và <span className="text-[#FEFC00]">(2) Tích nạp mỗi ngày đạt 100.000 VND để nhận thêm thưởng.</span></p>
            <p>Chỉ áp dụng cho các tài khoản đăng nhập bằng Google, Facebook và Zalo.</p>
            <p>Mỗi mốc quà chỉ có thể nhận <span className="text-[#FEFC00]">một lần duy nhất</span> cho mỗi Role ID trong thời gian diễn ra sự kiện.</p>
            <p>Đối với mốc tích nạp mỗi ngày 100.000 VND, sau khi người chơi nhận đủ 7 mốc quà, hệ thống sẽ tự động reset về mốc đầu tiên để tiếp tục tham gia.</p>
            <p>Lưu ý: Người chơi vui lòng chọn đúng nhân vật muốn nhận quà. Nếu nhận sai nhân vật, BTC sẽ không chịu trách nhiệm hỗ trợ xử lý.</p>
            <p>Trong mọi trường hợp, quyết định của Zalo Games là quyết định cuối cùng.</p>
          </div>
        </div>
      </Modal>
    );
};

export default ModalRule;