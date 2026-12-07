# Personal website: Đỗ Chí Hải

Astro static site with a homepage (`/`) and a printable CV (`/cv`). Both read their content from
[`src/data/profile.ts`](src/data/profile.ts).

## Editing content

Change [`src/data/profile.ts`](src/data/profile.ts). Projects with `hidden: true` are drafts and are not shown on the site.
Projects with `cv: true` also appear on the CV.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Regenerate the CV PDF

The **download PDF** button on `/cv` links to `public/cv.pdf`. After you edit the content, regenerate the PDF:

1. Run `npm run build`, then `npm run preview`.
2. Open http://localhost:4321/cv in Chrome or Edge and press **Print**.
3. Choose **Save as PDF**, set margins to **None** and turn **Headers and footers** off.
4. Save the file over `public/cv.pdf`.

## Deploy (GitHub + Vercel)

1. Create a GitHub repo, then push to it:
   ```sh
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/TheNameisSea/<repo-name>.git
   git push -u origin main
   ```
2. Sign in at vercel.com with GitHub, then go to **Add New → Project** and import the repo. Vercel detects Astro
   automatically, so you can deploy with the default settings.
3. After that, each `git push` to `main` updates the live site.
4. (Optional) To use your own domain, go to Vercel → Project → **Settings → Domains**.
