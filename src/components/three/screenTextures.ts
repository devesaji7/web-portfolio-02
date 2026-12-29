import { media } from "@/lib/media";

const font = (weight: number, size: number) => `${weight} ${size}px "Plus Jakarta Sans Variable", sans-serif`;

function load(key: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = media(key);
  });
}

function cover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, w: number, h: number, radius = 0) {
  const scale = Math.max(w / image.width, h / image.height);
  const sw = w / scale;
  const sh = h / scale;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();
  ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 3, sw, sh, x, y, w, h);
  ctx.restore();
}

function box(ctx: CanvasRenderingContext2D, fill: string, x: number, y: number, w: number, h: number, r = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color: string, weight = 700) {
  ctx.fillStyle = color;
  ctx.font = font(weight, size);
  ctx.fillText(value, x, y);
}

function sheet() {
  const canvas = document.createElement("canvas");
  canvas.width = 390;
  canvas.height = 820;
  return { canvas, ctx: canvas.getContext("2d")! };
}

export async function buildScreens() {
  await document.fonts?.ready;
  const [athlete, travel, room] = await Promise.all([load("athlete"), load("travel"), load("room")]);

  const sport = sheet();
  const sky = sport.ctx.createLinearGradient(0, 0, 0, 820);
  sky.addColorStop(0, "#0f93de");
  sky.addColorStop(1, "#bfe6fb");
  box(sport.ctx, sky as unknown as string, 0, 0, 390, 820);
  box(sport.ctx, "#f0602b", 95, 130, 250, 250, 125);
  const height = 560;
  const width = (athlete.width / athlete.height) * height;
  sport.ctx.drawImage(athlete, (390 - width) / 2, 80, width, height);
  text(sport.ctx, "Courtside", 28, 92, 26, "#fff", 800);
  sport.ctx.save();
  sport.ctx.translate(34, 626);
  sport.ctx.rotate(-0.07);
  box(sport.ctx, "#111", -6, -48, 236, 62);
  text(sport.ctx, "LIVE THE", 6, -3, 46, "#fff", 800);
  box(sport.ctx, "#f0452b", 40, 16, 190, 64);
  text(sport.ctx, "GAME!", 52, 64, 48, "#fff", 800);
  sport.ctx.restore();
  box(sport.ctx, "#fff", 28, 728, 334, 58, 29);
  box(sport.ctx, "#111", 34, 734, 150, 46, 23);
  text(sport.ctx, "Get started", 54, 763, 17, "#fff");

  const trip = sheet();
  box(trip.ctx, "#f4f4f1", 0, 0, 390, 820);
  text(trip.ctx, "9:41", 34, 40, 18, "#111");
  text(trip.ctx, "Find the", 28, 122, 44, "#141414", 800);
  box(trip.ctx, "#d8fa5a", 24, 138, 182, 52);
  text(trip.ctx, "perfect", 28, 178, 44, "#141414", 800);
  text(trip.ctx, "place", 218, 178, 44, "#141414", 800);
  box(trip.ctx, "#fff", 24, 214, 342, 54, 27);
  text(trip.ctx, "Start your search", 48, 248, 17, "#999", 500);
  cover(trip.ctx, travel, 24, 290, 342, 290, 26);
  box(trip.ctx, "#fff", 36, 508, 318, 60, 16);
  text(trip.ctx, "Lagoon Lodge", 52, 545, 19, "#111", 800);
  text(trip.ctx, "$220", 288, 545, 21, "#111", 800);
  cover(trip.ctx, room, 24, 596, 165, 120, 20);
  cover(trip.ctx, travel, 201, 596, 165, 120, 20);
  box(trip.ctx, "#161616", 24, 738, 342, 58, 29);
  box(trip.ctx, "#d8fa5a", 30, 744, 110, 46, 23);
  text(trip.ctx, "Home", 60, 773, 16, "#111");
  text(trip.ctx, "Trips     Saved", 176, 773, 16, "#fff");

  const money = sheet();
  box(money.ctx, "#111214", 0, 0, 390, 820);
  text(money.ctx, "9:41", 34, 40, 18, "#fff");
  text(money.ctx, "Available today", 28, 110, 17, "#999", 500);
  text(money.ctx, "€482,190", 26, 164, 54, "#fff", 800);
  box(money.ctx, "#f7dc3f", 28, 188, 160, 32, 16);
  text(money.ctx, "+4.2% this week", 44, 210, 15, "#111");
  [70, 98, 86, 130, 118, 160, 146, 190].forEach((h, i) => box(money.ctx, i > 5 ? "#f7dc3f" : "#3a4450", 28 + i * 43, 450 - h, 34, h));
  box(money.ctx, "#f6f6f4", 0, 484, 390, 336, 34);
  text(money.ctx, "Needs a decision", 28, 532, 21, "#111", 800);
  [["Payroll run", "€96,400"], ["Atlas invoice", "€12,080"], ["VAT filing", "€31,552"]].forEach(([a, b], i) => {
    text(money.ctx, a, 28, 584 + i * 50, 17, "#333", 500);
    text(money.ctx, b, 272, 584 + i * 50, 17, "#111");
    box(money.ctx, "#ddd", 28, 602 + i * 50, 334, 1);
  });
  box(money.ctx, "#111214", 28, 734, 334, 56, 28);
  text(money.ctx, "Review all", 148, 769, 17, "#fff");

  const card = document.createElement("canvas");
  card.width = 420;
  card.height = 130;
  const c = card.getContext("2d")!;
  box(c, "#fff", 0, 0, 420, 130, 26);
  cover(c, athlete, 16, 16, 98, 98, 18);
  box(c, "#e8262e", 130, 22, 56, 26, 8);
  text(c, "Live", 143, 41, 15, "#fff");
  text(c, "Tennis Open 2026", 130, 78, 24, "#111", 800);
  text(c, "Centre Court · 17.2k", 130, 108, 17, "#777", 500);

  return { sport: sport.canvas, trip: trip.canvas, money: money.canvas, card };
}
