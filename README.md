# Arcana Drift

A minimalist digital tarot reading web application for personal reflection and introspection.

## Features

- **Interactive tarot spreads** with multiple layouts
- **Focus question** input for guided readings
- **Card drawing** with shuffle animation
- **Interpretive text** for each card position
- **Clean, modern UI** with responsive design
- **Designed for reflection, not prediction**

## Usage

1. Enter a focus question
2. Select a tarot spread layout
3. Draw the spread
4. Flip cards to reveal interpretations
5. Reflect on the reading

## Tech Stack

- **Pure HTML/CSS/JavaScript** - No frameworks
- **Modern CSS** with custom properties
- **Vanilla JavaScript** for interactivity
- **Static deployment** ready (no backend needed)

## Local Development

```bash
# Option 1: Direct file opening
open index.html

# Option 2: Local server
python3 -m http.server 8000
# Visit http://localhost:8000
```

## Project Structure

```
tarot/
├── index.html       # Main HTML structure
├── styles.css       # All styles (~250 lines)
├── app.js           # Application logic (~500 lines)
└── images/          # Card images (optional)
```

## Features

### Tarot Spreads
The app supports multiple spread layouts for different reading types.

### Card Interpretations
Each card provides contextual interpretations based on its position in the spread.

### Responsive Design
Works seamlessly on desktop, tablet, and mobile devices.

## Philosophy

> "Designed for reflection, not prediction."

Arcana Drift treats tarot as a tool for self-reflection and personal insight, not fortune-telling. The readings prompt introspection and help you explore questions from new angles.

## Deployment

Simply upload all files to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any web server

No build process or server-side code required.

## License

Personal use.
