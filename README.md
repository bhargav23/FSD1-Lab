# FSD-1 Lab: Experiments 1–9 (HTML, CSS and JavaScript)

Full Stack Development – I Lab (Skill Enhancement Course), R-23 regulation,
II B.Tech II Semester, Department of CSE, Vishnu Institute of Technology, Bhimavaram.

Every program here was run and checked in Google Chrome before it was added.
The matching student handout explains each program and has its output screenshot and viva questions.

## How to run

1. Clone or download this repository (green **Code** button → **Download ZIP**).
2. Open the `FSD1-Lab` folder in VS Code.
3. Double-click any `.html` file to open it in Chrome, or right-click it in VS Code and choose
   **Open with Live Server** (Live Server extension).

The images and media files are placeholders. Replace them with your own photos and clips,
keeping the same file names, or change the `src` attributes in the code.

## Programs

| Exp | Program | File(s) |
| --- | --- | --- |
| Intro | First page: skeleton, headings, paragraphs, text formatting, entities | `intro/first-page.html` |
| 1a | Ordered, unordered, nested and definition lists | `exp1/lists.html` |
| 1b | Hyperlinks with `href` and `target` | `exp1/links.html`, `exp1/about.html` |
| 1c | Your and your friend's images linking to profiles | `exp1/profiles.html` |
| 1d | Thumbnail (100 × 100) image gallery | `exp1/gallery.html` |
| 2a | Tables with `border`, `rowspan`, `colspan` | `exp2/tables.html` |
| 2b | Class timetable with `caption`, `cellspacing`, `cellpadding` | `exp2/timetable.html` |
| 2c | Registration form laid out in a table | `exp2/register.html` |
| 2d | Frames: image, paragraph and links in 3 parts, `noresize` | `exp2/frames.html`, `exp2/frame1.html`, `exp2/frame2.html`, `exp2/frame3.html` |
| 3a | HTML5 semantic tags | `exp3/semantic.html` |
| 3b | Embedding audio and video | `exp3/media.html` |
| 3c | Inline, internal and external CSS | `exp3/css-types.html`, `exp3/style.css` |
| 4(i) | Simple selectors: universal, element, id, class, group | `exp4/simple-selectors.html` |
| 4(ii) | Combinator selectors: descendant, child, adjacent and general sibling | `exp4/combinator-selectors.html` |
| 4(iii) | Pseudo-class selectors: link states, `:hover`, `:focus`, `:first-child`, `:last-child`, `:nth-child` | `exp4/pseudo-class.html` |
| 4(iv) | Pseudo-element selectors: `::first-letter`, `::first-line`, `::before`, `::after`, `::marker`, `::selection` | `exp4/pseudo-element.html` |
| 4(v) | Attribute selectors: `[attr]`, `=`, `^=`, `$=`, `*=`, `~=` | `exp4/attribute-selectors.html` |
| 5a | Ways to reference a colour: name, hex, `rgb()`, `rgba()`, `hsl()`, `hsla()` | `exp5/colors.html` |
| 5b | Background image halfway down, tiled horizontally, fixed while scrolling | `exp5/background.html`, `exp5/images/tile.png` |
| 5c | Font and text: size, weight, style, decoration, transform, align | `exp5/font-text.html` |
| 5d | CSS box model: content, padding, border, margin and `box-sizing` | `exp5/box-model.html` |
| 6a | Internal JavaScript in the page and external JavaScript in a `.js` file | `exp6/internal-external.html`, `exp6/script.js` |
| 6b | Output with `innerHTML`, `document.write()`, `alert()`, `console.log()` and `print()` | `exp6/output.html` |
| 6c | Input with `prompt()`, `confirm()` and form fields, plus type conversion | `exp6/input.html` |
| 6d | Voter eligibility: ask name and age, show the result in a table | `exp6/voter.html` |
| 7a | `document` object properties and methods | `exp7/document.html` |
| 7b | `window` object properties and methods, including timers | `exp7/window.html` |
| 7c | `Array` object properties and methods | `exp7/array.html` |
| 7d | `Math` object properties and methods | `exp7/math.html` |
| 7e | `String` object properties and methods | `exp7/string.html` |
| 7f | `RegExp` object properties and methods, with a form check | `exp7/regex.html` |
| 7g | `Date` object methods and a live clock | `exp7/date.html` |
| 7h | User-defined objects: properties, methods, accessors, constructors, display | `exp7/objects.html` |
| 8a | Largest of three integers with `if...else`, shown on the page and in an alert | `exp8/largest.html` |
| 8b | Week days with `switch...case` | `exp8/weekdays.html` |
| 8c | 1 to 10 with `for`, `while` and `do...while` | `exp8/loops.html` |
| 8d | Object data with `for...in`, `forEach` and `for...of` | `exp8/object-loops.html` |
| 8e | Armstrong number check | `exp8/armstrong.html` |
| 8f | Denominations of a bank deposit | `exp8/denominations.html` |
| 9a | Functions for factorial, Fibonacci series, prime numbers and palindrome | `exp9/functions.html`, `exp9/functions.js` |
| 9b | A text box and four buttons, each calling its own function | `exp9/buttons.html`, `exp9/functions.js` |
| 9c | Registration page validation: name, mobile and e-mail | `exp9/register.html` |

## Folder structure

```text
FSD1-Lab/
├── intro/first-page.html
├── exp1/
│   ├── lists.html, links.html, about.html, profiles.html, gallery.html
│   └── images/
│       ├── me.jpg, friend.jpg
│       └── gallery/photo1.jpg ... photo6.jpg
├── exp2/
│   ├── tables.html, timetable.html, register.html
│   ├── frames.html, frame1.html, frame2.html, frame3.html
│   └── images/campus.jpg
├── exp3/
│   ├── semantic.html, media.html, css-types.html, style.css
│   ├── images/campus.jpg, poster.jpg
│   └── media/sample.mp3, sample.ogg, sample.mp4, sample.webm
├── exp4/
│   ├── simple-selectors.html, combinator-selectors.html
│   ├── pseudo-class.html, pseudo-element.html
│   └── attribute-selectors.html
├── exp5/
│   ├── colors.html, background.html, font-text.html, box-model.html
│   └── images/tile.png
├── exp6/
│   ├── internal-external.html, script.js
│   └── output.html, input.html, voter.html
├── exp7/
│   ├── style.css   (shared by every exp7 page)
│   ├── document.html, window.html, array.html, math.html
│   └── string.html, regex.html, date.html, objects.html
├── exp8/
│   ├── style.css   (shared by every exp8 page)
│   ├── largest.html, weekdays.html, loops.html
│   └── object-loops.html, armstrong.html, denominations.html
└── exp9/
    ├── style.css   (shared by every exp9 page)
    ├── functions.js   (shared by functions.html and buttons.html)
    └── functions.html, buttons.html, register.html
```

## Notes

- `exp2/frames.html` uses the HTML 4.01 Frameset doctype because `<frameset>` is not part of HTML5.
  Chrome, Edge and Firefox still display it.
- In `exp1/profiles.html`, replace the two placeholder LinkedIn links with real profile URLs.
- `cellspacing`, `cellpadding` and `align` are obsolete in HTML5 but still work in every browser;
  the CSS equivalents come in later experiments.
- Every Experiment 4 page keeps its CSS in a `<style>` block, so each program is a single file.
  In `exp4/attribute-selectors.html`, `syllabus.pdf` and `about.html` are sample link addresses only.
- `exp5/images/tile.png` is a placeholder; any small picture (about 120 × 100 px) works for program 5b.
- Experiment 6 uses dialog boxes (`prompt`, `confirm`, `alert`). Keep `script.js` in the same folder as
  `internal-external.html`, and open the DevTools Console (F12) to see `console.log()` output and any errors.
- Every Experiment 7 page links `exp7/style.css` for its table borders. Open the pages with Live Server:
  programs 7a and 7b then show an address starting `http://127.0.0.1:5500`. Values that depend on the moment or
  the computer (dates, `Math.random()`, window sizes) will differ from the handout.
- Every Experiment 8 page links `exp8/style.css`. Program 8a asks for its three numbers with `prompt()` as soon as
  the page opens; the button on the page asks again.
- Programs 9a and 9b both need `exp9/functions.js` in the same folder. The name rule in 9c allows only letters and
  digits, so type `RaviKumar`, not `Ravi Kumar`.
