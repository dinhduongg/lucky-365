import type { ValidityWindow } from "../data/luckContent";

export interface ExportCardOptions {
  recipientName: string;
  activated: boolean;
  validity: ValidityWindow;
  luckTaps: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawClover(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  leafRadius: number,
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  const offsets = [
    [-leafRadius * 0.72, -leafRadius * 0.72, "#6CD3AB"],
    [leafRadius * 0.72, -leafRadius * 0.72, "#4EC297"],
    [-leafRadius * 0.72, leafRadius * 0.72, "#57C99F"],
    [leafRadius * 0.72, leafRadius * 0.72, "#7EE0B9"],
  ] as const;

  offsets.forEach(([ox, oy, color]) => {
    ctx.beginPath();
    ctx.arc(ox, oy, leafRadius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // Little stem
  ctx.beginPath();
  ctx.moveTo(0, leafRadius * 0.6);
  ctx.quadraticCurveTo(
    leafRadius * 0.4,
    leafRadius * 1.9,
    leafRadius * 1.1,
    leafRadius * 2.1,
  );
  ctx.strokeStyle = "#43B389";
  ctx.lineWidth = Math.max(2, leafRadius * 0.28);
  ctx.lineCap = "round";
  ctx.stroke();

  // Warm center dot
  ctx.beginPath();
  ctx.arc(0, 0, leafRadius * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = "#FFF6D6";
  ctx.fill();
  ctx.restore();
}

function drawMiniMascot(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft glow halo
  const halo = ctx.createRadialGradient(0, 0, 18, 0, 0, 118);
  halo.addColorStop(0, "rgba(255, 241, 200, 0.95)");
  halo.addColorStop(0.65, "rgba(255, 224, 210, 0.45)");
  halo.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, Math.PI * 2);
  ctx.fill();

  // Cat body
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#EAD8CE";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 42, 58, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  const drawEar = (dir: number) => {
    ctx.beginPath();
    ctx.moveTo(dir * 22, -46);
    ctx.lineTo(dir * 52, -76);
    ctx.lineTo(dir * 56, -24);
    ctx.closePath();
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(dir * 28, -44);
    ctx.lineTo(dir * 46, -63);
    ctx.lineTo(dir * 48, -32);
    ctx.closePath();
    ctx.fillStyle = "#FFD3C8";
    ctx.fill();
  };
  drawEar(-1);
  drawEar(1);

  // Head
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(0, -14, 62, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forehead peach patch
  ctx.fillStyle = "#FFE3D6";
  ctx.beginPath();
  ctx.ellipse(0, -52, 22, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Happy curved eyes
  ctx.strokeStyle = "#4A3B38";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(-22, -16, 8, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(22, -16, 8, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Blush cheeks
  ctx.fillStyle = "rgba(255, 160, 145, 0.55)";
  ctx.beginPath();
  ctx.ellipse(-36, -4, 11, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(36, -4, 11, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cute smile
  ctx.strokeStyle = "#4A3B38";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-5, -3, 5, 0.15 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(5, -3, 5, 0.1 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Collar + Golden bell
  ctx.strokeStyle = "#FF8E72";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-38, 22);
  ctx.quadraticCurveTo(0, 34, 38, 22);
  ctx.stroke();

  ctx.fillStyle = "#F5C45E";
  ctx.strokeStyle = "#D99E2B";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 32, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Clover held by paw
  drawClover(ctx, 56, 10, 12, 1);

  ctx.restore();
}

function drawWaxSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  activated: boolean,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.14);

  // Outer scalloped ring
  const petals = 16;
  ctx.beginPath();
  for (let i = 0; i < petals * 2; i++) {
    const angle = (i * Math.PI) / petals;
    const radius = i % 2 === 0 ? 64 : 57;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = activated ? "#4EC297" : "#F5C45E";
  ctx.fill();

  // Inner circle
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '700 13px "Quicksand", sans-serif';
  ctx.fillText(activated ? "ĐÃ KÍCH HOẠT" : "CHỜ KÍCH HOẠT", 0, -14);
  ctx.font = '800 22px "Quicksand", sans-serif';
  ctx.fillText(activated ? "100%" : "99%", 0, 8);
  ctx.font = '700 11px "Nunito", sans-serif';
  ctx.fillText("365 NGÀY", 0, 26);

  ctx.restore();
}

export async function exportLuckCardPng(
  options: ExportCardOptions,
): Promise<void> {
  if (typeof document === "undefined") return;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1200;
  const height = 750;
  const dpr = 2;

  const canvas = document.createElement("canvas");
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(dpr, dpr);

  // Outer backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#FFF8EE");
  bgGrad.addColorStop(0.5, "#FFF0E8");
  bgGrad.addColorStop(1, "#E8F7F0");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Ambient pastel blobs
  const drawBlob = (x: number, y: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  drawBlob(180, 120, 260, "rgba(255, 198, 178, 0.35)");
  drawBlob(1040, 620, 280, "rgba(166, 235, 206, 0.42)");
  drawBlob(980, 120, 210, "rgba(246, 219, 152, 0.32)");

  // Main VIP Card container
  const cardX = 54;
  const cardY = 48;
  const cardW = width - 108;
  const cardH = height - 96;

  ctx.save();
  ctx.shadowColor = "rgba(204, 146, 122, 0.22)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.fill();
  ctx.restore();

  // Golden-cream inner border
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.strokeStyle = "#F2DDD0";
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, cardX + 16, cardY + 16, cardW - 32, cardH - 32, 26);
  ctx.strokeStyle = "rgba(245, 196, 94, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Decorative background clovers
  drawClover(ctx, 140, 610, 16, 0.35);
  drawClover(ctx, 1060, 130, 14, 0.42);
  drawClover(ctx, 790, 595, 11, 0.32);

  // Top VIP badge pill
  drawRoundedRect(ctx, 104, 96, 372, 44, 22);
  ctx.fillStyle = "#FFF5D6";
  ctx.fill();
  ctx.strokeStyle = "#F5C45E";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#B07619";
  ctx.font = '700 18px "Quicksand", sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText("✦  VIP LUCK PASS • BẢO HÀNH 365 NGÀY", 128, 119);

  // Serial pill on top right
  ctx.fillStyle = "#8C7A74";
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText(options.validity.serialCode, width - 106, 119);
  ctx.textAlign = "left";

  // Main Headline
  ctx.fillStyle = "#4A3B38";
  ctx.font = '700 46px "Quicksand", sans-serif';
  ctx.fillText("Gói May Mắn 100%", 104, 198);

  ctx.fillStyle = "#FF8E72";
  ctx.font = '700 24px "Quicksand", sans-serif';
  ctx.fillText("Quà Sinh Nhật Trọn Năm • Chữa Lành & An Yên", 104, 245);

  // Recipient Name Box
  drawRoundedRect(ctx, 104, 286, 610, 102, 22);
  ctx.fillStyle = "#FFFBF5";
  ctx.fill();
  ctx.strokeStyle = "#F2E2D7";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#8E7C76";
  ctx.font = '700 15px "Nunito", sans-serif';
  ctx.fillText("DÀNH TẶNG", 132, 316);

  const displayName = options.recipientName.trim() || "Lê Xuân Nhật Quang";
  ctx.fillStyle = "#4A3B38";
  ctx.font = '700 34px "Quicksand", sans-serif';
  ctx.fillText(displayName.slice(0, 28), 132, 358);

  // Luck Meter section
  ctx.fillStyle = "#6E5D58";
  ctx.font = '700 17px "Nunito", sans-serif';
  ctx.fillText("CHỈ SỐ MAY MẮN CẢ NĂM", 104, 428);

  ctx.fillStyle = options.activated ? "#37A77E" : "#E08E26";
  ctx.font = '800 22px "Quicksand", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText(options.activated ? "100% MAXED ✨" : "99% SẴN SÀNG", 714, 428);
  ctx.textAlign = "left";

  // Track
  drawRoundedRect(ctx, 104, 450, 610, 26, 13);
  ctx.fillStyle = "#F3EAE3";
  ctx.fill();

  // Fill
  const fillW = options.activated ? 610 : 596;
  drawRoundedRect(ctx, 104, 450, fillW, 26, 13);
  const barGrad = ctx.createLinearGradient(104, 450, 714, 450);
  barGrad.addColorStop(0, "#52C49A");
  barGrad.addColorStop(0.55, "#7ADCB5");
  barGrad.addColorStop(1, "#F5C45E");
  ctx.fillStyle = barGrad;
  ctx.fill();

  // Validity & Perks summary strip
  drawRoundedRect(ctx, 104, 504, 610, 92, 20);
  ctx.fillStyle = "#F3FBF7";
  ctx.fill();
  ctx.strokeStyle = "#CDEEE0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#2F8F6B";
  ctx.font = '700 15px "Nunito", sans-serif';
  ctx.fillText("THỜI HẠN BẢO HÀNH (365 NGÀY)", 130, 533);

  ctx.fillStyle = "#4A3B38";
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText(
    `${options.validity.startFormatted}  →  ${options.validity.endFormatted}`,
    130,
    568,
  );

  // Mascot & Wax Seal on the right
  drawMiniMascot(ctx, 935, 290);
  drawWaxSeal(ctx, 955, 515, options.activated);

  // Footer blessing
  ctx.fillStyle = "#7D6B66";
  ctx.font = '600 17px "Nunito", sans-serif';
  ctx.fillText(
    "“Chúc mừng sinh nhật! Chúc 365 ngày tới luôn dịu dàng và ngập tràn may mắn.”",
    104,
    646,
  );

  if (options.luckTaps > 0) {
    ctx.textAlign = "right";
    ctx.fillStyle = "#D4674C";
    ctx.font = '700 15px "Nunito", sans-serif';
    ctx.fillText(
      `+${options.luckTaps} lượt xoa đầu mèo buff luck`,
      width - 106,
      646,
    );
    ctx.textAlign = "left";
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "goi-may-man-100-phan-tram.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      resolve();
    }, "image/png");
  });
}
