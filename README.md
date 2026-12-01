# Libbie Curtis — Portfolio

A static site (plain HTML, CSS and a little JavaScript) built from the Figma design. There's no build step, so GitHub Pages can host it as-is.

## Pages

| File | Page |
|---|---|
| `index.html` | About me (main page) |
| `works.html` | Works |
| `resume.html` | Resume |
| `contact.html` | Contact (Formspree form) |
| `stoneworx.html` | Stoneworx case study |
| `mellow.html` | Mellow case study |
| `nothing-ear.html` | Nothing Ear (3) case study ("View Process" opens the proposal) |
| `project-proposal.html` | Nothing Ear (3) project proposal |
| `studyroom.html` | StudyRoom case study |

## Publish on GitHub Pages

1. Create a new repository on GitHub. Naming it `yourusername.github.io` gives you the address `https://yourusername.github.io`.
2. Click **Add file → Upload files**, drag in **everything inside this folder** (`index.html` must be at the top level, not inside a subfolder), and commit.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick **main** and **/(root)**, then save.
4. After a minute or two, the site is live at the address shown on that page.

## Images

All images are in place. To swap one later, replace the file in `images/` with one that has the same name and extension. You don't need to change any code.

## Motion

`js/main.js` adds:
- a page fade between pages
- the hero intro
- reveal animations as you scroll
- a header that hides when scrolling down and comes back when scrolling up
- slow drifting decorative stars with subtle parallax
- a reading progress bar on case studies
- overscroll color that matches the top or bottom of each page

Visitors with "reduce motion" turned on in their device settings get a fully static site. If the script ever fails to load, every page still shows normally.

## Contact form

The form posts to Formspree (`https://formspree.io/f/xnpdkqon`) using Formspree's AJAX library, so visitors stay on the page and see a success or error message under the button. Formspree may ask you to confirm your email the first time a message comes in, so send yourself a test message after the site goes live.

## Notes on matching the design

- **Fonts:** Inter loads from Google Fonts. The design also uses Gotham, which isn't free to use on the web, so the "Overview / Goals" headings use Inter Italic and the Mellow type samples are part of your images, so they show real Gotham.
- **Mellow:** the brand board is split into sections (logomark, palette, typography and pattern, billboard), with the Logo logic, Color Palette and Typography text placed between them.
- **"Portfolio" outline:** live text in Inter SemiBold at the same size as "Designer", stroke only. A tiny static Inter file (`fonts/`) is used for the outlined words so letters don't show overlapping lines.
- **Contact form:** the design has no submit button, so a **Send** button in the primary button style was added. The email on the Contact page was changed to `Libbiecurtis7@gmail.com` to match the rest of the site.
- **Mobile and tablet** layouts were designed to follow the desktop frames. The navigation becomes a menu button on phones.
