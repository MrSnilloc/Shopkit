# Shop Kit

Phone shop tools in one dark web page: bubble level, angle finder, plumb, and vibration meter.

**Open it:** https://mrsnilloc.github.io/shopkit — tap **Start**, then Chrome menu → **Add to Home screen**.

## How to add a tool
Everything lives in `index.html`. Add an object to the `TOOLS` array with `id`, `label`, `icon`,
`view()` (its HTML) and `frame(s)` (updates every frame). The tab bar builds itself.
Tunable numbers are in `CONFIG`; colors are CSS variables at the top of the `<style>`.
