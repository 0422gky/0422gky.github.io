# 0422gky.github.io

Hand-written static homepage for Kaiyu Gu. No build step, no dependencies — plain
HTML, one stylesheet, one small script, and hand-drawn SVG figures.

```
index.html              the whole page
assets/styles.css       design tokens, layout, responsive + print rules
assets/site.js          draws the hero trajectories once on load
assets/figures/*.svg    one figure plate per research/project entry
assets/favicon.svg
.nojekyll               makes GitHub Pages serve assets/ verbatim
```

## Preview locally

```bash
cd personal_website
python3 -m http.server 8899
# open http://localhost:8899/
```

Open `index.html` directly with `file://` works too, but a server matches how
GitHub Pages serves it.

## Deploy

GitHub Pages serves `0422gky.github.io` from the repository root, so deploying
is a copy:

```bash
git clone https://github.com/0422gky/0422gky.github.io.git
cd 0422gky.github.io
git rm -r --cached .                      # drop the old Hexo output
rm -rf *                                  # keep .git
cp -r /path/to/personal_website/. .       # includes .nojekyll
git add -A
git commit -m "Replace Hexo blog with academic homepage"
git push origin main
```

Pages redeploys within a minute or two. The old blog had
`<link rel="canonical" href="http://example.com/">` in every page — removing the
old files removes that too.

## Editing

**Add a photo.** Drop a square image (480×480 or larger) at `assets/photo.jpg`,
then in `index.html` replace the monogram tile in the About rail:

```html
<div class="monogram" aria-hidden="true">KG</div>
<!-- becomes -->
<img class="portrait" src="assets/photo.jpg" alt="Kaiyu Gu" width="108" height="108">
```

`.portrait` is already styled. Until the file exists the monogram renders a
gradient tile, which looks deliberate rather than broken.

**Swap a placeholder figure for a real one.** The six SVGs in `assets/figures/`
are hand-drawn stand-ins. Each is referenced once; point the `src` at a real
figure (4:3, PNG or SVG) and update the `alt` text:

```html
<img class="plate" src="assets/figures/traj4d.svg" width="328" height="246" alt="…">
```

**Add a new entry.** Copy any `<article class="entry has-plate">` block. The left
`.meta` rail takes the dates and affiliation; `.body` takes the plate and the
bullets. Drop `has-plate` for an entry without a figure.

**Add links to an entry.** Each research entry has a commented-out `.links`
paragraph ready for paper / project page / code links once the work is public.

## Colour and type

Everything is in `:root` at the top of `styles.css`. Colour encodes time, not
decoration: `--t0` magenta is the first frame, `--t1` teal is the last, which is
why the hero traces and the figure trajectories run magenta → teal.

Fonts are Archivo (UI, headings, dates) and Newsreader (body prose), loaded from
Google Fonts with system fallbacks.
