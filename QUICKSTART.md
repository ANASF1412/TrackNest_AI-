# 🚀 Quick Start Guide - TrackNest AI

## 5-Minute Setup

### Step 1: Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (recommended)
# Update MONGODB_URI in server/.env with your Atlas connection string
```

### Step 2: Start Backend Server
```bash
cd server
npm install  # First time only
npm start

# ✅ Backend running at http://localhost:5000
```

### Step 3: Start Frontend Application
```bash
cd ../client
npm install  # First time only
npm run dev

# ✅ Frontend running at http://localhost:5173
```

### Step 4: Login
- Open http://localhost:5173 in your browser
- Use any of the demo credentials provided
- Explore the dashboards

---

## Login Credentials (Demo)

### Student
- Email: `student@demo.com`
- Password: `student123`

### Staff
- Email: `staff@demo.com`
- Password: `staff123`

### Admin
- Email: `admin@demo.com`
- Password: `admin123`

---

## What to Test

### 1. Student Dashboard
- ✅ View academic analytics
- ✅ Add subjects with marks
- ✅ Track habits with streaks
- ✅ See AI predictions
- ✅ View career suggestions
- ✅ Check productivity score

### 2. Staff Dashboard
- ✅ View all students
- ✅ Monitor at-risk students
- ✅ Check class analytics
- ✅ Post announcements

### 3. Admin Dashboard
- ✅ System-wide analytics
- ✅ User management
- ✅ Platform statistics

### 4. General Features
- ✅ Toggle Dark/Light mode (navbar toggle)
- ✅ Logout and login with different roles
- ✅ Test form submissions
- ✅ Check API responses in Network tab

---

## Verification Checklist

- [ ] Backend server starts without errors
- [ ] Frontend application loads
- [ ] Login works with demo credentials
- [ ] Dark/Light mode toggle works
- [ ] Sidebar navigation works
- [ ] Can add/view subjects (student)
- [ ] Can view students (staff)
- [ ] Can view system stats (admin)
- [ ] No console errors
- [ ] API calls successful (Network tab)
- [ ] Logout works

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Kill process or change PORT in .env |
| Port 5173 in use | Kill process or use next available port |
| MongoDB error | Check connection string, ensure MongoDB is running |
| CORS error | Verify CORS_ORIGIN in backend .env |
| 401 Unauthorized | Check token expiration, login again |
| 404 Not Found | Verify API routes, check VITE_API_URL |

---

## Project Structure Overview

```
TrackNest/
├── server/          # Express.js backend
├── client/          # React.js frontend
└── README.md        # Full documentation
```

---

## Next Steps

1. ✅ Test all features thoroughly
2. ✅ Customize themes/branding
3. ✅ Connect to production MongoDB
4. ✅ Deploy to production server
5. ✅ Set up monitoring/logging
6. ✅ Configure email notifications

---

## Support

For issues or questions:
1. Check README.md for detailed documentation
2. Review .env configuration
3. Check browser console for errors
4. Verify MongoDB connection
5. Ensure all dependencies are installed

---

**Happy Building! 🎓🚀**
