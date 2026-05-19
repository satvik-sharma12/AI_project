# InterviewAI - AI-Powered Interview Preparation Platform

![InterviewAI Logo](https://img.shields.io/badge/InterviewAI-AI%20Interview%20Prep-blue?style=for-the-badge&logo=react)
![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-AI-4285f4?style=flat-square&logo=google)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Revolutionize your interview preparation with AI-powered simulations, real-time feedback, and comprehensive performance analytics.

## 🌟 Live Demo

🚀 **[Try InterviewAI Live](https://interview-ai-demo.vercel.app)**

🎥 **[Demo Video](https://youtu.be/demo-video-link)**

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🤖 AI-Powered Interview Experience
- **Dynamic Question Generation**: Context-aware questions using Google Gemini AI
- **Real-time Feedback**: Instant AI analysis of your responses with detailed suggestions
- **Adaptive Difficulty**: Easy, Medium, and Hard levels with personalized question scaling

### 🏢 Company-Specific Preparation
- **Major Tech Companies**: Google, Amazon, Microsoft, Meta, Apple interview patterns
- **Role-Based Questions**: Software Engineer, Product Manager, Data Scientist roles
- **Industry-Specific Content**: Tailored questions for different tech sectors

### 💻 Technical Interview Features
- **Coding Challenges**: Live coding problems with AI-powered evaluation
- **Voice Mode**: Natural conversation with speech-to-text input/output
- **Real-time Timer**: 60-second response timer for authentic interview pressure

### 📊 Comprehensive Analytics
- **Performance Reports**: Detailed scoring with strengths and weaknesses analysis
- **Progress Tracking**: Historical performance data and improvement metrics
- **Study Recommendations**: Personalized learning paths and topic suggestions

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Premium visual experience with smooth animations
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Dark Theme**: Eye-friendly interface for extended practice sessions

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern JavaScript library with hooks
- **React Router** - Client-side routing for SPA navigation
- **CSS3** - Custom styling with animations and glassmorphism effects
- **Web Speech API** - Voice input/output capabilities

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - RESTful API framework
- **Google Gemini AI** - Advanced AI for question generation and feedback

### Deployment & Infrastructure
- **Vercel** - Frontend hosting and deployment
- **Render** - Backend hosting and API deployment
- **GitHub Actions** - CI/CD pipeline (optional)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Google Gemini API key
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/interview-ai.git
   cd interview-ai
   ```

2. **Install backend dependencies**
   ```bash
   cd Backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd Frontend
   npm install
   ```

4. **Set up environment variables**

   Create `.env` file in the Backend directory:
   ```env
   GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

5. **Start the development servers**

   Backend (Terminal 1):
   ```bash
   cd Backend
   npm start
   ```

   Frontend (Terminal 2):
   ```bash
   cd Frontend
   npm start
   ```

6. **Open your browser**

   Navigate to `http://localhost:3000` to start practicing!

## 📁 Project Structure

```
InterviewAI/
├── Backend/
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   │   └── interview.js
│   ├── services/
│   │   ├── ai.js
│   │   └── db.js
│   └── utils/
│       └── promptBuilder.js
├── Frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── styles.css
│       ├── components/
│       │   └── Interview.js
│       └── pages/
│           ├── Home.jsx
│           ├── Setup.jsx
│           ├── Report.jsx
│           └── About.jsx
├── vercel.json
├── render.yaml
└── README.md
```

## 📚 API Documentation

### Interview Endpoints

#### POST `/interview`
Generate next interview question based on user response.

**Request Body:**
```json
{
  "userAnswer": "string",
  "company": "Google|Amazon|Microsoft|Meta|Apple",
  "difficulty": "easy|medium|hard",
  "history": ["previous answers"],
  "role": "SWE|PM|DS"
}
```

**Response:**
```json
{
  "question": "Generated question text",
  "score": 85,
  "totalScore": 450,
  "feedback": "Detailed feedback text"
}
```

#### GET `/coding-problem`
Fetch a coding challenge for the current interview session.

#### POST `/evaluate-code`
Submit and evaluate coding solution.

#### POST `/final-report`
Generate comprehensive interview performance report.

## 🚀 Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`
4. Add environment variables in Vercel dashboard

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure settings:
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add environment variables in Render dashboard

### Environment Variables
```env
# Backend
GOOGLE_GEMINI_API_KEY=your_api_key
PORT=3000

# Frontend
REACT_APP_BACKEND_URL=https://your-backend-url.onrender.com
```

## 🎯 Usage Guide

1. **Setup Your Interview**
   - Choose target company (Google, Amazon, etc.)
   - Select difficulty level
   - Enable voice mode (optional)

2. **Practice Session**
   - Answer AI-generated questions within 60 seconds
   - Receive instant feedback and scoring
   - Progress through theoretical and coding rounds

3. **Review Performance**
   - View comprehensive final report
   - Analyze strengths and areas for improvement
   - Get personalized study recommendations

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow React best practices and hooks patterns
- Maintain consistent code style with ESLint
- Add tests for new features
- Update documentation for API changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini AI** for powering intelligent question generation
- **React Community** for the amazing frontend framework
- **Open Source Contributors** for their valuable contributions

## 📞 Contact

**Your Name**
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com
- Portfolio: [Your Portfolio](https://yourportfofile.com)

---

## 🔐 Authentication & User Management (NEW!)

This project now includes **production-ready Clerk authentication** with:

- ✅ Email/password sign-up & sign-in
- ✅ Google & GitHub OAuth
- ✅ Protected routes with automatic redirects
- ✅ User dashboard with analytics
- ✅ Interview history tracking
- ✅ User profile & preferences
- ✅ Backend API protection with JWT

### Quick Start with Authentication

See the comprehensive documentation:
- **Setup Guide**: [`CLERK_SETUP_GUIDE.md`](./CLERK_SETUP_GUIDE.md)
- **Complete README**: [`CLERK_COMPLETE_README.md`](./CLERK_COMPLETE_README.md)
- **File Inventory**: [`FILE_INVENTORY.md`](./FILE_INVENTORY.md)

### Key Features Added

**Frontend Components:**
- `SignIn.jsx` - Clerk sign-in page
- `SignUp.jsx` - Clerk sign-up page
- `Dashboard.jsx` - User dashboard with stats & charts
- `History.jsx` - Interview history with filtering
- `Profile.jsx` - User profile with settings
- `ProtectedRoute.jsx` - Route protection component

**Backend Integration:**
- `clerkAuth.js` - JWT validation middleware
- `routes/user.js` - Protected API endpoints
- Secured `/api/user/profile` and `/api/user/stats` routes

### Setup Steps

1. Get Clerk API keys from https://clerk.com
2. Create `Frontend/.env`:
   ```env
   REACT_APP_CLERK_PUBLISHABLE_KEY=pk_your_key
   REACT_APP_API_URL=http://localhost:3000
   ```
3. Create `Backend/.env`:
   ```env
   CLERK_SECRET_KEY=sk_your_key
   GENAI_API_KEY=your_key
   PORT=3000
   ```
4. Start servers and visit http://localhost:3002

---

**Built with ❤️ for interview success**

⭐ Star this repo if you found it helpful!