# Design Tokens From the Concept

Every token needs a source in the trade's materials, environment or instruments. Write the source next to the value in `concept.md`. "Looks modern" is not a source.

## Colour

- Sample from real things: copper pipe, PVC cement purple, attic insulation, pool plaster, breaker-panel grey, safety tags.
- Define: `--ground`, `--ink`, `--surface`, one or two `--material` colours, `--state-problem`, `--state-resolved`, `--call`.
- `--call` is reserved for call actions.
- If the concept has a change of state, the palette changes with it.
- Check contrast: 4.5:1 body text, 3:1 large text and controls. Never rely on colour alone.

## Type

- Choose from the concept's printed or physical lettering: stamped plates, work orders, road signs, nameplates, hand-marked chalk, service manuals.
- One face with character for display, one highly readable face for body. A third only for real data (readings, part numbers).
- Inter, Poppins, Montserrat, Roboto, Open Sans, Space Grotesk and system stacks are not defaults. Use one only with a written concept reason.
- Body 16px minimum on phones. Set a scale with `clamp()` and keep to it.

## Shape, space, surface

- One radius logic taken from real objects (pipe: full round ends; sheet metal: folded 2px; tile: square with grout gaps).
- One border and one depth logic: stamped, inset, printed, bolted, or flat. Do not mix.
- Spacing follows the layout grammar (a tile grid, a floor height, a ruler). Vary density: some screens open, some packed with detail.
- Backgrounds are places or materials, or plain. No decorative gradients, blobs or noise.

## Button specification

Write this before building any button:

```
Object it comes from:
Shape and size (min 48px high):
Material and colour:
Border / depth:
Icon (drawn for this trade, or none):
Label (verb in the customer's words):
Hover, press, focus:
Secondary version:
```

Press feedback imitates the object: a switch throws, a valve turns, a tag tears, a key sinks. Glow only where the world physically produces light or heat (status lamp, live wire, pilot flame), small and not pulsing forever. Focus stays clearly visible.
