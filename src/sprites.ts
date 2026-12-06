export const palette: Record<string, string> = {
  K: "#0b0b0b",
  D: "#1b1b20",
  G: "#2c2c33",
  H: "#43434c",
  S: "#3b2470",
  T: "#5b4a8f",
  P: "#7c3aed",
  L: "#a78bfa",
  V: "#d4c8fb",
  W: "#f2efe8",
};

export const sprites = {
  hero: [
    "...KKKKKKKKKKKKKKKK...",
    "..KVVVVVVVVVVVVVVVVK..",
    ".KVVWWWWWVVVVVVVVVVLK.",
    ".KVWLLLLLLLLLLLLLLPPK.",
    ".KVLLLLLLLLLLLLLLLPPK.",
    ".KVLLLLLLLLLLLLLLLPPK.",
    ".KVLLSSSSSSSSSSSSLPPK.",
    ".KVLSTPPPPTTTTTPTSPPK.",
    ".KVLSTPTTTTTTTTTTSPPK.",
    ".KVLSTTTTTTTTTTTTSPPK.",
    ".KVLSTTTTTTTTTTTTSPPK.",
    ".KVLSGGGGGGGGGGGGSPPK.",
    ".KVLLSSSSSSSSSSSSLPPK.",
    ".KVLPPPPPPPPPPPPPPPPK.",
    ".KVLLLLLLLLLLLLLLLPPK.",
    ".KVPPPPPPPPPPPPPPPPPK.",
    "..KPPTTTTTTTTTTTTTPK..",
    ".KGGHGGHGGWWGGHDDDGDK.",
    "KHGGHGGGHGDDGPLDDDGDDK",
    "KHGGHGGGHGDDGTPDDDGDDK",
    "KHGGHGGGGHDDDDGDDDGDDK",
    "KHGGHGGGGGDDGGGDDDGDDK",
    "KHGGHGGGGGGGGGGDDDGDDK",
    "KHGGHGGGGGHGGGGDDDGDDK",
    "KHGGHGGGGGGGGGGDDDGDDK",
    "KDDDHGGGGGGGGGGDDDDDDK",
    "KDDDDDDDDDDDDDDDDDDDDK",
    ".KKKKHGGGGDGGGGDDKKKK.",
    "....KHGGGGDGGGGDDK....",
    "....KHGGGGDGGGGDDK....",
    "....KHGGGGDGGGGDDK....",
    "....KHGGGGDGGGGDDK....",
    "....KHGGGGDGGGGDDK....",
    "....KHGGGGDGGGGDDK....",
    "....KVVWVVKKVVWVVK....",
    "...KWWWWVVVWWWWVVVK...",
    "...KTTTTTTTTTTTTTTK...",
    "....KKKKKKKKKKKKKK....",
  ],
  rack: [
    "KKKKKKKKKKKKKK",
    "KGGGGGGGGGGGGK",
    "KGHHHHHHHHHHGK",
    "KGDDDDDDDLDPGK",
    "KGHHHHHHHHHHGK",
    "KGGGGGGGGGGGGK",
    "KGHHHHHHHHHHGK",
    "KGDDDDDDDPDLGK",
    "KGHHHHHHHHHHGK",
    "KGGGGGGGGGGGGK",
    "KGHHHHHHHHHHGK",
    "KGDDDDDDDLDPGK",
    "KGHHHHHHHHHHGK",
    "KGGGGGGGGGGGGK",
    "KKKKKKKKKKKKKK",
    ".KK........KK.",
  ],
  laptop: [
    "..KKKKKKKKKKKKKK..",
    "..KGGGGGGGGGGGGK..",
    "..KGDDDDDDDDDDGK..",
    "..KGDLLLLDDDDDGK..",
    "..KGDDDPPPPPDDGK..",
    "..KGDDLLLDDDDDGK..",
    "..KGDDDDPPPPDDGK..",
    "..KGDDPDDDDDDDGK..",
    "..KGGGGGGGGGGGGK..",
    ".KKKKKKKKKKKKKKKK.",
    "KHHHHHHHHHHHHHHHHK",
    "KKKKKKKKKKKKKKKKKK",
  ],
  grass: [
    "KKKKKKKKKKKK",
    "KLLPLLLLPLLK",
    "KPPLPPPLPPPK",
    "KPGPPGPPPGPK",
    "KGHGGGHGGGGK",
    "KGGGHGGGGHGK",
    "KHGGGGGHGGGK",
    "KGGHGGGGGGHK",
    "KGGGGHGGHGGK",
    "KHGGGGGGGGGK",
    "KGGHGGHGGGHK",
    "KKKKKKKKKKKK",
  ],
  crystal: [
    "KKKKKKKKKKKK",
    "KWWWVWWWWWWK",
    "KWVWWWWPWWVK",
    "KWWWWWPLPWWK",
    "KWWVWPLVLPWK",
    "KWWWWPLLLPWK",
    "KWWWWWPLPWWK",
    "KWVWWWWPWWWK",
    "KWWWWWWWWVWK",
    "KWWVWWWWWWWK",
    "KWWWWWVWWWWK",
    "KKKKKKKKKKKK",
  ],
  folder: [
    "KKKKKKK...........",
    "KLLLLLLK..........",
    "KLLLLLLLKKKKKKKKKK",
    "KLLLLLLLLLLLLLLLLK",
    "KPPPPPPPPPPPPPPPPK",
    "KPPPPPPPPPPPPPPPPK",
    "KPPPPWWWWWWWWPPPPK",
    "KPPPPWKKKKKKWPPPPK",
    "KPPPPWWWWWWWWPPPPK",
    "KPPPPPPPPPPPPPPPPK",
    "KPPPPPPPPPPPPPPPPK",
    "KSSSSSSSSSSSSSSSSK",
    "KKKKKKKKKKKKKKKKKK",
  ],
} satisfies Record<string, string[]>;

export type SpriteName = keyof typeof sprites;

export function spriteRects(name: SpriteName) {
  const rows = sprites[name];
  const rects: { x: number; y: number; w: number; fill: string }[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x]!;
      let end = x + 1;
      while (end < row.length && row[end] === c) end++;
      if (c !== ".") rects.push({ x, y, w: end - x, fill: palette[c]! });
      x = end;
    }
  });
  return { width: Math.max(...rows.map((r) => r.length)), height: rows.length, rects };
}
