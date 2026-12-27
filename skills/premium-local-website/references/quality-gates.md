# Quality Gates

The site is not done until every gate passes. Write results with evidence in `qa-report.md`. "PASS" without evidence is a fail.

## How to check

Run the site and take screenshots at 390x844 and 1440x900: first screen, every section, and the full page. Scroll through pinned scenes and capture at 0, 25, 50, 75 and 100%. Look at the images yourself. If a separate reviewer agent is available, give it only the screenshots with the business name and phone hidden, and ask it to name the trade and describe the layout. If you cannot take screenshots, mark visual gates NOT VERIFIED and tell the user.

## Gates

| Gate | Test | Fails if |
|---|---|---|
| Swap | Replace name and trade with another (plumber to roofer). List what breaks. | Only words and pictures would need changing. Structure and signature interaction must break. |
| Silhouette | Draw the page outline as plain blocks (or blur the full-page screenshot). | It matches the banned stack, or three neighbouring blocks have the same shape and composition. |
| Button | Crop all buttons onto one view. | They could come from a UI kit: generic pill, gradient, glow, soft shadow, stock icon. |
| Motion | List every animation with the process it explains. | Any entry is empty, or fade-up is the main motion. |
| Section | Inspect services, proof, process, area. | Any defaults to equal cards, quote boxes or numbered circles. |
| Screenshot | Ask of each screen: "Could a generic AI local-business generator have made this?" | Yes, or unsure. Redesign that screen, not just its colours. |
| Five seconds | First phone screen only. | Trade, place or how to call is unclear. |
| Emergency | From any scroll position, try to call. | More than one tap, or it requires finishing an interaction. |
| Truth | Trace every claim, number and review to the facts block. | Untraceable and not labelled sample. |

Fix, re-shoot, re-test. If Swap or Silhouette fails twice, the concept is weak: return to concept-engine.md and tell the user.

## Function and performance

- [ ] 360px: no horizontal scroll, clipped text or covered controls
- [ ] All `tel:`, links, tools and form states work
- [ ] Keyboard usable, focus visible, contrast passes, alt text present
- [ ] Reduced motion shows complete content
- [ ] Animation failure or slow network still shows content and phone
- [ ] Throttled phone test (4x CPU, slow mobile network): scrolling stays smooth
- [ ] Media and script budgets met (list actual sizes)
- [ ] No console errors, no secrets in files

## Report to the user

State the concept in two lines, what passed, what was not verified, what is sample content, and what needs the owner (real phone, reviews, form endpoint).
