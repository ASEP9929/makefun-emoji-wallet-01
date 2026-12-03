// One Emoji for Your Wallet Today
// Writes exactly one emoji to /output/entry.txt — nothing else.
//
// Final pick: dotted-line face. The wallet is a ghost — an outline with
// nothing inside it. Funnier and more painfully accurate than the obvious
// money-flying pick: it does not say money left, it says there is barely
// a wallet left at all. Every trader reads it instantly: fading away,
// empty, invisible balance.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🫥";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, EMOJI, "utf8");
