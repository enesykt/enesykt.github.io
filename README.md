# Enes Yakut — Academic Website

Personal academic website built with [Quarto](https://quarto.org/) and hosted on GitHub Pages.

- **Current Live URL:** [https://enesykt.github.io](https://enesykt.github.io)
- **Future Custom Domain (Planned):** `enesyakut.com`

---

## Local Preview & Publishing

1. **Preview locally:**
   ```powershell
   quarto preview
   ```
2. **Publish changes to GitHub Pages:**
   ```powershell
   git add .
   git commit -m "Update website content"
   git push origin main
   quarto publish gh-pages --no-prompt --no-browser
   ```

---

## Future Task: Connecting `enesyakut.com` Custom Domain

When `enesyakut.com` is purchased:

1. Create a file named `CNAME` in the root directory (`C:\academic-website\CNAME`) containing:
   ```text
   enesyakut.com
   ```
2. Update `site-url` in `_quarto.yml` to `https://enesyakut.com`.
3. In the domain registrar's DNS settings, add GitHub Pages `A` records for `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   and a `CNAME` record for `www` pointing to `enesykt.github.io`.
4. Enable **Enforce HTTPS** in GitHub Repository Settings → Pages.


## Event Horizon theme

Edit the Quarto sources on `main`. The repository opens on `gh-pages`, which contains the rendered website. On a new Windows or macOS machine, install Git and Quarto (tested with 1.11.9), then run:

```powershell
git clone --branch main https://github.com/enesykt/enesykt.github.io.git academic-website
cd academic-website
quarto preview
```

If you already have a checkout, save your local edits, then run the following from the project folder:

```powershell
git switch main
git pull --ff-only origin main
quarto preview
```

- `index.qmd` holds the home page. The CV contact links are styled in `cv.qmd`.
- `styles.css` defines the light and dark palettes, typography, layout and responsive rules.
- `theme/color-mode.html` follows the device appearance until a visitor chooses a theme.
- `theme/orbit.svg` is the logo and favicon. `theme/disk.js` draws a decorative illustration, not research data.

Check the preview on narrow and wide screens before publishing. Use the publishing commands above from `main` to keep the editable project and the hosted site in sync.
