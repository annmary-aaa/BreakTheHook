# 🛡️ BreakTheHook
### A Live Panic-Breaker & Counter-Script Wingman for AI-Powered Scams

**BreakTheHook** is an AI-powered digital safety companion designed to help people recognise social-engineering warning signs, respond safely to suspicious interactions, and prepare cybercrime incident reports.

Built for the **PromptWars × Quad AI Hackathon 2026** under the theme **Fraud Shield: Fighting AI-Powered Scams**.

> **Don't panic. Break the hook. Take control.**

---

## 🚨 The Problem

AI-powered scams are becoming increasingly convincing. Scammers exploit fear, urgency, impersonation, and emotional pressure to manipulate victims into making unsafe decisions.

Common examples include:
- Digital arrest threats and fake law-enforcement calls.
- AI-generated voice impersonation and family emergency scams.
- Requests for OTPs, UPI PINs, and banking credentials.
- Pressure to share screens, make immediate payments, or keep conversations secret.

Victims often struggle to think clearly or decide what to do next.

## 💡 Our Solution

BreakTheHook acts as a **digital safety companion** that helps users pause, recognise suspicious behaviour, and take safer next steps.

Instead of overwhelming users with technical information, it focuses on simple guidance, ready-to-use responses, and incident documentation.

## ✨ Key Features

### 1. 🚨 Panic Mode
A quick-response safety interface for stressful scam situations.

- Choose from common scam scenarios.
- Identify suspicious behavioural warning signs.
- Receive safe exit scripts.
- Copy responses or listen using text-to-speech.
- Access emergency reporting information.

### 2. 🧠 AI Safety Assistant
An interactive chatbot powered by Google's Gemini API.

- Ask questions about suspicious calls and messages.
- Understand common scam techniques.
- Receive practical safety recommendations.
- Get guidance on what to do after a suspected scam.

### 3. 🛰️ Hook Radar
Highlights four common social-engineering warning signs:

- **Fake Authority:** Someone impersonates police, government officials, banks, or other trusted institutions.
- **Artificial Urgency:** Pressure to act immediately without verification.
- **Isolation & Secrecy:** Instructions not to contact family, friends, or authorities.
- **Irreversible Action:** Demands for payments, OTPs, credentials, or other high-risk actions.

### 4. 📋 Incident Report Generator
Helps users prepare a structured incident report using information they provide.

- Record incident details.
- Include financial loss and available evidence.
- Generate a report using Gemini AI.
- Copy or print the generated report.
- Save the report as a PDF through the browser's print option.

### 5. 📝 Cybercrime Complaint Generator
Creates a structured complaint draft from user-provided incident information.

- Collect incident details.
- Generate a formatted complaint.
- Copy the complaint.
- Print or save it as a PDF.

### 6. 👨‍👩‍👧 Family Anchor
Provides a quick way to prepare a WhatsApp message for a trusted contact when a suspicious interaction occurs.

### 7. 🔐 Simple Login Interface
Provides a login and sign-up interface for the application demonstration.

*Note: The current login is a frontend demonstration and does not provide production authentication or persistent account storage.*

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Python Flask |
| AI Integration | Google Gemini API |
| Frontend–Backend Communication | Fetch API |
| Browser Features | Web Speech API |
| Version Control | Git & GitHub |

---

## 🏗️ Project Architecture

```text
BreakTheHook/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── .env                 # Local environment variables
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ComplaintGenerator.jsx
│   │   ├── IncidentReport.jsx
│   │   ├── Login.jsx
│   │   ├── PanicMode.jsx
│   │   └── chatbot.jsx
│   │
│   ├── data/
│   │   └── panicScenarios.jsx
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Python](https://www.python.org/)
- [Git](https://git-scm.com/)
- A Google Gemini API key.

### 1. Clone the Repository

```bash
git clone https://github.com/annmary-aaa/BreakTheHook.git
```

Navigate into the project:

```bash
cd BreakTheHook
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your own API key.

**Security:** Never upload your `.env` file or expose your API key publicly.

### 5. Start the Backend

From the `backend` directory:

```bash
python app.py
```

The Flask backend should be available at:

```text
http://https://breakthehook.onrender.com
```

### 6. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/api/analyze` | Analyse suspicious scam scenarios |
| POST | `/api/chat` | AI safety assistant conversations |
| POST | `/api/generate-report` | Generate structured incident reports |

The backend communicates with Google's Gemini API for AI-powered responses.

---

## 🇮🇳 Important Cybercrime Reporting Resources

If you suspect that you have been targeted by a cybercrime:

- **Cybercrime Helpline:** 1930
- **National Cyber Crime Reporting Portal:** https://cybercrime.gov.in/

If money has been lost, contact your bank immediately and report the incident through the appropriate official channels.

---

## ⚠️ Important Limitations

BreakTheHook is a safety-support tool, not an official fraud-detection or law-enforcement system.

- Its warning signals are indicators of suspicious behaviour, not proof of fraud.
- It cannot independently authenticate callers or definitively identify AI-generated voices.
- It does not monitor ordinary phone calls in the background.
- AI-generated reports and complaint drafts must be reviewed before submission.
- The application does not automatically submit complaints to government authorities.
- The current demonstration login is not production-grade authentication.

Never share OTPs, UPI PINs, passwords, CVVs, or complete banking credentials with the application.

---

## 🚀 Future Enhancements

- Real-time voice and audio analysis with appropriate user consent.
- Improved detection of AI-generated voice impersonation.
- Secure user authentication and incident history.
- Trusted-contact emergency workflows.
- Multilingual safety guidance.
- Mobile-friendly emergency assistance.
- Integration with verified cybercrime reporting workflows.

---

## 👨‍💻 Built For

**PromptWars × Quad AI Hackathon 2026**

**Theme:** Fraud Shield – Fighting AI-Powered Scams

**Project:** BreakTheHook

**Tagline:** Don't panic. Break the hook. Take control.

---

## 📄 License

This project is developed as a hackathon prototype. A formal open-source license can be added separately.

---

*BreakTheHook — Helping people pause, think, and take back control from digital scams.*
