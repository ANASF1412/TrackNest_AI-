# 🎓 TrackNest AI - Production-Ready MERN Application

## AI-Powered Smart Academic & Career Intelligence System
### Aligned with Digital India & Viksit Bharat 2047 Vision

---

## 📋 Project Overview

**TrackNest AI** is a comprehensive, production-ready full-stack MERN application designed for academic institutions to track student performance, predict academic outcomes, and guide career development using AI-driven intelligence.

### Key Features:
- ✅ **Role-Based Access Control** (Student, Staff, Admin)
- ✅ **JWT Authentication** with bcrypt password hashing
- ✅ **Dark/Light Mode Toggle** with persistent theme storage
- ✅ **Comprehensive Analytics Dashboard** with real-time data
- ✅ **AI Performance Predictor** using trend analysis
- ✅ **Career Intelligence System** with skill-to-career mapping
- ✅ **At-Risk Student Detection** with automated intervention suggestions
- ✅ **Complete CRUD Operations** for all entities
- ✅ **Responsive UI/UX** with professional design
- ✅ **No Console Errors** - production-ready code

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (18.2.0) with Vite bundler
- **React Router** v6 for navigation
- **Axios** for API communication
- **Chart.js/Recharts** for data visualization
- **Context API** for state management
- **CSS-in-JS** for dynamic styling

### Backend
- **Node.js** runtime with **Express.js** (4.18.2)
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests
- **Dotenv** for environment configuration

### Database
- **MongoDB** Atlas (recommended) or Local instance
- Mongoose schemas for data modeling

---

## 📁 Project Structure

```
TrackNest/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Subject.js
│   │   ├── Habit.js
│   │   ├── Skill.js
│   │   ├── Goal.js
│   │   ├── StudySession.js
│   │   ├── Announcement.js
│   │   ├── CareerProfile.js
│   │   └── MoodLog.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── staffController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── staffRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── validationMiddleware.js
│   │   └── errorMiddleware.js
│   ├── utils/
│   │   ├── productivityCalculator.js
│   │   ├── riskAnalyzer.js
│   │   ├── careerMapper.js
│   │   └── aiPredictor.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── client/
    ├── src/
    │   ├── api/
    │   │   └── axiosInstance.js
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── ThemeContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── StudentDashboard.jsx
    │   │   ├── StaffDashboard.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── DarkModeToggle.jsx
    │   │   ├── StatCard.jsx
    │   │   ├── AnnouncementCard.jsx
    │   │   └── BarChart.jsx
    │   ├── styles/
    │   │   └── theme.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (Local or Atlas)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env`):
   ```
   MONGODB_URI=mongodb://localhost:27017/tracknest_ai
   JWT_SECRET=your_super_secret_jwt_key_change_in_production_2047
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

5. **Start the backend server:**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

   ✅ Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env`):
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   ✅ Frontend will run on `http://localhost:5173`

---

## 📝 Demo Credentials

Use these fixed credentials to login (no registration required):

### Student Account
- **Email:** `student@demo.com`
- **Password:** `student123`
- **Features:** Subject tracking, habit management, goal setting, productivity analytics, AI predictions

### Staff Account
- **Email:** `staff@demo.com`
- **Password:** `staff123`
- **Features:** Student monitoring, class analytics, at-risk detection, announcements

### Admin Account
- **Email:** `admin@demo.com`
- **Password:** `admin123`
- **Features:** System-wide analytics, user management, platform statistics

---

## 🎯 Key Features Explained

### 1. **Authentication System**
- JWT-based authentication
- bcrypt password hashing
- Role-based access control
- Token-based API authorization
- No public registration (fixed credentials)

### 2. **Student Features**
- **Academic Tracker:** Add subjects with marks and attendance
- **Habit Tracker:** Track daily habits with streak logic
- **Study Timer:** Record study sessions with focus index
- **Skill Progress:** Track skill development levels
- **Goal Management:** Set and monitor short/long-term goals
- **Mood & Stress Tracker:** Psychological wellbeing monitoring
- **Productivity Score:** AI-calculated productivity metric
- **AI Performance Predictor:** Forecast next exam scores
- **Career Suggestions:** AI-powered career path recommendations
- **Industry Readiness Score:** Measure readiness for employment

### 3. **Staff Features**
- **Student Monitoring:** View all students and their performance
- **Performance Comparison:** Compare multiple students
- **At-Risk Detection:** Identify students requiring intervention
- **Class Analytics:** Heatmaps and performance distribution
- **Intervention Suggestions:** AI-based action recommendations
- **Announcements:** Post updates to students

### 4. **Admin Features**
- **System-Wide Analytics:** Institution-level performance metrics
- **User Management:** Manage all users across the system
- **Department Comparison:** Performance across departments
- **Platform Statistics:** System usage and engagement metrics
- **Announcement Management:** Create, update, delete announcements

---

## 🤖 AI & Predictive Features

### Productivity Calculator
```
Score = (Avg Marks × 0.4) + (Habit Consistency × 0.3) +
        (Skill Progress × 0.2) + (Study Time × 0.1)
```

### At-Risk Detection Algorithm
Combines multiple factors:
- Low marks (< 40)
- Low attendance (< 60%)
- Low habit consistency (< 30%)
- Low productivity score (< 40)
- High stress levels (> 7/10)

### Career Mapper
- Skill-to-career matching with percentage
- Industry demand assessment
- Career path recommendations
- Required skills visualization
- Industry readiness calculation

### Smart Revision Engine
- Identifies weak subjects
- Suggests targeted revision strategies
- Provides focus recommendations
- Estimates study time requirements

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `GET /api/auth/demo-credentials` - Get demo credentials

### Student Routes (Protected)
- `GET/POST /api/student/subjects` - Academic tracker
- `GET/POST /api/student/habits` - Habit management
- `POST /api/student/habits/:id/complete` - Complete habit
- `GET/POST /api/student/skills` - Skill tracking
- `GET/POST /api/student/goals` - Goal management
- `GET/POST /api/student/sessions` - Study sessions
- `GET/POST /api/student/mood` - Mood logging
- `GET /api/student/dashboard` - Complete analytics

### Staff Routes (Protected)
- `GET /api/staff/students` - View all students
- `GET /api/staff/students/:id/performance` - Student performance
- `GET /api/staff/students/risk/at-risk` - At-risk students
- `GET /api/staff/analytics/class` - Class analytics

### Admin Routes (Protected)
- `GET /api/admin/users` - Manage users
- `GET /api/admin/analytics/system` - System analytics
- `GET /api/admin/statistics/platform` - Platform statistics

---

## 🎨 UI/UX Features

### Dark/Light Mode
- Toggle between themes
- Persistent storage
- Smooth transitions
- Professional color scheme

### Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop responsive layout
- Touch-friendly interface

### Dashboard Components
- Stat cards with icons
- Progress bars
- Data tables
- Chart visualizations
- Form inputs with validation

---

## 🔒 Security Features

- **JWT Authentication:** Secure token-based auth
- **Password Hashing:** bcrypt with salt rounds
- **Input Validation:** Mongoose schema validation
- **Error Handling:** Centralized error middleware
- **Role-Based Access:** Middleware-enforced authorization
- **CORS Protection:** Configured CORS headers
- **Environment Variables:** Sensitive config management

---

## 📈 Database Schema Highlights

### User Model
- Stores user credentials with hashed passwords
- Tracks last login
- Role assignment (student/staff/admin)
- Department allocation

### Subject Model
- Link to student
- Marks and attendance tracking
- Credits and course details

### Habit Model
- Streak tracking with consistency percentage
- Daily/weekly/monthly frequency
- Target day management

### Career Profile Model
- Suggested career paths with match percentages
- Industry readiness scores
- Skill-to-career mapping

---

## 🧪 Testing the Application

1. **Access the login page:** http://localhost:5173
2. **Use provided demo credentials**
3. **Test role-based features:**
   - Student: Add subjects, habits, check predictions
   - Staff: Monitor students, view at-risk list
   - Admin: Check system-wide analytics
4. **Test dark mode toggle** in navbar
5. **Verify CRUD operations** on all entities

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Backend (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify IP whitelist in MongoDB Atlas

### CORS Issues
- Verify `CORS_ORIGIN` in backend `.env`
- Check frontend `.env` has correct API URL
- Ensure credentials are included in axios

### Token Expiration
- Tokens expire after 24 hours
- User will be logged out and redirected to login
- Demo credentials can be used again

---

## 📦 Deployment

### Backend Deployment (Heroku/Railway/Render)
```bash
# Build for production
npm install --production
# Deploy with MongoDB Atlas connection string
```

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

---

## 📞 Support & Contribution

This project is ready for:
- ✅ Academic presentations
- ✅ Educational institutions
- ✅ Career development platforms
- ✅ AI/ML demonstrations
- ✅ Production deployment

---

## 📄 License

Developed for Digital India Initiative & Viksit Bharat 2047 Vision

---

## 🌟 Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| User Authentication | ✅ | JWT + bcrypt |
| Role-Based Access | ✅ | Student, Staff, Admin |
| Dark/Light Mode | ✅ | With persistence |
| Academic Tracking | ✅ | Complete CRUD |
| Habit Management | ✅ | Streak logic included |
| AI Predictions | ✅ | Score prediction & insights |
| Career Mapping | ✅ | Skill-to-career matching |
| At-Risk Detection | ✅ | Automated algorithms |
| Announcements | ✅ | Staff/Admin posting |
| Analytics Dashboard | ✅ | Real-time data visualization |
| Error Handling | ✅ | Centralized middleware |
| Form Validation | ✅ | Input validation |
| Responsive Design | ✅ | Mobile/Tablet/Desktop |
| Production Ready | ✅ | No console errors |

---

**Created with ❤️ for Academic Excellence & Future-Ready Learning**

🎓 **TrackNest AI** - Empowering Students, Guiding Careers, Building Futures 🚀
