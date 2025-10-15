# 🎨 Project Name: AI Visual Editor (Codename: FrameForge)

## 🧠 Overview

**FrameForge** is a **cross-platform desktop AI-powered photo and video editor** that allows users to edit visuals using **natural language commands**.  
Instead of manually adjusting layers and filters, users can simply type (or speak) what they want — and the app intelligently interprets and applies the edits in real time.

> Example: “Make the background red, add glowing white text saying ‘New Video Out’, and add cinematic lighting.”

The app combines the intuitive editing style of **CapCut** with the chat-driven interface of **VS Code Copilot**, enabling creators to focus on creativity, not complexity.

---

## 🧩 Core Goals

- Empower creators, YouTubers, marketers, and designers to make high-quality visuals without needing complex editing tools.
- Run **fully locally**, avoiding cloud costs or privacy issues.
- Use a **Bring Your Own Key (BYOK)** model for any AI integrations.
- Support **lifetime license** purchases — one-time payment, full access.
- Deliver a sleek, minimal, and responsive UI inspired by **CapCut** + **VSCode**.

---

## 💻 Platform & Architecture

| Layer                      | Tech Stack                                                        | Description                                           |
| -------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------- |
| **Frontend / App Shell**   | **Tauri + React + TypeScript + TailwindCSS**                      | Lightweight desktop app wrapper with webview-based UI |
| **Rendering Engine**       | **PixiJS / Fabric.js / WebGL Canvas**                             | Real-time visual editing and previews                 |
| **AI Command Parser**      | **GPT-4o-mini / Gemini 1.5 Flash (BYOK)**                         | Converts user text into actionable JSON edit commands |
| **Image/Video Processing** | **FFmpeg + Sharp / Pillow / local Stable Diffusion API**          | Executes the parsed edits on image or video           |
| **Local AI (optional)**    | **ComfyUI / InvokeAI (Stable Diffusion XL)**                      | For offline or advanced image manipulation            |
| **Storage**                | Local filesystem                                                  | Projects and temp edits stored locally                |
| **Licensing**              | Local license validation + Gumroad webhook                        | Lifetime license system                               |
| **Settings**               | User-provided API key storage + preferences (theme, models, etc.) |

---

## 🎨 User Interface (UI/UX)

### 🧭 Layout Inspiration

- **CapCut**: Clean timeline view, minimal dark theme, intuitive toolbar.
- **VSCode**: Sidebar with chat interface and collapsible panels.

### 🖼️ Layout Structure

**Top Bar**

- App name, File menu (New, Save, Export), Undo/Redo buttons.
- Light/Dark mode toggle.

**Left Sidebar (VSCode-style)**

- Tabs:
  - 💬 **AI Chat** — Text input for natural language commands.
  - 🎞️ **Assets** — Imported images, videos, layers.
  - ⚙️ **Settings** — API key, model choice, license info.

**Main Canvas Area**

- Editable canvas with real-time preview.
- Layer list (right side) showing active effects and order.
- Drag & drop import for images/videos.

**Bottom Bar**

- Timeline (for video)
- Progress indicators
- Playback and export controls

---

## 🤖 Core AI Features

### 1. **Text-to-Edit**

- Users type what they want to modify:
  - “Blur the background.”
  - “Make my shirt blue.”
  - “Add cinematic text overlay.”
- AI parses this into a JSON plan of actions.

```json
{
  "actions": [
    {"type": "replace_background", "color": "blue"},
    {"type": "add_text", "text": "My New Video", "style": "cinematic", "position": "bottom_center"}
  ]
}
2. Real-Time Preview

Canvas updates instantly to reflect the changes.

AI fine-tunes the edits using generative models if needed.

3. Image/Video Generation (Optional)

Users can also prompt for generation:

“Create a YouTube thumbnail of me in a studio with red lighting.”

4. Smart Auto-Edit Suggestions

The chat sidebar suggests possible follow-up edits:

“Would you like to add text?”
“Apply a cinematic filter?”

⚙️ Functional Requirements
Feature	Description
AI Chat Interface	Accepts and interprets natural language commands.
BYOK Support	Users can input their own API key for OpenAI, Gemini, or Replicate.
Image/Video Import	Drag-and-drop file import or file picker.
Layer-Based Editing	Maintain non-destructive layer system for reversible changes.
Real-Time Canvas Rendering	Update previews instantly upon edit.
Export Options	Save final edit as PNG, JPG, or MP4.
Offline Mode	Core non-AI tools work without an internet connection.
Project Autosave	Automatically saves project progress.
License System	Validate lifetime license on startup.
🧱 Non-Functional Requirements
Category	Requirement
Performance	<150ms feedback latency for simple edits.
Scalability	Modular plugin system for new AI features.
Security	No data uploaded without user consent.
Compatibility	Windows, macOS, and Linux support.
UX	Smooth animations, polished dark theme, responsive design.
💰 Monetization Strategy
Type	Description
Lifetime License	One-time purchase (e.g., $49) for full features.
Free Tier	Basic editing tools, limited AI actions.
Affiliate	Earn via referral links (OpenAI, Replicate).
Upsells	Premium templates, LUT packs, or fonts.
```

🚀 Future Add-ons (Post-MVP)

Voice command editing (“Make it brighter” via microphone)

3D object or background generation

Template marketplace

AI co-pilot that suggests creative direction (“Try this thumbnail layout”)

Cloud sync (optional, future SaaS expansion)

🧩 MVP Summary
Must-Have for v1:

Tauri + React base app

Chat sidebar for AI commands

Canvas-based live preview

Image import & export

AI-driven text-to-edit parsing

BYOK support

Lifetime license system

🧑‍💻 Target Audience
Segment Description
YouTubers Quick, high-quality thumbnails without Photoshop.
Small Creators Instagram, TikTok, and short-form content editing.
Design Beginners Anyone intimidated by complex tools like Photoshop.
Marketers Fast ad/banner design generation.
💬 Tagline Ideas

“Edit by Command. Create by Thought.”

“CapCut meets ChatGPT — but local.”

“Your AI editor that listens.”

“Stop editing. Start describing.”

📦 Deliverables for MVP

tauri-app/ (main project)

src/ui/ (React + Tailwind UI)

src/ai/ (LLM command parser + API connectors)

src/engine/ (FFmpeg & canvas logic)

src/license/ (Gumroad + key validation)

assets/ (icons, sample images)

README.md (setup instructions)
