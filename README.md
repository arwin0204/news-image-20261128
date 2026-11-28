# The World in One Day — 28 November 2026

Entry for the make.fun bounty **news-image-20261128**: one image summing up
the world's news of Saturday 28 November 2026.

## The image

A newspaper-style front page, drawn from scratch with Pillow in this session.
The masthead names the day — **SATURDAY · 28 NOVEMBER 2026** — and six
story tiles cover the day across regions and fields:

1. **Taiwan** — voters back bringing back nuclear power in a referendum
   (7.4m to 4.6m); KMT takes 11 of 22 local races, DPP 10.
2. **Spain** — final campaign day before Sunday's snap election; the PP
   leads the polls and Vox could enter government.
3. **Ukraine** — Russian drone strikes kill at least 10 civilians; Russia
   says it shot down 1,246 Ukrainian drones overnight.
4. **Gaza** — an Israeli strike on an MSF clinic kills two staff; MSF is
   "outraged", Israel says the men were Hamas.
5. **Afghanistan** — a school blast in Kunar kills 7 pupils, dozens more hurt.
6. **Australia** — Victoria votes in its state election.

Sources: AP, BBC, Reuters, Al Jazeera, CNA, MSF.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). The output is
deterministic: two runs produce byte-identical files.

## Files

- `entry.png` — the entry image (1024×1024 PNG, under 1 MiB)
- `main.ts` — the entry program
- `LICENSE` — MIT
