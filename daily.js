// What changes at midnight. The same day gives the same puzzles to everybody, and nothing has to be downloaded.
const Daily = (() => {
  const of = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  // The next one on the list each day, so nothing comes back before the list is finished
  const pick = (list, day = of(), skip = 0) => list[(day + skip) % list.length];
  // Dice that fall the same way all day long
  const dice = (name, day = of()) => {
    let s = day | 0; for (const c of name) s = Math.imul(s ^ c.charCodeAt(0), 2654435761) ^ s >>> 13;
    const roll = () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return Object.assign(roll, { one: a => a[Math.floor(roll() * a.length)], mix: a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(roll() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; } });
  };
  return { of, pick, dice };
})();
