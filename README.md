# Simple Distortion Pedal (tscircuit)

A through-hole tscircuit layout for a simple op-amp distortion pedal for electric guitar. Drive + Volume, soft-clipping diodes in the feedback loop, true bypass.

This design reuses almost everything in the original parts cart. The only extra components needed are:

- 1x 1M resistor
- 1x extra 1N4148 diode
- 1x red LED

The 20k pot from the original cart is not used (no tone control in this simplified design).

See `BOM.md` for the full parts list and design notes.

## Run

### Stock tscircuit dev viewer (PCB / Schematic / 3D / Assembly fab drawing)

```sh
npm install
npm run dev
```

Open the URL the CLI prints — usually `http://localhost:3020/#file=index.tsx` or `:3021`.

### Build guide viewer (PCB / Schematic / 3D + step-by-step assembly tab)

```sh
npm run guide
```

Then open <http://localhost:3030/viewer/index.html>. This is a separate React page that wraps the tscircuit views with a fourth tab containing a clickable, persistent step-by-step build guide. State (current step, checkbox progress) is saved per browser via `localStorage`.

## Verify

```sh
npm run typecheck
npm run check       # netlist + placement DRC
npm run build:circuit
```
