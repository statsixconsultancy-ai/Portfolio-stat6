import sharp from "sharp";
const d = "public/work/";
const m = await sharp(d + "indie2-desktop.png").metadata();
console.log(m.width, m.height);
await sharp(d + "indie2-desktop.png").extract({ left: 0, top: 0, width: 1420, height: 890 }).resize(1440, 900, { fit: "fill" }).toFile(d + "indie-desktop.png");
const mm = await sharp(d + "indie2-mobile.png").metadata();
console.log(mm.width, mm.height);
await sharp(d + "indie2-mobile.png").toFile(d + "indie-mobile.png");
