# Bill of Materials

Simple op-amp distortion pedal for electric guitar. Soft-clipping in the feedback loop, no tone stack.

## Parts from the original cart (used)

| Ref | Qty | Value / part | Original SKU | Notes |
| --- | ---: | --- | --- | --- |
| R1, R2, R4, R5 | 4 | 10k 1/4W metal film | A-7636 | 6 spares left in the strip |
| C4 | 1 | 220nF 100V film | A-1174 | input coupling |
| C3, C5, C6 | 3 | 100nF 100V film | A-1087 | PSU bypass, gain bass cap, output coupling |
| C2 | 1 | 10uF 50V electrolytic/polymer | A-8062 | Vref filter |
| C1 | 1 | 100uF 50V electrolytic/polymer | A-8061 | PSU bulk |
| C7 | 1 | 62pF ceramic | A-4043 | HF rolloff in feedback |
| D1 | 1 | 1N4148 diode | A-157 | soft-clip pair, leg 1 |
| RV1 | 1 | 500k linear potentiometer | A-3631 | Drive |
| RV3 | 1 | 100k linear potentiometer | A-2907 | Volume |
| SW1 | 1 | 3PDT latching footswitch | A-4804 | true bypass |
| U1 socket | 1 | 8-pin DIP socket | A-001 | |
| U1 | 1 | TL072 dual op-amp | A-037 | only half A is used |
| J_IN, J_OUT | 2 | 6.35mm mono jack | A-4556 | |
| J_POWER | 1 | 9V battery snap | A-656 | |

## Parts from the original cart (NOT used in this design)

| Ref | Qty | Value / part | Original SKU | Notes |
| --- | ---: | --- | --- | --- |
| - | 1 | 20k linear potentiometer | A-3626 | no tone control in this simple design |
| - | 1 | 9V battery clip with barrel jack plug | A-952 | only needed if you add a DC barrel jack to the enclosure |

## Additional parts to purchase

| Ref | Qty | Value / part | Purpose |
| --- | ---: | --- | --- |
| R3 | 1 | 1M resistor | input bias to Vref |
| D2 | 1 | 1N4148 diode | second leg of soft-clip pair |
| LED1 | 1 | 3mm or 5mm red LED | effect-on indicator |

That is the entire shopping list of additions: one resistor, one diode, one LED.

## Circuit notes

- **Topology**: non-inverting op-amp gain stage with anti-parallel 1N4148 diodes inside the feedback loop (Tube-Screamer-style soft clipping). Half of the TL072 is unused and parked as a unity follower at Vref.
- **Gain range**: 1 + Rfeedback / R4. With R4 = 10k and a 500k drive pot, gain sweeps from 1x (clean) to ~51x. Diodes start clipping above roughly ~0.6V at the inverting input, which is most of the pot's travel for a typical guitar level.
- **Bass response**: C5 (100nF) in series with R4 (10k) sets a -3dB corner at ~159Hz. Below that, gain falls toward unity, which keeps the low strings tight and prevents flubby distortion.
- **HF rolloff**: C7 (62pF) across the feedback path tames any high-frequency harshness from clipping.
- **Power**: 9V battery only (no reverse-polarity diode and no DC jack are included). If you add a 2.1mm center-negative barrel jack later, drop a 1N5817 in series with V+ for protection.
- **Tolerances**: 0.1% metal-film resistors are far more precision than this circuit needs. 1% or even 5% is fine for any added parts.
