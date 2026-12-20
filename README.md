# Duct Tape Digital — Official Developer Website

Official indie Android app studio website for **Duct Tape Digital**, built for GitHub Pages and Google Play Developer Console verification.

## Easy Editing (No HTML Needed)

Open **`apps-data.js`** to update any app in seconds:
- Change `name`, `tagline`, `description`, or `features`
- Change `status` from `"Coming Soon"` to `"Available"` and `filterGroup` to `"live"`
- Paste your live Google Play URL into `playStoreUrl`
- Swap an upcoming app's SVG icon for an image: set `iconType: "image"` and `iconSrc: "assets/your-icon.png"`

## Deploy to GitHub Pages (Free HTTPS URL for Google Play)

1. Create a **public** repository on GitHub named **`Chris-ctrl-paste.github.io`** (gives you `https://chris-ctrl-paste.github.io/`) — or name it `duct-tape-digital` (gives you `https://chris-ctrl-paste.github.io/duct-tape-digital/`).
2. Push this folder to the repository:
   ```powershell
   cd "C:\Users\Christian\Desktop\coding folder\duct-tape-digital"
   git init
   git add .
   git commit -m "Initial Duct Tape Digital developer website"
   git branch -M main
   git remote add origin https://github.com/Chris-ctrl-paste/Chris-ctrl-paste.github.io.git
   git push -u origin main
   ```
3. In GitHub: go to **Settings → Pages**, set **Source** to **Deploy from a branch**, select **`main` / `/ (root)`**, and click **Save**.
4. Wait ~1 minute for GitHub Pages to publish.

## URLs for Google Play Console

- **Developer Website:** `https://chris-ctrl-paste.github.io/`
- **Privacy Policy URL:** `https://chris-ctrl-paste.github.io/privacy.html`
- **Support Email:** `duct.tape.digital2026@gmail.com`
