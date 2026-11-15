# CSS Accordion Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-accordion-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 14.03-second, 540 × 960 screen recording.

## What the video shows
- Page heading: **CSS Accordion Animation**
- Three accordion sections: Section 1, Section 2, Section 3
- Each section uses a checkbox input and associated label
- Dark grey section headers with white text and a downward arrow
- Light grey content panels
- Smooth expand/collapse using `max-height` and padding transitions
- A dark editor/code panel in the recording

## HTML structure visible in the recording

The screen shows this repeated pattern (the first section is partly above the crop):

```html
<div>
  <input type="checkbox" id="acc2">
  <label for="acc2">Section 2</label>
  <div class="content">
    <p>This is the content of section 2. Smooth animation with max-height!</p>
  </div>
</div>

<div>
  <input type="checkbox" id="acc3">
  <label for="acc3">Section 3</label>
  <div class="content">
    <p>Section 3 can contain images, links, or any HTML you like.</p>
  </div>
</div>
```

## CSS transcribed from readable screen text

```css
.accordion {
  width: 300px;
  margin: 20px auto;
  border-radius: 8px;
  overflow: hidden;
  font-family: sans-serif;
}

/* Hide checkbox */
.accordion input {
  display: none;
}

/* Accordion item */
.accordion label {
  display: block;
  background: #444;
  color: #fff;
  padding: 15px 20px;
  cursor: pointer;
  position: relative;
  font-weight: bold;
  transition: background 0.3s;
}

.accordion label:hover {
  background: #333;
}

/* Arrow indicator */
.accordion label::after {
  content: "▼";
  position: absolute;
  right: 20px;
  transition: transform 0.3s;
}

/* Rotate arrow when open */
.accordion input:checked + label::after {
  transform: rotate(180deg);
}

/* Accordion content box */
.accordion .content {
  max-height: 0;
  overflow: hidden;
  background: #f0f0f0;
  padding: 0 20px;
  transition: max-height 0.5s ease, padding 0.5s ease;
}

/* Show content on check */
.accordion input:checked ~ .content {
  max-height: 300px;
  padding: 15px 20px;
}
```

The visible video confirms these declarations and values. Some content text is cut off at the right edge in the recording; it has been completed conservatively from the visible phrase. The arrow pseudo-element and responsive safeguards are included to reproduce the visible behavior/layout. No original JavaScript is shown; the accordion works natively with HTML checkbox inputs.

## Run
Extract the ZIP and open `index.html` in a modern browser. No dependencies or build tools are required.

## Files
- `index.html` — three accordion items and code panel
- `style.css` — accordion styling and max-height animation
- `script.js` — optional CSS copy button
- `README.md` — source notes and run instructions

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
