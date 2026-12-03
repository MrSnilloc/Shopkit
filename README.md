# Shop Kit

Phone shop tools in one dark web page: bubble level, angle finder, plumb, plus a More tab with vibration meter, bend calculator (with part and flat-pattern drawing) and an on-screen ruler.

**Open it:** https://mrsnilloc.github.io/shopkit — tap **Start**, then Chrome menu → **Add to Home screen**.

## How to add a tool
Everything lives in `index.html`. Add an object to the `TOOLS` array with `id`, `label`, `icon`,
`view()` (its HTML) and `frame(s)` (updates every frame). Add `more:true` to put it in the More grid,
`mount()` to wire up inputs, `act()` for its own buttons. The tab bar and More grid build themselves.
Tunable numbers are in `CONFIG`; colors are CSS variables at the top of the `<style>`.
