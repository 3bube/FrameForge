# 🚀 FrameForge Setup Guide

Complete guide to get FrameForge up and running on your machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### 1. Node.js and npm

- **Version**: Node.js v18 or higher
- **Download**: https://nodejs.org/
- **Verify Installation**:
  ```powershell
  node --version  # Should be v18+
  npm --version   # Should be v9+
  ```

### 2. Rust (for Tauri)

Tauri requires Rust to build the desktop application.

**Windows Installation**:

```powershell
# Download and run rustup-init.exe from:
# https://rustup.rs/

# Or use winget:
winget install Rustlang.Rustup

# Verify installation:
rustc --version
cargo --version
```

**macOS/Linux Installation**:

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

### 3. Additional Windows Requirements

```powershell
# Install WebView2 (usually pre-installed on Windows 11)
# Download from: https://developer.microsoft.com/en-us/microsoft-edge/webview2/

# Install Visual Studio C++ Build Tools
# Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/
```

---

## 🛠️ Installation Steps

### Step 1: Install Dependencies

```powershell
# Navigate to project directory
cd c:\Users\HP\Desktop\FrameForge

# Install all npm packages
npm install
```

This will install:

- React, React DOM
- Tauri API bindings
- TailwindCSS
- Lucide React (icons)
- Framer Motion (animations)
- TypeScript and type definitions
- Vite and build tools

### Step 2: Verify Setup

```powershell
# Check if all packages are installed
npm list --depth=0

# Expected output should include:
# - react@18.2.0
# - @tauri-apps/api@1.5.3
# - tailwindcss@3.4.1
# - lucide-react@0.344.0
# - typescript@5.4.2
```

---

## 🎮 Running the Application

### Development Mode

Start the app in development mode with hot-reload:

```powershell
npm run tauri:dev
```

This will:

1. Start Vite dev server on `http://localhost:1420`
2. Compile Rust backend
3. Launch desktop window with live reload

**First run may take 5-10 minutes** as Rust dependencies are compiled.

### Alternative: Run Frontend Only

To test UI without Tauri:

```powershell
npm run dev
```

Then open browser at `http://localhost:1420`

---

## 🏗️ Building for Production

### Create Production Build

```powershell
npm run tauri:build
```

This creates platform-specific installers in:

- `src-tauri/target/release/` - Executable
- `src-tauri/target/release/bundle/` - Installer packages

**Windows Output**:

- `.msi` installer
- `.exe` portable

**macOS Output**:

- `.dmg` installer
- `.app` bundle

**Linux Output**:

- `.deb` (Debian/Ubuntu)
- `.appimage` (Universal)

---

## ⚙️ Configuration

### 1. API Keys (Required for AI Features)

1. Launch the app
2. Click **Settings** (⚙️) in sidebar
3. Select your AI provider:
   - **OpenAI**: Get key from https://platform.openai.com/api-keys
   - **Gemini**: Get key from https://makersuite.google.com/app/apikey
4. Paste your API key
5. Click **Save Settings**

API keys are stored **locally** in browser localStorage.

### 2. Project Settings

Edit `src-tauri/tauri.conf.json` to customize:

```json
{
  "package": {
    "productName": "FrameForge",
    "version": "0.1.0"
  },
  "tauri": {
    "windows": [
      {
        "title": "FrameForge - AI Visual Editor",
        "width": 1400,
        "height": 900
      }
    ]
  }
}
```

---

## 🧪 Testing the App

### Basic Workflow

1. **Launch App**: `npm run tauri:dev`

2. **Open Chat Panel**: Click 💬 icon in sidebar

3. **Test AI Commands**:

   ```
   "Make the background red"
   "Add text saying 'Hello World'"
   "Blur the background"
   "Make it brighter"
   ```

4. **Check Settings**:
   - Click ⚙️ icon
   - Verify API key saves correctly
   - Test license validation (mock)

5. **Explore Assets**:
   - Click 🎞️ icon
   - See empty state placeholder

---

## 🐛 Troubleshooting

### Issue: Rust compilation fails

**Solution**:

```powershell
# Update Rust
rustup update

# Clean build cache
cd src-tauri
cargo clean

# Retry build
cd ..
npm run tauri:dev
```

### Issue: Node modules error

**Solution**:

```powershell
# Remove node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Issue: Port 1420 already in use

**Solution**:

```powershell
# Kill process using port 1420
netstat -ano | findstr :1420
taskkill /PID <PID> /F

# Or change port in vite.config.ts
```

### Issue: CSS not loading

**Solution**:

```powershell
# Rebuild Tailwind
npx tailwindcss -i ./src/styles/globals.css -o ./dist/output.css --watch
```

### Issue: TypeScript errors

**Solution**:
The project is configured with strict TypeScript. All type errors shown are expected during development and won't prevent the app from running. To fix:

```powershell
# Install missing type definitions
npm install --save-dev @types/react @types/react-dom
```

---

## 📁 Project Structure Reference

```
FrameForge/
├── src/                      # Frontend source
│   ├── components/           # React UI components
│   ├── ai/                   # AI parsing logic
│   ├── engine/               # Processing engines
│   ├── hooks/                # React hooks
│   ├── styles/               # CSS and Tailwind
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
│
├── src-tauri/                # Tauri backend
│   ├── src/
│   │   └── main.rs           # Rust entry point
│   ├── Cargo.toml            # Rust dependencies
│   └── tauri.conf.json       # Tauri configuration
│
├── public/                   # Static assets
├── dist/                     # Build output (generated)
│
├── package.json              # Node dependencies
├── vite.config.ts            # Vite bundler config
├── tailwind.config.js        # Tailwind CSS config
├── tsconfig.json             # TypeScript config
└── README.md                 # Documentation
```

---

## 🚀 Next Steps

After successful setup:

1. ✅ **Explore the UI** - Familiarize yourself with all panels
2. ✅ **Test AI Chat** - Try different editing commands
3. ✅ **Configure Settings** - Add your API key
4. ✅ **Read Requirements** - Review `REQUIREMENTS.MD` for full feature list
5. ✅ **Start Contributing** - See `README.md` for contribution guide

---

## 📚 Additional Resources

- **Tauri Docs**: https://tauri.app/
- **React Docs**: https://react.dev/
- **TailwindCSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/

---

## 💡 Tips for Development

1. **Hot Reload**: Save any file to see changes instantly
2. **DevTools**: Right-click → Inspect Element for debugging
3. **Console Logs**: Check browser console for errors
4. **Rust Logs**: Check terminal for backend logs

---

## 🎯 Performance Tips

- First build is slow (~5-10 min) - subsequent builds are fast
- Use `npm run dev` for UI-only testing (faster)
- Keep Node.js and Rust updated for best performance

---

Need help? Open an issue on GitHub or contact hello@frameforge.app

**Happy coding! 🎨✨**
