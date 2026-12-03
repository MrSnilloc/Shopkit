# Shop Kit

Phone shop tools in one dark web page. Opens on a grid of tools (level, angle finder, plumb, vibration meter, sound meter, bend calc, weight calc, drill & tap chart, PEM chart, weld nuts, couplings, ruler); long-press a tile to rearrange the grid; each tool runs full screen with a close button, and the phone's back gesture returns to the grid.

**Open it:** https://mrsnilloc.github.io/shopkit — tap **Start**, then Chrome menu → **Add to Home screen**.

## How to add a tool
Everything lives in `index.html`. Add an object to the `TOOLS` array with `id`, `label`, `icon`,
`view()` (its HTML) and `frame(s)` (updates every frame). Add `bare:true` for a tool that uses the whole screen and draws its own close button,
`mount()` to wire up inputs, `act()` for its own buttons. The home grid builds itself.
Tunable numbers are in `CONFIG`; colors are CSS variables at the top of the `<style>`.

## Updates and offline
`sw.js` loads the newest files from GitHub every time the app opens and saves a copy;
with no signal (or after 4 seconds of weak signal) it uses the saved copy.
**When releasing a change, bump `VERSION` near the top of the script in `index.html`**,
so an open app shows the "New version ready" bar.
