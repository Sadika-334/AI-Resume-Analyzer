# AI Resume Analyzer

An AI-powered Resume Analyzer that evaluates resumes, calculates ATS compatibility scores, identifies skills and weaknesses, and provides recommendations to improve job application readiness.

## Features

- User Registration and Login
- Upload PDF resumes
- Extract text from uploaded resumes
- AI-powered resume analysis using Google Gemini
- ATS score evaluation (0–100)
- Candidate information and resume summary
- Skills identification
- Strengths and weaknesses analysis
- Missing skills identification
- Education and project analysis
- ATS keyword identification
- Personalized improvement recommendations

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Java
- Spring Boot
- Maven
- REST API

### Database
- MongoDB

### AI Integration
- Google Gemini API

## Project Structure

```text
AI-Resume-Analyzer/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── uploads/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Requirements

Install the following before running the project:

- Java JDK
- Maven
- Node.js and npm
- MongoDB
- Google Gemini API key
- Visual Studio Code (recommended)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sadika-334/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

### 2. Configure MongoDB

Make sure MongoDB is installed and running locally.

The backend database configuration is:

```text
mongodb://localhost:27017/AIResumeAnalyzer
```

### 3. Configure Gemini API

Generate an API key through Google AI Studio.

Set the API key as an environment variable.

**Windows PowerShell:**

```powershell
$env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

The backend `application.properties` should contain:

```properties
gemini.api.key=${GEMINI_API_KEY}
```

Never upload your actual API key to GitHub.

### 4. Run the Backend

Open PowerShell:

```powershell
cd backend
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser (usually `http://localhost:5173`).

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | User login |
| POST | `/api/resume/upload` | Upload and analyze resume |

## How It Works

1. The user registers or logs in.
2. The user uploads a PDF resume.
3. The backend extracts text from the PDF.
4. The extracted resume content is sent to Google Gemini.
5. Gemini analyzes the resume and generates structured results.
6. The application displays the ATS score, skills, strengths, weaknesses, and recommendations.

## Security

- Keep API keys in environment variables.
- Do not commit `.env` files or credentials.
- Do not upload private resumes or personal documents to GitHub.
- Use appropriate authentication and access controls.

## Future Enhancements

- Job description matching
- Resume improvement suggestions
- Multiple resume template support
- Downloadable analysis reports
- Advanced ATS keyword matching
- Additional AI-powered career recommendations

## Author

**Shaik Sadika**

GitHub: https://github.com/Sadika-334

## License

This project is available for educational and learning purposes. Add a formal license if you intend to distribute or reuse it under specific terms.
