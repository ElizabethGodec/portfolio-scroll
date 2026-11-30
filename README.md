# Elizabeth Godec — Portfolio (Scrolling page layout)

This folder is a complete website on its own, can put it online by itself.

## What's inside
- `index.html`: the page itself
- `assets/content.js`: **all text** (about, skills, jobs, projects, fun facts, links). Edit it here.
- `assets/style.css`: colors, fonts and overall look
- `assets/site.js`: the cursor, animations and windows (shouldn't need to edit this)
- `assets/img/`: placeholder pictures to replace
- `assets/resume.pdf`: my resume. To update it, replace the file and keep the same name.

## Adding a project
In `assets/content.js`, copy one of the `{ ... }` blocks under `projects`, then edit it.
Set `type` to `["programming"]`, `["media"]`, or `["programming", "media"]`. That decides which tab it shows under.
Every project also appears under **All projects**.

## Swapping in photos
Put image in `assets/img/` (for example `headshot.jpg`). Then in `assets/content.js`, change
`headshot: "img/headshot.svg"` to `headshot: "img/headshot.jpg"`. Do the same for `jazzy`, `team`, and each project's `image`.
Keep each photo under about 500 KB so the site loads quickly.

## Putting it online with GitHub Pages (free)
1. On GitHub, create a new **public** repository. If named `yourusername.github.io`, the site will live at that address.
   You can use any other name (for example `portfolio-desktop`), and the site will be at `yourusername.github.io/portfolio-desktop`.
2. Click **Add file → Upload files**, drag in everything **inside** this folder, and click **Commit**.
3. Go to **Settings → Pages**. Set Source to "Deploy from a branch", choose branch `main` and folder `/ (root)`, then click Save.
4. Your site goes live within a minute or two.

## Adding a custom domain later
Buy a domain (from somewhere like Namecheap or Squarespace Domains). Then go to **Settings → Pages → Custom domain**,
type it in, and follow GitHub's DNS instructions. You don't need to change anything in the site's code.
