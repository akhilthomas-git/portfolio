# Akhil Thomas | Portfolio

My personal portfolio: a responsive, animated single-page site in plain HTML, CSS and JavaScript, with no frameworks and no build step.

**Live site:** https://www.akhilthomasofficial.in

## What's on it

- **Opening animation:** curly braces stretch around my stack, then my name, which flies into the headline while the braces shrink into the smiley tile
- **Portrait in code symbols:** drawn on a canvas; the symbols move away from the mouse and scatter on a click
- **Things to play with:** a job label to drag or flick around, headings that hop, and a string to pluck by the email address
- **At a glance:** experience timeline, a stack of cards to shuffle, and a live clock for Kochi
- **Results, projects and skills**
- **Three demos that run in the browser with made-up data:** a role-based rate limiter, a MongoDB error handler and a form built from JSON
- **Light and dark mode**, following the visitor's device
- **Reduced motion:** animations switch off for visitors who ask their device for less movement

## Run it locally

```bash
git clone https://github.com/akhilthomas-git/portfolio.git
cd portfolio
```

Open `index.html` in a browser. There is nothing to install.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The text and layout, and the opening animation's script |
| `styles.css` | All styling, with the main colours at the top |
| `script.js` | Details, skill notes and demo data at the top, then the page code |
| `portrait.js` | The portrait's symbol map and drawing code |
| `favicon.svg` | The browser tab icon |

## Change the content

| To change | Edit |
| --- | --- |
| Name, email, links | `ME` at the top of `script.js` |
| Years of experience | "6+" in `index.html` (both page descriptions, the headline and the experience card) |
| Stack cards | `stack` in `script.js` |
| Main green | `--hot` (blocks and accents) and `--hotink` (text) at the top of `styles.css` |
| Words in the opening animation | `words` in `index.html` |
| Projects and results | The matching sections in `index.html` |

## Deployment

The site is hosted on Azure Static Web Apps. Every push to `main` publishes it through the GitHub Actions workflow in `.github/workflows`, usually within a minute or two.

To undo a change, revert its commit and push:

```bash
git revert <commit-id>
git push
```

## Contact

[akhilthomasinfo@gmail.com](mailto:akhilthomasinfo@gmail.com) · [GitHub](https://github.com/akhilthomas-git) · [LinkedIn](https://linkedin.com/in/akhil-thomas-2029061b3)
