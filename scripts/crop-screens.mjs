// Cuts one readable area out of each full story screenshot, at close to real size.
// The story shows the crop; it links to the full screen. Run after capture-screenshots.mjs:
//   bun scripts/crop-screens.mjs
// Boxes are [left, top, width, height] in the 1600×900 originals.
import sharp from "sharp";

const dir = "src/assets/work";
const boxes = {
  "hop-today": [360, 160, 690, 360], // Next up card and Your day
  "hop-goals": [370, 210, 1096, 360], // the first two goals
  "hop-calendar": [790, 292, 676, 408], // the end of the week and Today's list
  "mawaheb-workspace": [990, 100, 610, 290], // menu, title and the users total, right to left
  "mawaheb-profiles": [304, 437, 992, 296], // four profile cards
  "safha-home": [380, 0, 1080, 480], // menu and title
};

for (const [name, [left, top, width, height]] of Object.entries(boxes)) {
  await sharp(`${dir}/${name}.png`)
    .extract({ left, top, width, height })
    .png({ compressionLevel: 9 })
    .toFile(`${dir}/${name}-crop.png`);
  console.log(`${name}-crop.png ${width}×${height}`);
}
