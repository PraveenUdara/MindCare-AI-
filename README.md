# Oral Cancer Care AI - Next.js Web Application

A web-based meditation and mindfulness application for oral cancer patients and caregivers, powered by AI-driven personalized recommendations.

## 🚀 Tech Stack

**Frontend:**
- Next.js 15 (React 19)
- TypeScript
- Tailwind CSS
- Lucide Icons

**Backend:**
- FastAPI (Python)
- scikit-learn (ML recommendations)

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Create a `.env.local` file (already created):
```
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

3. **Start the backend:**
```bash
cd backend
python -m uvicorn main:app --reload
```

4. **Start the Next.js development server:**
```bash
npm run dev
```

5. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Features

- **Splash Screen** - Beautiful animated intro
- **Welcome Flow** - Gentle onboarding experience
- **Preferences Selection** - Age group, purpose, and interaction style
- **ML-Powered Recommendations** - Backend AI suggests optimal meditation settings
- **Environments** - Forest, Beach, Rain, Night Sky
- **Meditation Session** - Guided breathing with timer
- **Completion Tracking** - Session summary and motivational messages
- **Journey History** - Track completed sessions

## 📁 Project Structure

```
MeditationApp/
├── app/                    # Next.js app directory (pages)
│   ├── splash/            # Splash screen
│   ├── welcome/           # Welcome page
│   ├── home/              # Home dashboard
│   ├── preferences/       # User preference selection
│   ├── environments/      # Environment recommendations
│   ├── meditation/        # Meditation session
│   ├── completion/        # Session completion
│   └── finished-journey/  # Journey history
├── components/            # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   └── NavigationBar.tsx
├── lib/                   # Utilities and configs
│   ├── api.ts            # API client
│   ├── config.ts         # App configuration
│   └── storage.ts        # Local storage helpers
├── backend/               # FastAPI backend (unchanged)
│   ├── main.py
│   └── requirements.txt
└── public/                # Static assets

```

## 🎨 Design Theme

**Color Palette:**
- Primary Brand: `#5BB9A6` (Therapeutic Teal)
- Background: `#F7FFFD` (Calm Mint)
- Accent: `#A7E3D4` (Light Mint)
- Text: `#2D3A3A` (Deep Text)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 API Integration

The frontend connects to the FastAPI backend at `http://127.0.0.1:8000` for ML-powered meditation recommendations based on user preferences.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

Private - Oral Cancer Care AI Project
