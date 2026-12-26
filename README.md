**Live site:** https://Purple-Academy.github.io/shop.co/

# SHOP.CO: SCSS team project

We build one online shop together. React, data and images are ready. **You write only SCSS.**

- [Start](#start)
- [Commands](#commands)
- [How we work with branches](#how-we-work-with-branches)
- [Pull requests and review](#pull-requests-and-review)
- [Rules for SCSS](#rules-for-scss)
- [Comparing with Figma](#comparing-with-figma)
- [Folders](#folders)
- [Packages and settings files](#packages-and-settings-files)
- [Problems and solutions](#problems-and-solutions)

## Start

### 1. Install Node.js and Git

The project needs **Node.js 24**. Node runs our tools: Sass, Vite and the code checks. npm is installed together with Node.

Download both: [nodejs.org](https://nodejs.org) and [git-scm.com](https://git-scm.com). Then check them:

```
node -v
npm -v
git --version
```

`node -v` must start with `v24`. If you use nvm on Mac or Linux, run `nvm install` in the project folder. It reads the version from `.nvmrc`.

### 2. Get the project

```
git clone <repository link>
cd shopco-scss
npm install
npm run dev
```

Open http://localhost:5173. The page has no styles yet. That is your job.

To stop the project, press `Ctrl + C` in the terminal.

## Commands

All commands are in `package.json`, in the `"scripts"` part. `npm run dev` means: find the name `dev` in that list and run its command.

### Every day

| Command                   | What it does                               | Why we have it                                                                    |
| ------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------- |
| `npm install`             | Downloads all packages into `node_modules` | Run it after cloning, and again when `package.json` changes                       |
| `npm run dev`             | Starts Sass and the website together       | One command instead of two terminals. The page updates when you save              |
| `npm run check`           | Runs `lint:scss`, then `build`             | GitHub runs the same steps on your PR. Run it first, so you find mistakes earlier |
| `npm run compare -- hero` | Compares one section with Figma            | Shows exactly which pixels are different                                          |

### Code quality

| Command             | What it does                                 | Why we have it                                             |
| ------------------- | -------------------------------------------- | ---------------------------------------------------------- |
| `npm run lint:scss` | Finds mistakes and wrong class names in SCSS | Ten people write code, but it should follow the same rules |
| `npm run lint:fix`  | Fixes simple mistakes for you                | Faster than fixing spaces and empty lines by hand          |
| `npm run format`    | Formats all SCSS files the same way          | Without it, PRs are full of changes in spaces              |

### Parts of the bigger commands

You rarely need these alone, but they show how `dev` and `build` work.

| Command              | What it does                                            | Why we have it                                |
| -------------------- | ------------------------------------------------------- | --------------------------------------------- |
| `npm run sass:build` | Turns `src/scss/main.scss` into `src/css/main.css` once | Browsers do not understand SCSS, only CSS     |
| `npm run sass:watch` | Does the same after every save                          | `dev` uses it, so you see changes immediately |
| `npm run dev:app`    | Starts only the React website                           | `dev` uses it. It does not compile SCSS       |
| `npm run build`      | Makes the finished website in `dist`                    | This is the version that goes online          |
| `npm run preview`    | Opens the finished website from `dist`                  | To check the final version. Run `build` first |

## How we work with branches

`main` is the finished, working version. **Nobody can push to it directly.** All work happens in your own branch and comes to `main` through a pull request (PR).

**One ticket = one new branch, always created from the newest `main`.** Never create a branch from another branch.

### 1. Take a ticket

Move it to **In progress** on the board. Do not start before the tickets under **Wait for** are merged.

### 2. Create a branch from `main`

```
git switch main
git pull
git switch -c feature/hero
```

| Command                      | Why                                            |
| ---------------------------- | ---------------------------------------------- |
| `git switch main`            | A new branch starts from the branch you are on |
| `git pull`                   | Downloads the newest work of your classmates   |
| `git switch -c feature/hero` | Creates your branch and opens it               |

The branch name is written in your ticket:

| Name starts with | For                                                    |
| ---------------- | ------------------------------------------------------ |
| `practice/`      | Git practice. Only this type can change `package.json` |
| `feature/`       | New styles                                             |
| `fix/`           | Bugs and pixel-perfect fixes                           |
| `chore/`         | Clean-up without visual changes                        |

### 3. Save your work

```
git status
git add src/scss
git commit -m "Add hero styles"
git push -u origin feature/hero
```

After the first push, `git push` is enough. If you exported Figma pictures, also run `git add design`.

Make small commits with clear messages: `Add hero title styles`, not `changes`.

### 4. If `main` changed while you were working

```
git switch feature/hero
git pull origin main --no-rebase
```

If Git shows a conflict:

1. Open the file and find the lines `<<<<<<<`, `=======` and `>>>>>>>`.
2. Keep the correct code. Often you need both parts.
3. Delete the three marker lines.
4. Run `git add .`, `git commit --no-edit` and `git push`.

Not sure which code is correct? Ask the person who wrote the other part.

### 5. After the merge

```
git switch main
git pull
git branch -D feature/hero
```

The next ticket starts again from step 2.

## Pull requests and review

1. Run `npm run check`.
2. Push your branch and open a PR into `main` on GitHub.
3. Write `Closes #12` with your ticket number, add screenshots and move the ticket to **Review**.
4. Ask a classmate for a review.
5. Fix the comments and push again to the same branch. Do not open a new PR.
6. When the PR is approved and the check is green, click **Merge** and delete the branch on GitHub.

**A PR can be merged only when:**

- at least one other member approved it. You cannot approve your own PR
- the automatic check is green
- there are no conflicts with `main`

If you push new code after the approval, you need a new approval.

### How to review

Do not only click Approve. Open the branch on your computer first:

```
git fetch
git switch feature/hero
npm run dev
```

- Does it look like Figma?
- Does it work at 1440px, and at 390px for mobile tickets?
- Does it use our variables and mixins?
- Are only the correct files changed?

Write kind and exact comments: "Space under the title is 24px, Figma has 40px" is better than "wrong spacing".

### What the automatic check does

GitHub runs `.github/workflows/check.yml` on every PR:

1. Checks that only `src/scss` and `design` changed. In `practice/` branches, only `package.json` can change.
2. Runs `npm run lint:scss`.
3. Runs `npm run build`.

The teacher can add the label `teacher` to a PR to skip step 1.

## Rules for SCSS

1. Change only the files from your ticket. Need something in another file? Ask its owner. The owner is written at the top of the file.
2. Never edit `src/css/main.css`. Sass makes it again on every save.
3. Use variables for colors and the mixin for breakpoints.
4. Do not change JSX. If a class is missing, open a **Markup request** issue.
5. No `!important` and no ids.
6. Use BEM names: `block__element--modifier`. All class names are listed at the top of each file.

```scss
@use "../abstracts" as *;

.product-card {
  &__title {
    color: $color-black;

    @include mobile {
      font-size: 16px;
    }
  }
}
```

## Comparing with Figma

1. Select your section in Figma and export it as **PNG, 1x**.
2. Save it with the section name: `design/desktop/hero.png` or `design/mobile/hero.png`. Export the same area as our section, including the empty space around it.
3. Run the command:
   ```
   npm run compare -- hero
   npm run compare -- hero --mobile
   npm run compare
   ```
   The first compares desktop and mobile, the second only mobile, and the third every picture in `design`.
4. Open `reports/index.html`.

**Red** pixels are different. **Pink** means that one picture is bigger, so fix the size first. The limit is in `scripts/compare.config.mjs`. Small red edges around letters are normal.

You need Chrome or Edge. If the tool cannot find a browser, run `npx playwright install chromium`.

## Folders

| Folder                        | What is inside                                               |
| ----------------------------- | ------------------------------------------------------------ |
| `src/scss`                    | **Your work**                                                |
| `src/components`, `src/pages` | React code. Read it to understand the HTML                   |
| `src/mocks`                   | Fake data: products, texts, reviews                          |
| `src/context`                 | Remembers what is in the cart                                |
| `src/css`                     | `main.css`, made by Sass                                     |
| `public/images`               | Pictures shown on the website                                |
| `design`                      | Figma pictures, only for comparing. Not shown on the website |
| `scripts`                     | The program behind `npm run compare`                         |
| `.github`                     | Automatic check, PR text and issue forms                     |

Inside `src/scss`:

| Folder       | What is inside                        |
| ------------ | ------------------------------------- |
| `abstracts`  | Variables and mixins                  |
| `base`       | Reset and typography                  |
| `layout`     | Container, header, footer, top banner |
| `components` | Small parts used in many places       |
| `sections`   | Bigger parts of a page                |
| `pages`      | Page layouts                          |
| `main.scss`  | Connects all files. Already finished  |

These folders appear only on your computer, not on GitHub: `node_modules` (packages), `dist` (finished website), `reports` (comparison results).

## Packages and settings files

| Package                                       | Why we have it                               |
| --------------------------------------------- | -------------------------------------------- |
| `react`, `react-dom`                          | Build the page from components               |
| `react-router-dom`                            | Opens pages by address, for example `/cart`  |
| `vite`, `@vitejs/plugin-react`                | Run and build the website                    |
| `sass`                                        | Turns SCSS into CSS                          |
| `stylelint`, `stylelint-config-standard-scss` | Find mistakes in SCSS                        |
| `prettier`                                    | Formats code                                 |
| `concurrently`                                | Runs two commands together in `npm run dev`  |
| `playwright`, `pixelmatch`, `pngjs`           | Take screenshots and compare them with Figma |

| File                | Why we have it                                                  |
| ------------------- | --------------------------------------------------------------- |
| `package.json`      | Commands and packages                                           |
| `package-lock.json` | Exact package versions, so everyone has the same. Never edit it |
| `.nvmrc`            | Node.js version                                                 |
| `.stylelintrc.json` | Rules for `lint:scss`                                           |
| `.prettierrc.json`  | Rules for `format`                                              |
| `.gitignore`        | Files that must not go to GitHub                                |
| `.gitattributes`    | Same line endings on Windows and Mac                            |
| `vite.config.js`    | Vite settings                                                   |
| `index.html`        | The first page the browser opens. Fonts are connected here      |

## Problems and solutions

| Problem                                           | Solution                                                                    |
| ------------------------------------------------- | --------------------------------------------------------------------------- |
| `Missing script` or `Could not read package.json` | You are in the wrong folder. Run `cd shopco-scss`                           |
| A package is not found                            | Run `npm install`                                                           |
| My styles do not appear                           | Is `npm run dev` running? Look for a red Sass error in the terminal         |
| I started working in `main`                       | Before committing: `git switch -c feature/hero`. Your changes come with you |
| Push to `main` is rejected                        | This is correct. Create a branch and open a PR                              |
| The check on my PR is red                         | Click **Details** to see the step, then run `npm run check`                 |

## Design

[E-commerce Website Template (Freebie)](https://www.figma.com/community/file/1273571982885059508/e-commerce-website-template-freebie) by Hamza Naeem. Headings use Archivo Black in place of the paid font Integral CF.
