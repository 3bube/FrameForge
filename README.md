# FrameForge - AI Visual Editor MVP

![FrameForge](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**FrameForge** is a cross-platform desktop AI-powered photo and video editor that allows users to edit visuals using natural language commands.

## ✨ Features

- 🤖 **AI-Powered Editing** - Edit with natural language commands
- 🎨 **CapCut-style UI** - Clean, modern interface inspired by CapCut
- 💬 **Chat Interface** - VSCode-like sidebar with AI assistant
- 🔐 **BYOK Support** - Bring Your Own Key for OpenAI/Gemini
- 🖼️ **Real-time Canvas** - Live preview of edits
- 🎬 **Timeline Editor** - Video editing timeline (coming soon)
- 📦 **Local-first** - All processing happens on your machine

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and npm
- **Rust** (for Tauri)
  - Windows: Install from [rustup.rs](https://rustup.rs/)
  - macOS/Linux: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/frameforge.git
   cd frameforge
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run in development mode**

   ```bash
   npm run tauri:dev
   ```

4. **Build for production**
   ```bash
   npm run tauri:build
   ```

## 🎯 Usage

### Basic Commands

Once the app is running:

1. **Open Settings** (⚙️ icon) and add your OpenAI or Gemini API key
2. **Open Chat** (💬 icon) to start issuing commands
3. Try example commands:
   - `"Make the background red"`
   - `"Blur the background"`
   - `"Add cinematic text saying 'Hello World'"`
   - `"Make it brighter"`

### Keyboard Shortcuts

- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo
- `Ctrl/Cmd + E` - Export

## 📁 Project Structure

```
frameforge/
├── src/
│   ├── components/       # React components
│   │   ├── TopBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatPanel.tsx
│   │   ├── SettingsPanel.tsx
│   │   ├── AssetsPanel.tsx
│   │   ├── CanvasArea.tsx
│   │   └── BottomBar.tsx
│   ├── ai/
│   │   └── parser.ts     # AI command parser
│   ├── engine/
│   │   └── ffmpegStub.ts # Video processing stub
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/            # Tauri backend (Rust)
│   ├── src/
│   │   └── main.rs
│   ├── Cargo.toml
│   └── tauri.conf.json
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🧩 Tech Stack

- **Frontend**: React 18 + TypeScript + TailwindCSS
- **Desktop Framework**: Tauri 1.6
- **Build Tool**: Vite
- **UI Libraries**: Lucide React (icons), Framer Motion (animations)
- **State Management**: Zustand + Local Storage
- **AI Integration**: OpenAI GPT-4o-mini / Google Gemini (BYOK)
- **Future Processing**: FFmpeg, Sharp, Stable Diffusion

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start Vite dev server
npm run build        # Build React app
npm run tauri:dev    # Start Tauri development mode
npm run tauri:build  # Build production app
```

### Adding New Features

1. **New Components**: Add to `src/components/`
2. **AI Commands**: Extend `src/ai/parser.ts`
3. **Backend Commands**: Add to `src-tauri/src/main.rs`

## 🐛 Known Issues

- [ ] FFmpeg integration not yet implemented
- [ ] Image processing engine placeholder only
- [ ] License validation is mock only
- [ ] File drag-and-drop needs Tauri integration

## 📝 Roadmap

### MVP (Current)

- [x] Base UI layout
- [x] Chat interface
- [x] AI parser stub
- [x] Settings panel
- [ ] File import/export
- [ ] Canvas rendering

### v0.2

- [ ] FFmpeg integration
- [ ] Real image processing
- [ ] Layer system
- [ ] Undo/redo stack

### v0.3

- [ ] Video timeline editing
- [ ] Real-time AI inference
- [ ] Template system
- [ ] Export presets

### v1.0

- [ ] Voice commands
- [ ] Stable Diffusion integration
- [ ] Cloud sync (optional)
- [ ] Plugin system

## 💰 License & Monetization

This project uses a **lifetime license** model:

- Free tier: Limited AI actions
- Paid tier ($49): Unlimited features

API keys are required (BYOK - Bring Your Own Key).

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- UI inspired by **CapCut** and **VSCode**
- Icons from **Lucide React**
- Built with **Tauri** and **React**

## 📧 Contact

- Website: [frameforge.app](https://frameforge.app)
- Email: hello@frameforge.app
- Twitter: [@frameforge](https://twitter.com/frameforge)

---

**Made with ❤️ by the FrameForge team**
