# Ramon Christopher Morales — Portfolio

A static, arcade-style portfolio built with [Astro](https://astro.build) and TypeScript. Visitors score points for exploring: opening projects, unlocking skills, reading reviews and playing the Bug Hunt mini-game. Score and achievements are kept in localStorage. It has no server and no database. Pages are prerendered to HTML, and images are converted to AVIF at build time.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the production build
npm run check     # type-check
```

## Editing content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): intro, projects, experience, skills, education and testimonials.

- **Add a project:** drop screenshots in `src/assets/projects/`, import them at the top of `profile.ts`, and add an entry to `projects`. Every project is a quest card.
- **Scoring:** points, achievements and ranks live in [`src/data/game.ts`](src/data/game.ts).
- **Pixel art:** the portrait, scenery and icons are drawn as text in `src/data/sprites.ts`. The social preview card is `src/assets/img/og.jpg` (1200×630).
- **Main skills:** the 15 skills shown first are `coreSkills` in `src/data/profile.ts`; the rest sit behind "Show other skills".

## Structure

```
src/
  components/   Hud, Start, Quests, BugHunt, Career, Reviews, Boss, Icon
  data/         profile.ts (all content), game.ts (points, achievements, ranks)
  layouts/      Base.astro (SEO, Open Graph, JSON-LD, theme)
  scripts/      site.ts (theme toggle, reveal, dialogs, gallery), game.ts (score, achievements)
  styles/       global.css (design tokens, light/dark)
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.

1. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. In the `ramonchristophermorales.github.io` repo the site is served at `https://ramonchristophermorales.github.io/`. Any other repo name serves it at `/<repo>/`.

### Hostinger (ramon.moralesprojects.com)

Hostinger has no Node, so `.github/workflows/hostinger.yml` builds the site on every push to `main` and commits the output (plus `deploy/hostinger/.htaccess`) to the **`hostinger`** branch. The branch contains only the finished website.

The subdomain's web folder is a checkout of that branch. After each build, the workflow's `deploy` job connects to Hostinger over SSH and runs [`deploy/hostinger/pull.sh`](deploy/hostinger/pull.sh) in that folder. The script fetches the branch and resets the folder to it, or clones it if the folder is empty. Nothing has to be installed on the server.

**One-time setup**

1. In hPanel, go to **Advanced → SSH Access** and enable SSH. Note the IP, port (usually `65002`) and username.
2. On your computer, make a key just for deploys, with no passphrase:

   ```bash
   ssh-keygen -t ed25519 -f hostinger_deploy -N "" -C "github-actions deploy"
   ```

   Add the contents of `hostinger_deploy.pub` under **SSH Access → SSH keys** in hPanel.
3. In this repo, go to **Settings → Secrets and variables → Actions** and add:

   | Secret | Value |
   | --- | --- |
   | `HOSTINGER_SSH_HOST` | the SSH IP |
   | `HOSTINGER_SSH_PORT` | the SSH port (defaults to `65002` if left out) |
   | `HOSTINGER_SSH_USER` | the SSH username, like `u123456789` |
   | `HOSTINGER_SSH_KEY` | the whole contents of the private key file `hostinger_deploy` |
   | `HOSTINGER_SITE_DIR` | the subdomain's folder, for example `domains/moralesprojects.com/public_html/ramon` (relative to your home folder) |
   | `HOSTINGER_SSH_KNOWN_HOSTS` | optional: the output of `ssh-keyscan -p 65002 <ip>`, to pin the server's key |

4. Make sure that folder is either empty or already a checkout of the `hostinger` branch. The script stops rather than overwrite a folder with other files in it.
5. Run the workflow once from the **Actions** tab (**Build hostinger branch → Run workflow**) and check the `deploy` job's log ends with `Live at <commit>`.

Until the secrets are set, the `deploy` job is skipped with a notice and you can pull by hand. To do that over SSH:

```bash
# from your computer, in this repo
ssh -p 65002 u123456789@<ip> 'bash -s' -- domains/moralesprojects.com/public_html/ramon < deploy/hostinger/pull.sh

# or on the server itself
cd domains/moralesprojects.com/public_html/ramon && git pull
```

**Custom domain:** add it under Settings → Pages. In the workflow, set `SITE_URL` to your domain and `BASE_PATH` to `/`.

The output in `dist/` is plain static files, so it also works on Cloudflare Pages, Netlify or Vercel. Use the build command `npm run build` and the output directory `dist`.
