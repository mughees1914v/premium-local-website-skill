# Design Tokens From the Concept

Every value has a source in the niche's materials, place or instruments. Write the source next to it in `concept.md`.

## Colour
- Sample real things (copper, pool plaster, seared bread, car lacquer, safety tags).
- Define `--ground`, `--ink`, `--surface`, one or two `--material`, `--state-before`, `--state-after`, `--action`.
- `--action` is only for the main action.
- Contrast 4.5:1 for body, 3:1 for large text and controls.

## Type
- Take cues from lettering in that world (stamped plates, chalk menus, road signs, service manuals).
- One display face with character, one very readable body face, a third only for real data.
- Inter, Poppins, Montserrat, Roboto, Open Sans, Space Grotesk and system stacks are not defaults; each needs a written reason.
- Body at least 16px on phones; sizes with `clamp()`.

## Shape and space
- One radius logic and one depth logic taken from real objects.
- Spacing follows the layout grammar; vary density between screens.
- Backgrounds are places, materials or plain.

## Button specification (write before building)
```
Object it comes from:
Shape and size (min 48px high):
Material, colour, border, depth:
Icon (drawn for this niche, or none):
Label in the customer's words:
Hover, press, focus:
Secondary version:
```
Press imitates the object (a switch throws, a tag tears, a key sinks). Glow only where the world physically makes light or heat. Focus stays visible.
