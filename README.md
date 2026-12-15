# FSD-1 Lab: Experiments 1–3 (HTML and CSS)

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

## Folder structure

```text
FSD1-Lab/
├── exp1/
│   ├── lists.html, links.html, about.html, profiles.html, gallery.html
│   └── images/
│       ├── me.jpg, friend.jpg
│       └── gallery/photo1.jpg ... photo6.jpg
├── exp2/
│   ├── tables.html, timetable.html, register.html
│   ├── frames.html, frame1.html, frame2.html, frame3.html
│   └── images/campus.jpg
└── exp3/
    ├── semantic.html, media.html, css-types.html, style.css
    ├── images/campus.jpg, poster.jpg
    └── media/sample.mp3, sample.ogg, sample.mp4, sample.webm
```

## Notes

- `exp2/frames.html` uses the HTML 4.01 Frameset doctype because `<frameset>` is not part of HTML5.
  Chrome, Edge and Firefox still display it.
- In `exp1/profiles.html`, replace the two placeholder LinkedIn links with real profile URLs.
- `cellspacing`, `cellpadding` and `align` are obsolete in HTML5 but still work in every browser;
  the CSS equivalents come in later experiments.
