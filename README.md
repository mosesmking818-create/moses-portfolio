# Moses Momoh Koroma | Portfolio Website

A personal portfolio website for **Moses Momoh Koroma**, a web developer, video editor and software engineer based in Freetown, Sierra Leone.

Built with plain HTML, CSS and JavaScript. No frameworks, no build step, no backend.

## Features

- 3D hero: a stack of project cards that fans out as you scroll and tilts with the mouse
- Typing animation for the roles (Web developer, Video editor, Software engineer)
- Sections: Work, Services, About, Gallery and Contact
- Line icons (inline SVG), a skills strip and floating icon chips
- Light and dark theme button (also follows the device setting)
- Contact form with validation, spam trap and success or error messages
- Direct contact buttons: call, WhatsApp, email and copy email
- Responsive layout for phones, tablets and desktops
- Scroll progress bar, back-to-top button and scroll reveal effects

## Project structure

```
portfolio-site/
├── index.html      The page content (all sections and the contact form)
├── style.css       Colors, fonts, layout, animations and the light/dark themes
├── script.js       3D scroll effect, typing text, theme button, form logic
├── README.md       This file
└── images/
    └── moses.jpg   Your portrait (hero card and About section)
```

How the files connect: `index.html` loads `style.css` in the `<head>` and `script.js` at the end of the `<body>`. The CSS reads your photo from `images/moses.jpg`. Keep all of these in the same folder.

## Run it on your computer

**Easiest:** double-click `index.html`. It opens in your browser.

**With Live Server (auto refresh while editing):**
1. Install VS Code and the **Live Server** extension (by Ritwick Dey).
2. Open the `portfolio-site` folder with File, then Open Folder.
3. Right-click `index.html` and choose **Open with Live Server**.

The page loads fonts from Google Fonts, so you need internet to see them as designed.

## Connect the contact form

The form uses [Web3Forms](https://web3forms.com), a free form service that emails each message to you. There is no server to run.

1. Go to web3forms.com and enter the email address that should receive messages.
2. Copy the **access key** they email to you.
3. Open `script.js`, find this line, and replace the placeholder with your key:
   ```js
   const FORM_KEY="YOUR_ACCESS_KEY_HERE";
   ```
4. Save, open the page, send yourself a test message and check your inbox and spam folder.

Until a key is added, the form shows a message asking visitors to use WhatsApp, call or email instead.

Notes and limits:
- The access key is designed to be public, so it is safe in the page code. It only routes messages to your email.
- The free plan allows about 250 messages a month, one receiving email address and no file attachments. Check web3forms.com for current limits.
- The hidden spam trap blocks simple bots, not all spam. Web3Forms also offers a free captcha you can add later.
- Test the form yourself after setup. It does not work until you have added a real key and tested it.

## Change the content

| What to change | Where |
| --- | --- |
| Name, headline, intro text | `index.html`, hero section |
| Projects | `index.html`, `<section id="work">`, one `<article class="card">` per project |
| Services | `index.html`, `<section id="services">` |
| About text, facts and skills | `index.html`, `<section id="about">` |
| Email and phone number | `index.html`, contact section (search for `mosesmking818` and `23278607142`) |
| Colors | `style.css`, the variables at the top (`--violet`, `--magenta`, `--amber`, `--aqua`) |
| Fonts | The Google Fonts link in `index.html` and the `font-family` rules in `style.css` |
| Typing roles | `script.js`, the `roles` list |

## Add your own images

- Replace `images/moses.jpg` to change your portrait. Use a square photo for the best result.
- For the Gallery, save photos in `images` as `photo-2.jpg`, `photo-3.jpg` and `photo-4.jpg`. They replace the dashed placeholder boxes automatically.
- Keep images under about 500 KB each so the page loads fast on mobile data.

## Put it online for free

Any static hosting works. Two beginner-friendly options:

**Netlify (drag and drop)**
1. Create a free account at netlify.com.
2. Open the Sites page and drag the whole `portfolio-site` folder into the deploy area.
3. Netlify gives you a public link. You can rename it in the site settings.

**GitHub Pages**
1. Create a free GitHub account and a new public repository.
2. Upload `index.html`, `style.css`, `script.js` and the `images` folder.
3. In the repository, open Settings, then Pages, choose the main branch and the root folder, and save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

A custom domain is optional and is a paid service.

## Troubleshooting

- **No animations:** your computer may have "reduce motion" turned on. In Windows, turn on Settings, then Accessibility, then Visual effects, then Animation effects. The site respects this setting on purpose.
- **Page has no colors or styling:** `style.css` is not in the same folder as `index.html`.
- **Photo is missing:** check that `images/moses.jpg` exists and the folder name is spelled exactly `images`.
- **Form says it is not connected:** you have not added your Web3Forms key in `script.js` yet.
- **Form says it could not be sent:** check your internet connection and that the key is correct. Open the browser console (F12) to see the error.

## Accessibility and performance

- Every form field has a label and errors are announced to screen readers.
- Animations switch off for visitors who prefer reduced motion.
- Icons are inline SVG, so there are no extra image downloads.
- No frameworks or libraries, so the page stays small.

This project has not been through a full professional audit. Test it on a real phone and in more than one browser before sharing it widely.

## Technologies

HTML5, CSS3 (grid, flexbox, custom properties, 3D transforms), vanilla JavaScript, Google Fonts (Syne and Outfit), Web3Forms for the contact form.

## Author

**Moses Momoh Koroma**
Freetown, Sierra Leone
Email: mosesmking818@gmail.com
Phone and WhatsApp: +232 78 607 142
