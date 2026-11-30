# washing-machine-says

The funniest thing your washing machine would say — one short first-person line from the machine, wounded about the lint filter, then smug.

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/hungndp/washing-machine-says/rank.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/hungndp/washing-machine-says/reward.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

> You never clean my lint filter. Fine, I've been saving it. One day I'll knit a better owner.

Entry for the [make.fun bounty "The Funniest Thing Your Washing Machine Would Say"](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) — free, $2, closes 2026-12-02T15:40Z.

`main.ts` (Node stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), gated to the kit's rule: UTF-8 text, 1–280 characters, single line.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/washing-out node main.ts
cat /tmp/washing-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
