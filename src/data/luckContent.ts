export type PerkIconKey = 'heart' | 'sparkles' | 'moon' | 'coins' | 'compass' | 'sun';

export interface LuckPerk {
  id: string;
  title: string;
  tag: string;
  description: string;
  boostMessage: string;
  icon: PerkIconKey;
  surfaceClass: string;
  badgeClass: string;
  barClass: string;
  iconBgClass: string;
}

export const LUCK_PERKS: LuckPerk[] = [
  {
    id: 'peace',
    title: 'Tâm Hồn Bình Yên',
    tag: 'Chữa lành 24/7',
    description:
      'Tự động làm dịu những suy nghĩ rối bời, giúp em hít vào nhẹ nhàng và thở ra mọi căng thẳng.',
    boostMessage: 'Đã nạp thêm +100% bình yên! Vai thả lỏng rồi nè 🌿',
    icon: 'heart',
    surfaceClass: 'hover:border-[#F7C9BC]',
    badgeClass: 'bg-[#FFF0EA] text-[#D4674C]',
    barClass: 'from-[#FF9F87] to-[#FFBC9A]',
    iconBgClass: 'bg-[#FFF0EA] text-[#F27557]',
  },
  {
    id: 'work',
    title: 'Công Việc & Deadline Mượt Mà',
    tag: 'Thuận buồm xuôi gió',
    description:
      'Ý tưởng tuôn trào đúng lúc, gặp đồng đội dễ thương và mọi việc khó đều hóa nhẹ tênh.',
    boostMessage: 'Đã kích hoạt khiên chống áp lực! Mọi việc sẽ trôi chảy ✨',
    icon: 'sparkles',
    surfaceClass: 'hover:border-[#BEE8D8]',
    badgeClass: 'bg-[#E9F9F2] text-[#2F8F6B]',
    barClass: 'from-[#52C49A] to-[#8CE0BF]',
    iconBgClass: 'bg-[#E9F9F2] text-[#37A77E]',
  },
  {
    id: 'sleep',
    title: 'Giấc Ngủ Ngon & Sức Khỏe',
    tag: 'Pin luôn 100%',
    description:
      'Đặt lưng là ngủ thật sâu, sáng dậy tràn đầy năng lượng, ăn món gì cũng thấy thật ngon miệng.',
    boostMessage: 'Anh chúc em tối nay ngủ ngon một mạch tới sáng 🌙',
    icon: 'moon',
    surfaceClass: 'hover:border-[#D7CBF7]',
    badgeClass: 'bg-[#F3EEFF] text-[#7A5BB8]',
    barClass: 'from-[#A58AE8] to-[#C8B6F5]',
    iconBgClass: 'bg-[#F3EEFF] text-[#8366C2]',
  },
  {
    id: 'wealth',
    title: 'Tài Lộc Rủng Rỉnh',
    tag: 'Ví luôn mỉm cười',
    description:
      'Tiền vào đều đặn, cơ hội tốt tự tìm đến, hay gặp những bất ngờ vui vẻ nho nhỏ mỗi tuần.',
    boostMessage: 'Ting ting! Đã buff vận may tài lộc rủng rỉnh cả năm 🪙',
    icon: 'coins',
    surfaceClass: 'hover:border-[#F5DC9B]',
    badgeClass: 'bg-[#FFF6DA] text-[#B87D1B]',
    barClass: 'from-[#F5C45E] to-[#FAD98A]',
    iconBgClass: 'bg-[#FFF6DA] text-[#D19326]',
  },
  {
    id: 'journey',
    title: 'Mọi Hành Trình Đều Xanh Đèn',
    tag: 'Đi đâu cũng êm',
    description:
      'Ra đường nắng đẹp vừa đủ, ít kẹt xe, gặp những người xa lạ thân thiện và nụ cười dễ mến.',
    boostMessage: 'Bật chế độ đèn xanh toàn tuyến cho mọi chuyến đi 🍀',
    icon: 'compass',
    surfaceClass: 'hover:border-[#BFE3F2]',
    badgeClass: 'bg-[#EAF6FC] text-[#3B82A6]',
    barClass: 'from-[#6CBEE0] to-[#9CD8F0]',
    iconBgClass: 'bg-[#EAF6FC] text-[#4590B5]',
  },
  {
    id: 'love',
    title: 'Yêu Thương Trọn Vẹn',
    tag: 'Luôn được trân trọng',
    description:
      'Luôn có anh lắng nghe khi em cần, luôn được ôm ấp bởi sự dịu dàng và thấy mình thật đáng quý.',
    boostMessage: 'Anh nhắc nhẹ: Em xứng đáng với tất cả những điều ngọt ngào nhất 💛',
    icon: 'sun',
    surfaceClass: 'hover:border-[#FAC9D6]',
    badgeClass: 'bg-[#FFF0F4] text-[#C95B7B]',
    barClass: 'from-[#F58CA9] to-[#F9B4C7]',
    iconBgClass: 'bg-[#FFF0F4] text-[#DB698A]',
  },
];

export const CLOUD_POP_MESSAGES: string[] = [
  'Thở sâu nha 🌿',
  '+10% bình yên',
  'Hết mệt rồi!',
  'May mắn ghé thăm 🍀',
  'Hôm nay em rất giỏi!',
  'Thả lỏng vai nào ✨',
  'Chúc em luôn vui 💛',
  'Mọi chuyện sẽ ổn thôi',
  'Nạp thêm nắng ấm ☀️',
  'Cười một cái nha 😊',
];

export const MASCOT_WISHES: string[] = [
  'Mèo Thần Tài xác nhận: Tuổi mới của em toàn chuyện vui nối tiếp chuyện vui!',
  'Anh gửi em một cơn gió mát thổi bay hết mệt mỏi, chỉ để lại sự nhẹ nhõm và may mắn.',
  'Hôm nay không cần gồng mình quá sức đâu, em đã làm rất tốt rồi nhé!',
  'Tín hiệu vũ trụ gửi tới: Một niềm vui nho nhỏ đang trên đường tìm gặp em.',
  'Anh chúc em cả năm ăn ngon, ngủ kỹ, lúc nào soi gương cũng thấy bản thân thật rạng rỡ.',
  'Mọi cánh cửa em gõ trong năm mới đều sẽ mở ra thật êm ái và dịu dàng.',
  'Cỏ 4 lá đã vào vị trí! Độ may mắn của em hôm nay chính thức chạm mốc 100%+.',
  'Anh chúc những ngày bình thường của em cũng ấm áp và ngọt ngào như ngày sinh nhật.',
  'Gói bảo hành may mắn anh tặng đang chạy ngầm 24/7 — yên tâm tiến bước em nhé!',
  'Nếu có lúc hơi mệt, cứ quay lại đây xoa đầu mèo và thở chậm vài nhịp em nha.',
  'Anh chúc em gặp toàn người tử tế, làm việc gì cũng thuận lợi bất ngờ.',
  'Năm mới anh chúc em giàu sức khỏe, giàu tiếng cười và giàu luôn cả thời gian tận hưởng.',
  'Một cái ôm tinh thần siêu to anh gửi em: Em xứng đáng được yêu thương thật nhiều!',
  'Mèo đã vẫy tay 3 cái — vận xui tự động biến mất, vận may tăng tốc tối đa cho em!',
];

export interface ValidityWindow {
  startIso: string;
  startFormatted: string;
  endFormatted: string;
  serialCode: string;
  daysLeft: number;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatDateVN(date: Date): string {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function getValidityWindow(startIsoInput?: string): ValidityWindow {
  const start = startIsoInput ? new Date(startIsoInput) : new Date();
  const validStart = Number.isNaN(start.getTime()) ? new Date() : start;

  const end = new Date(validStart);
  end.setDate(end.getDate() + 365);

  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  const elapsedDays = Math.max(0, Math.floor((now.getTime() - validStart.getTime()) / msPerDay));
  const daysLeft = Math.max(1, 365 - elapsedDays);

  const year = validStart.getFullYear();
  const month = pad2(validStart.getMonth() + 1);
  const day = pad2(validStart.getDate());

  return {
    startIso: validStart.toISOString(),
    startFormatted: formatDateVN(validStart),
    endFormatted: formatDateVN(end),
    serialCode: `LUCK-${year}-${month}${day}-100%`,
    daysLeft,
  };
}
