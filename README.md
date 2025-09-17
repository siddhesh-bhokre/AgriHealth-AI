# 🌱 AgriHealth AI Assistant

AgriHealth AI Assistant is a **modern, intelligent, and user-friendly chatbot** that provides guidance on both **Smart Agriculture** 🌾 and **Healthcare** 🏥 in a single unified interface.  

The system is built using **Google AI Studio (Gemini API)** and runs locally with **Node.js + Vite + TypeScript + React** for a futuristic chatbot experience.  
It supports **multilingual text & voice conversations** (English, Hindi, Marathi) and automatically detects whether a user’s query belongs to **agriculture** or **healthcare**—no manual switching needed.

---

## ✨ Features

### 🌍 General
- Unified **Agri + Health AI Assistant** (no mode switching).
- Professional, empathetic, and futuristic design.
- Works for all age groups (students, farmers, elderly).
- Modern UI with chatbot theme.

### 🗣 Voice & Text Support
- Accepts both **voice and text input**.
- Responds with **text + synthesized voice**.
- If speech recognition fails (e.g., network error), informs user:  
  _“Voice service is facing a temporary issue, please type your message.”_

### 🌱 Agriculture Expertise
- Crop recommendations based on **soil, season, and weather**.
- Fertilizer & organic farming suggestions.
- Pest & disease management for plants.
- Irrigation and water-saving guidance.
- Sustainable & eco-friendly farming tips.

### 🏥 Healthcare Expertise
- General wellness, diet, and lifestyle advice.
- Basic symptom checks (fever, cold, headache, stress).
- First-aid and home remedies.
- Mental health & relaxation tips.
- Emergency handling → Always advise contacting nearest doctor/hospital.

### ⚡ Special Features
- **Automatic Context Detection** → Detects if query is about agriculture or healthcare.
- **Emergency Mode** → On “Emergency”, guides user to call nearest hospital/helpline.
- **Multilingual** → Default English + optional Hindi/Marathi.
- **Educational Mode** → Explains concepts simply for kids or in detail for learners.

---

## 📂 Project Structure
Agrihealth AI
│── components/ # React components (chat UI, input, messages)
│── hooks/ # Custom hooks
│── services/ # API calls and Gemini integration
│── .env.local # Gemini API key (not committed)
│── App.tsx # Main application entry
│── index.tsx # App renderer
│── index.html # HTML root template
│── vite.config.ts # Vite configuration
│── tsconfig.json # TypeScript configuration
│── package.json # Dependencies and scripts
│── README.md # Documentation