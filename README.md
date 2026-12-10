# 🚀 RepoPulse – Developer Intelligence Platform


\<p align="center">   \<strong>Understand GitHub activity. Analyze repositories. Discover developer insights.\</strong> \</p>

\<p align="center">   \<a href="[https://repo-pulse-red.vercel.app/](https://repo-pulse-red.vercel.app/)">Live Demo\</a> •   \<a href="[https://github.com/sayantanimandal07-pixel/RepoPulse](https://github.com/sayantanimandal07-pixel/RepoPulse)">Source Code\</a> \</p>

\<p align="center">   ![React]\([https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB))   ![Vite]\([https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white))   ![Node.js]\([https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white))   ![Express]\([https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white))   ![MongoDB]\([https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white))   ![GitHub API]\([https://img.shields.io/badge/GitHub%20API-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub%20API-181717?style=for-the-badge\&logo=github\&logoColor=white)) \</p>

---

## 📌 Overview

**RepoPulse** is a full-stack Developer Intelligence Platform that transforms GitHub profile and repository data into meaningful analytics and actionable insights.

Instead of manually exploring multiple GitHub pages to understand a developer's work, RepoPulse provides a centralized dashboard to analyze developer profiles, repository performance, programming-language distribution, development activity, and repository health.

By integrating the GitHub REST API with a React frontend, Express backend, and MongoDB database, RepoPulse makes developer information easier to explore and understand.

🔗 **Live Application:** [https://repo-pulse-red.vercel.app/](https://repo-pulse-red.vercel.app/)

---

## 🎯 Problem Statement

GitHub contains valuable information about developers and their repositories, but understanding overall development activity often requires navigating through multiple pages and interpreting raw statistics.

Developers may find it difficult to quickly understand:

- How many public repositories a developer maintains.
- Which repositories receive the most stars and forks.
- Which programming languages are used most frequently.
- Which repositories have become inactive.
- What aspects of their repositories could be improved.

RepoPulse addresses this problem by bringing these insights together in one dashboard.

## 💡 Our Solution

RepoPulse fetches GitHub developer and repository information and organizes it into an analytics dashboard.

It goes beyond displaying basic profile information by calculating repository statistics, analyzing activity patterns, evaluating repository health, and generating improvement recommendations.

---

## ✨ Key Features

### 1. 🔍 GitHub Developer Profile Analysis

- Search for developers using their GitHub username.
- Retrieve profile information, avatar, followers, following, and public repository count.
- Analyze different public GitHub developer profiles.

### 2. 📊 Repository Statistics

- Total public repositories.
- Total stars across repositories.
- Total forks.
- Average stars per repository.
- Most-starred repository.


### 3. 📁 Repository Explorer

- View a developer's public repositories.
- Explore repository descriptions and programming languages.
- View individual repository stars and forks.
- Sort and search repository information.

### 4. 💻 Programming Language Analytics

- Analyze programming-language distribution.
- Understand which languages are most frequently used across repositories.
- Present language statistics visually.

### 5. 📈 Development Activity Tracking

- Analyze repository activity.
- Identify recently active and inactive repositories.
- View latest repository update information.

### 6. ❤️ Repository Health Analysis

- Generate repository health scores.
- Categorize repository health.
- Identify missing repository descriptions.
- Highlight inactive repositories.

### 7. 💡 Smart Recommendations

- Generate repository improvement suggestions.
- Identify potential maintenance issues.
- Categorize recommendations by priority.

### 8. 🔐 Authentication System

- User registration and login APIs.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.

---

## 🛠️ Technology Stack

| Technology      | Purpose                             |
| --------------- | ----------------------------------- |
| React.js        | Frontend user interface             |
| Vite            | Frontend development and build tool |
| JavaScript      | Application logic                   |
| CSS             | Styling and layout                  |
| Node.js         | Backend runtime                     |
| Express.js      | REST API development                |
| MongoDB Atlas   | Cloud database                      |
| Mongoose        | MongoDB object modelling            |
| GitHub REST API | Developer and repository data       |
| Axios           | HTTP requests                       |
| JWT             | Authentication                      |
| bcrypt.js       | Password hashing                    |
| Git & GitHub    | Version control                     |
| Vercel          | Frontend deployment                 |
| Render          | Backend deployment                  |

---

## 🏗️ Application Architecture

RepoPulse follows a client-server architecture with a separate frontend and backend.

```text
             USER
               |
               v
       React + Vite Frontend
             (Vercel)
               |
               v
        Express REST API
             (Render)
               |
       +-------+--------+
       |                |
       v                v
 GitHub REST API    MongoDB Atlas
       |                |
       v                v
 Profile & Repo     Developer Data
 Information        & Persistence
       |
       v
 Analytics Engine
       |
       +--------------------+
       |         |          |
       v         v          v
   Statistics  Activity  Health & 
                         Recommendations
       |
       v
   Dashboard
```

### How It Works

1. A user enters a GitHub username.
2. The frontend sends a request to the backend.
3. The backend retrieves the developer's public information and repositories through the GitHub API.
4. Repository data is processed to calculate statistics and analytics.
5. Activity and repository health insights are generated.
6. The frontend displays the results in an organized dashboard.

---

## 📂 Project Structure

```text
RepoPulse/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── .env
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

*Note: The structure above describes the main application organization. Some folders may differ depending on the current implementation.*

---

## ⚙️ Getting Started

Follow these instructions to run RepoPulse locally.

### Prerequisites


Make sure you have installed:

- Node.js and npm
- Git
- MongoDB Atlas account
- GitHub Personal Access Token

### 1. Clone the Repository

```bash
git clone https://github.com/sayantanimandal07-pixel/RepoPulse.git
```

### 2. Navigate to the Project

```bash
cd RepoPulse
```

### 3. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GITHUB_TOKEN=your_github_personal_access_token
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own credentials.

### 4. Start the Backend

```bash
npm start
```

The backend will run on:

```text
http://localhost:5000
```

### 5. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd RepoPulse/frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

You should now be able to explore RepoPulse locally.

---

## 🔌 API Endpoints

The backend provides REST APIs for authentication, developer management, GitHub integration, and analytics.

### GitHub Integration

Base URL: `/api/github`

| Method | Endpoint                               | Description                          |
| ------ | -------------------------------------- | ------------------------------------ |
| GET    | `/:username`                           | Fetch GitHub developer profile       |
| GET    | `/:username/repos`                     | Fetch public repositories            |
| POST   | `/:username/save`                      | Save developer information           |
| GET    | `/:username/analytics/languages`       | Analyze language distribution        |
| GET    | `/:username/analytics/repositories`    | Calculate repository statistics      |
| GET    | `/:username/analytics/activity`        | Analyze repository activity          |
| GET    | `/:username/analytics/health`          | Generate repository health insights  |
| GET    | `/:username/analytics/recommendations` | Generate improvement recommendations |

### Authentication

Base URL: `/api/auth`

| Method | Endpoint    | Description                             |
| ------ | ----------- | --------------------------------------- |
| POST   | `/register` | Register a new user                     |
| POST   | `/login`    | Authenticate a user                     |
| GET    | `/me`       | Retrieve authenticated user information |

---

## ☁️ Deployment

RepoPulse is deployed using separate frontend and backend hosting services.

| Component | Platform      | Status    |
| --------- | ------------- | --------- |
| Frontend  | Vercel        | Deployed  |
| Backend   | Render        | Deployed  |
| Database  | MongoDB Atlas | Connected |

**Live Links**

- Frontend: [https://repo-pulse-red.vercel.app/](https://repo-pulse-red.vercel.app/)
- Backend: [https://repopulse-y5is.onrender.com](https://repopulse-y5is.onrender.com)
- GitHub Repository: [https://github.com/sayantanimandal07-pixel/RepoPulse](https://github.com/sayantanimandal07-pixel/RepoPulse)

---

## 🔮 Future Roadmap

RepoPulse is an evolving project. The following improvements are planned for future development:

- [ ] Professional UI/UX redesign.
- [ ] Developer profile comparison.
- [ ] Repository comparison.
- [ ] Historical developer growth tracking.
- [ ] Advanced repository analytics.
- [ ] Improved repository health scoring.
- [ ] More personalized recommendations.
- [ ] Saved developer profiles and analysis history.
- [ ] Advanced contribution insights.
- [ ] Expanded automated testing.
- [ ] Performance and security improvements.

---

## 🔒 Security Notes

- Never commit `.env` files or expose API tokens.
- Store sensitive credentials in environment variables.
- Use secure authentication practices.
- Restrict database access appropriately in production.

---

## 👩‍💻 Author

**Sayantani Mandal**

B.Tech – Computer Science and Engineering (Data Science)

GitHub: [@sayantanimandal07-pixel](https://github.com/sayantanimandal07-pixel)

---

## ⭐ Support

If you find RepoPulse interesting, consider giving the repository a star!

Contributions, suggestions, and feedback are welcome.

\<p align="center">
&#x20; \<strong>RepoPulse – Turning GitHub Data into Developer Insights.\</strong>
\</p>
