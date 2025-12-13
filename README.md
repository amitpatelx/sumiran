# स्मरण Cards - Spaced Repetition Flashcards

A Progressive Web App (PWA) for memorizing quotes and texts using spaced repetition algorithm. Designed specifically for Indic languages and Sanskrit/Hindi scriptures.

## Features

- ✨ **Spaced Repetition**: Uses the SM-2 algorithm (same as Anki) for optimal learning
- 📱 **Progressive Web App**: Works offline, installable on mobile and desktop
- 🌐 **No Backend Required**: Fully client-side, host anywhere
- 💾 **Local Storage**: All progress saved in browser
- 📖 **Two-Sided Cards**: Optional commentary/explanation on card backs
- 📝 **Markdown Support**: Format commentary with bold, italic, links, etc.
- 🇮🇳 **Indic Language Support**: Full Unicode support for Devanagari and other scripts
- 📊 **Progress Tracking**: Export/import your learning progress
- 🎨 **Clean UI**: Simple, distraction-free interface

## Card Format

Cards are stored in JSON format:
```json
{
  "cards": [
    {
      "id": "1",
      "quote": "जो तोकू काँटा बुवै, ताहि बोय न कपास।",
      "author": "कबीर दास",
      "source": "कबीर ग्रंथावली",
      "commentary": "यह दोहा **कर्म और फल** के संबंध को समझाता है।\n\nजो व्यक्ति काँटे बोता है, वह कपास की उम्मीद नहीं कर सकता।"
    },
    {
      "id": "2",
      "quote": "सत्यमेव जयते",
      "author": "मुण्डकोपनिषद",
      "source": "उपनिषद"
    }
  ]
}
```

### Field Descriptions

| Field | Required | Description |
|-------|----------|-------------|
| `id` | ✅ Yes | Unique identifier for the card |
| `quote` | ✅ Yes | The main text/quote to memorize |
| `author` | ❌ No | Author of the quote |
| `source` | ❌ No | Source book/text title |
| `commentary` | ❌ No | Optional explanation (supports Markdown) |

## Markdown Support

The `commentary` field supports Markdown formatting:

- **Bold**: `**text**` or `__text__`
- *Italic*: `*text*` or `_text_`
- `Code`: `` `text` ``
- Headers: `#`, `##`, `###`
- Links: `[text](url)`
- Line breaks: Use `\n\n` for paragraphs

## Quick Start

### Option 1: Use Directly

1. Download `index.html` from this repository
2. Open it in your browser
3. Click the settings icon (⚙️)
4. Paste your JSON card data or upload a JSON file
5. Start learning!

### Option 2: Host on GitHub Pages

1. Fork this repository or create a new one
2. Add your files:
   - `index.html` (the app)
   - `cards.json` (your flashcards)
   - `manifest.json` (PWA manifest, optional)
3. Enable GitHub Pages in repository settings
4. Access at `https://your-username.github.io/your-repo-name/`

## Deployment on GitHub Pages

### Step-by-Step Guide

1. **Create GitHub Repository**
   - Go to GitHub and create a new public repository
   - Name it (e.g., `flashcards`)

2. **Upload Files**
   - Upload `index.html`, `cards.json`, and optionally `manifest.json`
   - Commit the files

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: Deploy from branch
   - Branch: `main`, folder: `/ (root)`
   - Save

4. **Access Your App**
   - Your app will be live at: `https://your-username.github.io/flashcards/`
   - Your cards JSON: `https://your-username.github.io/flashcards/cards.json`

5. **Load Cards in App**
   - Open your deployed app
   - Click settings ⚙️
   - Paste the cards.json URL
   - Click "Load from JSON"

## File Structure
```
flashcards/
├── index.html          # Main application file
├── cards.json          # Your flashcard data
├── manifest.json       # PWA manifest (optional)
├── icon-192.png        # App icon 192x192 (optional)
├── icon-512.png        # App icon 512x512 (optional)
└── README.md           # This file
```

## Updating Cards

To update your cards after deployment:

1. Edit `cards.json` in your GitHub repository
2. Commit the changes
3. In the app, reload cards from the same URL (fetches latest version)

Or:

1. Export your current cards from the app
2. Edit the JSON file locally
3. Upload/paste the updated JSON in the app

## Progress Management

### Export Progress
- Click "Export Progress" in settings
- Saves a JSON file with your learning data
- Backup before resetting or switching devices

### Import Progress
- Click "Import Progress" in settings
- Select your previously exported JSON file
- Restores all learning progress

### Reset Progress
- Click "Reset Progress" in settings
- Clears all learning data
- All cards become "new" again

## Spaced Repetition Algorithm

Uses the SuperMemo SM-2 algorithm:

- **Hard**: Card shown again soon (1 day)
- **Good**: Standard interval (follows algorithm)
- **Easy**: Longer interval
- **Perfect**: Longest interval

Cards you struggle with appear more frequently. Cards you know well appear less often.

## Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS/Android)

## Privacy

- **100% Local**: All data stored in your browser
- **No Tracking**: No analytics or tracking
- **No Server**: No data sent to any server
- **Your Data**: You control your learning progress

## Tips for Creating Cards

1. **Keep quotes concise**: Easier to memorize
2. **Use unique IDs**: Prevents duplicate tracking
3. **Add commentary for context**: Helps understanding
4. **Include sources**: Track where quotes come from
5. **Review regularly**: Daily practice is most effective

## Example Card Collections

### Sanskrit Shlokas
```json
{
  "cards": [
    {
      "id": "bg-2-47",
      "quote": "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
      "author": "भगवद्गीता",
      "source": "अध्याय 2, श्लोक 47",
      "commentary": "**अर्थ**: तुम्हारा अधिकार केवल कर्म में है, फल में कभी नहीं।\n\nयह श्लोक **निष्काम कर्म** की शिक्षा देता है।"
    }
  ]
}
```

### Kabir Dohas
```json
{
  "cards": [
    {
      "id": "kabir-1",
      "quote": "बुरा जो देखन मैं चला, बुरा न मिलिया कोय।",
      "author": "कबीर दास",
      "source": "कबीर ग्रंथावली"
    }
  ]
}
```

## Contributing

Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Share your card collections

## License

MIT License - Free to use, modify, and distribute

## Support

For issues or questions:
- Open an issue on GitHub
- Check existing issues for solutions

## Acknowledgments

- Inspired by Anki flashcard system
- SM-2 algorithm by Piotr Woźniak
- Built for preserving and learning from Indian scriptures

## Built With

This app was vibecoded with [Claude.ai](https://claude.ai) - an AI assistant by Anthropic.

---

**Made with ❤️ for learners of Sanskrit, Hindi, and Indian philosophy**

Happy Learning! 📚✨
