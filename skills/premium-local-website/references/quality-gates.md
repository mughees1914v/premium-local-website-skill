# Quality Gates

Not done until every gate passes, with evidence in `qa-report.md`. "PASS" without evidence is a fail.

## Skeleton log (keeps every site different)

Log file: `~/.premium-local-website/skeletons.md`, or `skeletons.md` in the project if you cannot write there. One entry per site:

```
Business, niche, date
Blocks in order, each as shape (full-bleed scene, side rail, table, map, split, single object, list...)
Phone layout
Signature interaction
Palette source, display face, button object
```

Read it while planning the skeleton, before making images. Redesign if the new site repeats an earlier signature interaction, or shares more than half of its block sequence or two or more of palette source, display face and button object. Append the entry when the site is done.

## How to check
Screenshot at 390x844 and 1440x900: first screen, each section, full page, and pinned scenes at 0, 50 and 100%. Look at them. If a reviewer agent is available, show it only screenshots with name and phone hidden. If you cannot screenshot, mark visual gates NOT VERIFIED.

## Gates
| Gate | Fails if |
|---|---|
| Swap | Changing only words and pictures would turn it into another niche's site |
| Skeleton | Matches the banned stack, the log, or three neighbouring blocks share a shape |
| Phone | The phone page is a column of identical blocks or card sliders |
| Button | Any button could come from a UI kit |
| Motion | An animation explains no process, or fade-up is the main motion |
| Section | Services, menu, proof or process default to equal cards or numbered circles |
| Screenshot | Any screen could come from a generic AI site generator, or you are unsure |
| Five seconds | First phone screen leaves niche, place or action unclear |
| Action | The main action needs more than one tap from anywhere, or finishing an interaction |
| Scroll story | With video: it does not move forward with scroll, freeze on stop and reverse on scroll up, or it stutters on a throttled phone |
| Preview | The local link does not open, or the user has no easy way to reopen it |
| Truth | A claim, number or review is untraceable and not labelled sample |

Fix, re-shoot, re-test. If Swap or Skeleton fails twice, the concept is weak: rework the concept and layout yourself, without stopping, and mention it in the final message.

## Function
- [ ] 360px has no horizontal scroll, clipping or covered controls
- [ ] All links, tools and form states work
- [ ] Keyboard, focus, contrast and alt text are fine
- [ ] Reduced motion and failed animation still show everything
- [ ] Smooth on a throttled phone test
- [ ] Budgets met, with sizes listed
- [ ] No console errors, no secrets in files

## Final message
The concept in two lines, what passed, what was not verified, what is sample content, what the owner must supply.
