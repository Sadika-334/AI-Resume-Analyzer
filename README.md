# AI Resume Analyzer 🚀

An AI-powered web application that analyzes resumes, evaluates ATS compatibility, identifies skills, and provides personalized recommendations to help students and job seekers improve their resumes.

## 🌐 Live Demo

**[Open AI Resume Analyzer](https://ai-resume-analyzer-ivory-mu.vercel.app/)**

## ✨ Features

- **User Authentication:** Register and log in to the application.
- **PDF Resume Upload:** Upload resumes in PDF format.
- **AI-Powered Analysis:** Analyze resumes using Google Gemini AI.
- **ATS Score:** Evaluate resume compatibility with Applicant Tracking Systems.
- **Skills Identification:** Identify technical and professional skills.
- **Strengths and Weaknesses:** Discover resume strengths and areas for improvement.
- **Missing Skills:** Identify skills that could improve your career opportunities.
- **Improvement Recommendations:** Receive AI-generated suggestions.
- **Resume History:** Keep track of recent resume analyses.

## 🛠️ Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Java, Spring Boot |
| Database | MongoDB Atlas |
| AI Integration | Google Gemini API |
| Build Tool | Maven |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

1. The user registers or logs into the application.
2. The user uploads a PDF resume.
3. The React frontend sends the PDF to the Spring Boot backend.
4. The backend extracts the resume text.
5. Google Gemini AI analyzes the extracted information.
6. The backend returns the analysis results.
7. The frontend displays the ATS score, skills, strengths, weaknesses, and recommendations.

## 📂 Project Structure

```text
AI-Resume-Analyzer/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- Java Development Kit (JDK)
- Maven
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Sadika-334/AI-Resume-Analyzer.git
```

```bash
cd AI-Resume-Analyzer
```

### 2. Start the Backend

```bash
cd backend
```

Configure these environment variables before starting the backend:

```text
GEMINI_API_KEY=your_gemini_api_key
SPRING_DATA_MONGODB_URI=your_mongodb_connection_string
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL displayed in your terminal.

## 🔐 Security

- API keys and database credentials should be stored in environment variables.
- Never commit `.env` files or private credentials to GitHub.
- Use secure authentication and database access configurations.

## 🎯 Project Objective

The main objective of this project is to simplify resume evaluation through Artificial Intelligence. It helps students and job seekers understand their resume quality, identify skill gaps, improve ATS compatibility, and prepare more effectively for job opportunities.

## 👩‍💻 Developer

**Shaik Sadika**

B.Tech – Computer Science and Engineering

GitHub: [Sadika-334](https://github.com/Sadika-334)

## 📄 License

This project is developed for educational and academic purposes.
