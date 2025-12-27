# DevType - Master Your Coding Speed

A typing speed application designed for programmers. Practice typing with real code snippets and improve your WPM and accuracy.

## Features

### Core Features

- **Real Code Snippets** - Practice with TypeScript, JavaScript, Python, Rust, Go, Java, and C++
- **Multiple Themes** - Dark and light themes (default, mocha, nord, ocean, forest, sunset)
- **Timed & Practice Modes** - Choose 15s, 30s, 60s, 120s, or custom duration; unlimited practice mode
- **Live WPM Counter** - Real-time speed tracking with error penalty
- **Smart WPM Calculation** - WPM = (Correct Chars - Errors) / 5 / Minutes (prevents spam)

### Progress Tracking

- **Personal Best Tracking** - Confetti celebration when you beat your record
- **Progress Charts** - Visualize your improvement over time
- **Problem Keys** - See which keys you miss most often

### Competitive Features

- **Global Leaderboard** - Compete with developers worldwide
- **Weighted Scoring** - Ranks by WPM × Accuracy (both matter!)
- **Per-Language Rankings** - Separate leaderboards for each language
- **Anti-Spam Protection** - Minimum 70% accuracy required, prevents random key mashing

### User Experience

- **Smooth Caret** - Animated cursor that glides smoothly between characters
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Keyboard Shortcuts** - Tab, Enter, Esc for efficient navigation
- **Restart Mid-Test** - Restart button to get a new snippet anytime

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB (via Mongoose)
- **Authentication**: NextAuth.js v5 (Google Provider)
- **State Management**: Zustand
- **Charts**: Recharts
- **Confetti**: canvas-confetti

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Google Cloud Console account for OAuth

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd devtype
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to http://localhost:3000

## Project Structure

```
devtype/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   ├── leaderboard/
│   │   └── scores/
│   ├── dashboard/
│   ├── leaderboard/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── components/
│   ├── Header.tsx
│   ├── TestConfig.tsx
│   ├── TypingTest.tsx
│   ├── ResultsModal.tsx
│   └── ThemeSelector.tsx
├── data/
│   └── snippets.json
├── lib/
│   ├── mongodb.ts
│   └── snippets.ts
├── models/
│   ├── User.ts
│   └── Score.ts
├── store/
│   ├── typingStore.ts
│   ├── themeStore.ts
│   └── dataCacheStore.ts
└── types/
    ├── index.ts
    └── global.d.ts
```

## How to Use

1. Select **timed** or **practice** mode
2. Choose duration (15s, 30s, 60s, 120s, or custom) for timed mode
3. Pick a programming language (TypeScript, JavaScript, Python, Rust, Go, Java, C++)
4. Click the code area and start typing
5. View results when done
6. Login to save scores to leaderboard

## Keyboard Shortcuts

- **Tab** - Restart test with new snippet
- **Esc** - Close results modal

## WPM & Accuracy

```
Net Characters = Correct Characters - Incorrect Characters
WPM = (Net Characters / 5) / Minutes
Accuracy = (Correct Keystrokes / Total Keystrokes) × 100%
Weighted Score = WPM × (Accuracy / 100)
```

**Anti-Spam**: Wrong characters reduce your WPM! This prevents random key mashing.

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm start` - Production server
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

---

**Made for developers by developers**

