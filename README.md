# The Cat Clearly Did Not Knock Over That Mug

[![make.fun competition](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![make.fun rank](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/mikeytenji/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/rank.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)
[![make.fun reward](https://make.fun/badge/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/mikeytenji/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22/reward.svg)](https://make.fun/bounty/u-bryanphan-the-cat-clearly-did-not-knock-over-that-f5637f22)

A single square picture for the make.fun bounty. A chubby orange
tabby sits bolt upright on a sunlit kitchen table, one paw raised
mid-gesture, huge innocent eyes fixed on somewhere far above the
scene -- while a red mug lies on its side beside him, coffee still
pooling and splashing across the wood. The one detail that ruins
the alibi: a single drop of coffee hanging from his chin. He has
never seen that mug before. The croissant on its plate behind the
spill only makes the calm breakfast staging funnier. No captions;
the face, the raised paw and the chin drop tell the whole story.

## How it works

`main.ts` is a small Node/TypeScript program. It locates `entry.png`
(1024x1024, under 1 MiB) beside itself, validates the PNG signature,
the exact dimensions from the IHDR header, and the size limit, then
copies the artwork byte-for-byte to `entry.png` inside
`MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is unset),
resolving absolute and relative output paths correctly and verifying
the copied bytes match the source exactly.

## License

MIT — see `LICENSE`.
