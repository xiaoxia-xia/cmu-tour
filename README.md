# CMU Campus Tour Web Application

A mobile-first web application for Carnegie Mellon University campus guided tours, supporting multiple languages.

## Project Structure

```
cmu-tour/
├── public/                    # Static assets
├── src/
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Page components
│   ├── i18n/
│   │   └── translations.js    # Language translations (EN, ZH)
│   ├── data/
│   │   └── tourData.js        # Tour stops and student stories data
│   ├── hooks/                 # Custom React hooks
│   ├── styles/                # Global styles
│   └── App.jsx                # Main application component
├── package.json
└── README.md
```

## Features

### Pages

1. **Language Selection** (`LanguageSelectPage`)
   - Choose between English and Chinese (expandable to more languages)
   - CMU branded landing page with architectural illustration

2. **Onboarding Flow** (`OnboardingPage`)
   - 3-step introduction to the tour features
   - Skip option for returning users
   - Animated step indicators

3. **Tour Stop Pages** (`TourStopPage`)
   - Hero image for each location
   - Audio player with play/pause, skip controls
   - Live transcript display
   - Student stories section
   - Navigation to previous/next stops

4. **Navigation Menu** (`NavigationMenu`)
   - Slide-out menu listing all 10 tour stops
   - Current stop indicator
   - Settings access

### Tour Stops

1. Coulter Welcome Center
2. Tepper School of Business
3. Gates & Hillman Center (Computer Science)
4. Sorrells Library
5. Hamerschlag Hall (Engineering)
6. Baker Hall (Humanities & Social Sciences)
7. College of Fine Arts (CFA)
8. The Fence
9. Scotty Statue
10. Stever House (Residence Hall)

## Language Support

Currently implemented:
- English (en)
- Simplified Chinese (zh)

Adding a new language:
1. Add language object to `languages` array in translations.js
2. Add full translation object to `translations` constant

## Running the Application

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
\`\`\`

## Tech Stack

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## Design Decisions

- **Mobile-first**: Designed for smartphone usage during campus walks
- **CMU Branding**: Carnegie Red (#C41230) as primary color, serif fonts for headers
- **Accessibility**: High contrast text, clear touch targets
- **Offline-capable**: Can be extended with service workers for offline audio
