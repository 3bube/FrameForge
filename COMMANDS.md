# 🎨 FrameForge - AI Commands Reference

Complete guide to AI editing commands in FrameForge.

## 📝 How It Works

Type natural language commands in the **Chat Panel** (💬), and the AI will parse them into executable editing actions. Currently using **mock AI** - real AI integration requires your API key.

---

## 🎯 Background Commands

### Change Background Color

```
"Make the background red"
"Change background to blue"
"Set background color to #FF5733"
```

**What it does**: Replaces or overlays background with solid color

### Blur Background

```
"Blur the background"
"Apply background blur"
"Make the background blurry"
```

**What it does**: Applies Gaussian blur to background layer (intensity: 0.8)

---

## ✏️ Text Commands

### Add Text Overlay

```
"Add text saying 'Hello World'"
"Add cinematic text 'New Video Out'"
"Put text 'Subscribe' at the bottom"
```

**Options**:

- **Position**: top, center, bottom
- **Style**: default, cinematic, bold
- **Color**: white, black, or specify hex

**Examples**:

```
"Add white text 'Hello' at the top"
"Add bold text 'SALE' in the center"
"Add cinematic text 'Coming Soon' at the bottom"
```

---

## 🎨 Color & Brightness

### Adjust Brightness

```
"Make it brighter"
"Brighten the image"
"Make it darker"
"Darken the video"
```

**Effect**: Multiplies brightness by 1.3x (brighter) or 0.7x (darker)

### Adjust Saturation

```
"Make it more saturated"
"Make it more vibrant"
"Increase saturation"
```

**Effect**: Increases color saturation by 1.5x

---

## 🎬 Filter Effects

### Cinematic Filter

```
"Apply cinematic filter"
"Make it cinematic"
"Add cinematic look"
```

**What it does**: Applies film-grade color grading (intensity: 0.7)

### Apply Filter Combo

```
"Make the background red, blur it, and add text 'Hello'"
```

**What it does**: Chains multiple commands in sequence

---

## 🖼️ Object Manipulation (Coming Soon)

```
"Remove the person in the background"
"Change my shirt to blue"
"Add sunglasses to my face"
"Swap the background with a beach scene"
```

_These features require Stable Diffusion integration (future update)_

---

## 🎥 Video Commands (Coming Soon)

```
"Cut from 0:10 to 0:30"
"Add transition between clips"
"Speed up by 2x"
"Add background music"
```

_Video editing features are planned for v0.2_

---

## 🧪 Testing Commands

Try these in the Chat Panel to test the AI parser:

1. **Simple Commands**:
   - `"blur background"`
   - `"make it brighter"`
   - `"add text 'Hello'"`

2. **Complex Commands**:
   - `"make background red and add cinematic text 'New Video'"`
   - `"blur background, make it darker, and add white text at the bottom"`

3. **Multi-step Edits**:
   - `"apply cinematic filter, increase saturation, and brighten"`

---

## 📊 Command Parsing

When you send a command, the AI parser:

1. **Analyzes** your natural language input
2. **Extracts** actions, parameters, and intent
3. **Generates** a JSON plan with all steps
4. **Displays** the plan in chat
5. **Executes** each action on the canvas _(future)_

**Example Output**:

```json
{
  "actions": [
    {
      "type": "replace_background",
      "color": "red"
    },
    {
      "type": "add_text",
      "text": "Hello World",
      "position": "center",
      "style": "cinematic"
    }
  ]
}
```

---

## 🔮 Future Commands (Roadmap)

### Voice Commands (v0.3)

```
🎤 "Hey FrameForge, make the background blue"
```

### AI Generation (v0.4)

```
"Generate a YouTube thumbnail with me in a studio"
"Create a background with mountains and sunset"
"Generate a logo for my brand"
```

### Advanced Editing (v0.5)

```
"Apply LUT from folder"
"Match color grade from reference image"
"Auto-crop to 16:9"
"Export as Instagram Reel format"
```

---

## 💡 Tips for Better Commands

### ✅ DO:

- Be specific: `"blur background heavily"` vs `"blur"`
- Use quotes for text: `"add text 'Hello World'"`
- Chain commands: `"do A and B and C"`
- Specify positions: `"at the top"`, `"in the center"`

### ❌ DON'T:

- Be too vague: `"make it better"`
- Use ambiguous terms: `"fix it"`
- Forget quotes for text: `add text Hello` (won't work)

---

## 🐛 Troubleshooting

### Command Not Working?

1. **Check spelling**: `"brightne"` won't work
2. **Use simple language**: Avoid complex sentences
3. **Try synonyms**: `"brighten"` = `"make brighter"`
4. **Check API key**: Settings → API Key set?

### AI Not Responding?

1. Verify API key is saved in Settings
2. Check internet connection (for real AI)
3. Look for errors in browser console (F12)

---

## 📚 API Integration

### Using OpenAI (GPT-4o-mini)

1. Get API key: https://platform.openai.com/api-keys
2. Settings → Select "OpenAI"
3. Paste key → Save

**Cost**: ~$0.001 per command

### Using Google Gemini (Flash 1.5)

1. Get API key: https://makersuite.google.com/app/apikey
2. Settings → Select "Gemini"
3. Paste key → Save

**Cost**: Free tier available

---

## 🎓 Learning Resources

- **Video Tutorial**: [Coming Soon]
- **Command Cheatsheet**: Download from app
- **Community Examples**: Share your commands!

---

## 🤝 Contributing Commands

Have a cool command idea? Submit it:

- GitHub Issues: Tag with `feature-request`
- Discord: #command-ideas channel
- Email: commands@frameforge.app

---

## 📖 Examples Gallery

### YouTube Thumbnail

```
1. Import your photo
2. Command: "blur background heavily"
3. Command: "add bold text 'NEW VIDEO' at the top in white"
4. Command: "make it more saturated"
5. Export → Done!
```

### Instagram Story

```
1. Import video clip
2. Command: "apply cinematic filter"
3. Command: "add text 'Follow for more!' at the bottom"
4. Export as Story format
```

### Product Photo

```
1. Import product image
2. Command: "change background to white"
3. Command: "brighten the image"
4. Command: "increase saturation slightly"
5. Export for e-commerce
```

---

**💬 Need help? Ask in the Chat Panel: "What can you do?"**
