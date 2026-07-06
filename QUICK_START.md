# Smart Campus Management System - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager
- Modern web browser

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Step 3: Login with Demo Credentials

**Option A - Quick Demo Login:**
Click one of the demo credential buttons on login page:

- **Student**: Arjun Sharma
- **Faculty**: Dr. Priya Verma  
- **Admin**: Admin User

**Option B - Manual Login:**
1. Select a role (Student/Faculty/Admin)
2. Enter any name
3. Enter any email
4. Enter any password
5. Click Login

### Step 4: Explore Modules

Use the sidebar to navigate:
- 📊 Dashboard
- 👥 Student Management
- ✅ Attendance Tracking
- 📅 Timetable
- 📝 Assignments
- 💳 Fee Management
- 🎯 Placement Portal
- 🤖 AI Study Assistant
- 🎉 Events

---

## 🎮 Demo Features to Try

### Attendance Module (With QR Code)
1. Navigate to "Attendance Tracking"
2. Click "Show QR Code"
3. Select different subjects
4. Download the QR code
5. View subject-wise attendance reports

### AI Study Assistant
1. Go to "AI Study Assistant"
2. Click on a quick prompt or type a question
3. Receive AI-powered explanations
4. Select different subjects
5. Build your learning path

### Student Management (Admin Only)
1. Go to "Student Management"
2. Click "Add Student"
3. Fill in student details
4. Search for students
5. Edit or delete records

### Assignment Portal
1. Navigate to "Assignment Submission"
2. View pending assignments
3. Check submission deadlines
4. View grades for submitted work
5. Track progress

### Event Registration
1. Go to "Event Management"
2. Filter by category (Academic, Cultural, Sports, Workshop)
3. Click "Register Now" to attend events
4. View event timeline
5. Save favorite events

---

## 🏗️ Project Structure

```
src/
├── pages/
│   ├── Login.tsx                 # Authentication
│   ├── Dashboard.tsx              # Main dashboard
│   ├── StudentManagement.tsx      # Student CRUD
│   ├── AttendanceTracking.tsx     # Attendance + QR codes ⭐
│   ├── TimetableManagement.tsx    # Schedule
│   ├── AssignmentSubmission.tsx   # Assignments
│   ├── FeeManagement.tsx          # Fees & payments
│   ├── PlacementPortal.tsx        # Jobs & placements
│   ├── AIStudyAssistant.tsx       # AI chatbot ⭐
│   └── EventManagement.tsx        # Campus events
├── components/
│   └── Sidebar.tsx                # Navigation
├── App.tsx                        # Main app component
└── main.tsx                       # Entry point
```

---

## 🎨 Styling & Design

### Color Scheme
- **Primary**: Indigo (#4f46e5)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)
- **Info**: Blue (#3b82f6)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 📦 Key Dependencies

```json
{
  "react": "19.2.6",
  "typescript": "5.9.3",
  "tailwindcss": "4.1.17",
  "recharts": "latest",
  "lucide-react": "latest",
  "qrcode.react": "latest"
}
```

---

## 🔧 Available Commands

```bash
# Development
npm run dev          # Start dev server on port 5173

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Additional
npm install          # Install dependencies
npm update           # Update dependencies
```

---

## 📱 Mobile Navigation

On mobile devices:
1. Click the **hamburger menu icon** (☰) to open sidebar
2. Click **X button** to close sidebar
3. All features are touch-optimized
4. Swipe gestures work on compatible devices

---

## 🔐 User Roles & Permissions

### Student Role Access
```
✅ Dashboard - View personal stats
✅ Attendance - Track attendance
✅ Timetable - View class schedule
✅ Assignments - Submit work
✅ Fees - Check payment status
✅ Placement - Browse jobs
✅ AI Assistant - Study help
✅ Events - Register for events
❌ Student Management - Not accessible
```

### Faculty Role Access
```
✅ Dashboard - View all stats
✅ Student Management - Manage students
✅ Attendance - View all records
✅ Timetable - Create schedules
✅ Assignments - Grade submissions
✅ Placement - Monitor placements
✅ Events - Create & manage
✅ AI Assistant - Use chatbot
```

### Admin Role Access
```
✅ All modules fully accessible
✅ All features enabled
✅ User management
✅ System settings
✅ Analytics & reports
```

---

## 🎯 Common Tasks

### How to Add a Student (Admin/Faculty)
1. Navigate to "Student Management"
2. Click "Add Student" button
3. Fill in: Name, Email, Phone, Roll, Department, CGPA
4. Click "Add Student"
5. Student appears in list

### How to Track Attendance
1. Go to "Attendance Tracking"
2. View attendance by subject
3. Check attendance percentage
4. See present/absent/late counts
5. Download attendance report

### How to Submit Assignment
1. Navigate to "Assignment Submission"
2. Find your assignment
3. Click "Submit Assignment"
4. Select and upload file
5. Submission saved with timestamp

### How to Pay Fees
1. Go to "Fee Management"
2. View pending fees
3. Click payment button
4. Select payment method
5. Complete transaction

### How to Register for Job
1. Go to "Placement Portal"
2. Browse available positions
3. Click "Apply Now"
4. Confirm application
5. Track application status

---

## 🐛 Troubleshooting

### Issue: Page not loading
- **Solution**: Clear browser cache and refresh (Ctrl+Shift+R)

### Issue: Charts not displaying
- **Solution**: Check browser compatibility (use latest Chrome, Firefox, Safari)

### Issue: QR code not showing
- **Solution**: Allow pop-ups if on mobile, refresh page

### Issue: Search not working
- **Solution**: Check search term, ensure data exists

### Issue: Sidebar stuck
- **Solution**: Click X button or refresh page

---

## 💡 Tips & Tricks

1. **Keyboard Shortcuts**
   - `Ctrl+Home` - Go to Dashboard
   - `Ctrl+L` - Logout
   - `Enter` - Submit forms

2. **Data Filters**
   - Use search boxes to find records quickly
   - Use dropdown filters for categories
   - Click column headers to sort

3. **Charts & Reports**
   - Hover over charts for detailed values
   - Charts are responsive, try resizing window
   - Download data when available

4. **Mobile Tips**
   - Use hamburger menu for navigation
   - Swipe to scroll horizontally on tables
   - Tap cards for more details
   - Use back button to return

---

## 🌐 Browser Support

| Browser | Status |
|---------|--------|
| Chrome (latest) | ✅ Full support |
| Firefox (latest) | ✅ Full support |
| Safari (latest) | ✅ Full support |
| Edge (latest) | ✅ Full support |
| IE 11 | ❌ Not supported |

---

## 📚 Learning Resources

### Understanding Each Module

**Dashboard**: Analytics and KPIs
- View real-time statistics
- Track performance trends
- Monitor attendance patterns
- Receive alerts

**Student Management**: CRUD Operations
- Add/Edit/Delete records
- Search and filter
- View statistics
- Export data

**Attendance**: Tracking with QR
- Generate QR codes
- Track attendance
- View reports
- Get alerts

**Timetable**: Schedule Management
- View weekly schedule
- See class details
- Track locations
- Manage slots

**Assignments**: Submission Portal
- Submit assignments
- Track deadlines
- View grades
- Get feedback

**Fees**: Payment Management
- Track fees
- Make payments
- View history
- Get receipts

**Placement**: Career Portal
- Browse jobs
- Apply to positions
- Save favorites
- Get tips

**AI Assistant**: Study Support
- Chat with AI
- Get explanations
- Prepare for exams
- Learn new concepts

**Events**: Campus Activities
- Register for events
- View timeline
- Get notifications
- Share events

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates optimized files in `dist/` folder.

### Deploy to Popular Platforms

**Netlify**: 
```bash
npm run build
# Drag 'dist' folder to Netlify
```

**Vercel**:
```bash
vercel
```

**GitHub Pages**:
```bash
npm run build
# Push 'dist' to gh-pages branch
```

---

## 📞 Getting Help

- Check documentation in files
- Review code comments
- Test with demo credentials
- Try all demo features
- Check browser console for errors

---

## ✨ Key Features Summary

| Feature | Status | Location |
|---------|--------|----------|
| Dashboard | ✅ Complete | Main page |
| Student Mgmt | ✅ Complete | Menu item |
| Attendance + QR | ✅ Complete | Menu item |
| Timetable | ✅ Complete | Menu item |
| Assignments | ✅ Complete | Menu item |
| Fees | ✅ Complete | Menu item |
| Placement | ✅ Complete | Menu item |
| AI Assistant | ✅ Complete | Menu item |
| Events | ✅ Complete | Menu item |

---

## 📊 System Requirements

**Minimum**:
- RAM: 2GB
- Storage: 100MB
- Internet: 1Mbps

**Recommended**:
- RAM: 4GB+
- Storage: 500MB
- Internet: 5Mbps+
- Modern CPU (2018+)

---

## 🎓 Educational Value

This project demonstrates:
- React best practices
- TypeScript usage
- Component architecture
- State management
- Data visualization
- Responsive design
- Real-world application structure

Perfect for learning full-stack web development!

---

## 🏆 Quick Reference Card

```
LOGIN:    Use demo credentials or any details
NAVIGATE: Click sidebar items (mobile: tap ☰)
SEARCH:   Use search boxes in each module
FILTER:   Click filter buttons/dropdowns
EXPORT:   Click download buttons
PRINT:    Use browser print (Ctrl+P)
MOBILE:   Tap hamburger ☰ for menu
HELP:     Refer to documentation
```

---

**Happy Exploring! 🎉**

**For detailed documentation, see:**
- PROJECT_OVERVIEW.md
- FEATURES_GUIDE.md
- IMPLEMENTATION_SUMMARY.md

---

**Version**: 2.0
**Last Updated**: January 2024
**Status**: ✅ Production Ready
