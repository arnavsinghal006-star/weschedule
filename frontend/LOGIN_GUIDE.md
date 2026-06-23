# VSchedule Modern Login System Guide

## Overview
The VSchedule login system now features a modern, responsive design with clear role separation. Users can choose between **Student** and **Teacher** roles, and the system automatically redirects them to their appropriate dashboards.

## New Features

### 🎨 Modern UI with TailwindCSS
- Clean, responsive design
- Role selection with icons
- Smooth transitions and hover effects
- Professional color scheme

### 🔐 Enhanced Authentication
- Email-based login system
- Role-specific validation
- Session management with localStorage
- Automatic redirect for authenticated users

## How to Use the Login System

### 1. Access the Application
Open `index.html` in your browser - this is now the main login page.

### 2. Role Selection
You'll see two prominent buttons:
- **"Login as Student"** - For student access
- **"Login as Teacher"** - For teacher access

### 3. Demo Credentials

#### Student Login
Use any of these credentials to log in as a student:
- **Email:** `student1@vit.ac.in` | **Password:** `password123`
- **Email:** `student2@vit.ac.in` | **Password:** `password123`
- **Email:** `john.doe@vit.ac.in` | **Password:** `password123`

#### Teacher Login
Use any of these credentials to log in as a teacher:
- **Email:** `teacher1@university.edu` | **Password:** `password123`
- **Email:** `teacher2@university.edu` | **Password:** `password123`
- **Email:** `prof.smith@university.edu` | **Password:** `password123`

### 4. Login Process

1. **Choose Role**: Click either "Login as Student" or "Login as Teacher"
2. **Enter Credentials**: 
   - For Students: Enter VIT email address
   - For Teachers: Enter University email address
   - Enter password
3. **Submit**: Click the "Login" button
4. **Authentication**: System validates and redirects accordingly

### 5. Authentication Flow

- **Valid Student Credentials** → Redirects to `student-dashboard.html`
- **Valid Teacher Credentials** → Redirects to `teacher-dashboard.html`
- **Invalid Credentials** → Shows error message
- **Already Logged In** → Automatically redirects to appropriate dashboard

## Security Features

### 🔒 Role-Based Access Control
- Students can only access student dashboard
- Teachers can only access teacher dashboard
- Automatic redirect for unauthorized access attempts

### 🛡️ Session Management
- Uses localStorage for authentication tokens
- Stores user type, username, and login time
- Automatic session validation on page load

### 🚫 Protection Features
- Form validation for required fields
- Clear error messages for invalid credentials
- Secure credential checking

## Testing Scenarios

### Test Student Login:
1. Open `index.html`
2. Click "Login as Student"
3. Enter: `student1@vit.ac.in` / `password123`
4. Click "Login"
5. Should redirect to student dashboard

### Test Teacher Login:
1. Open `index.html`
2. Click "Login as Teacher"
3. Enter: `teacher1@university.edu` / `password123`
4. Click "Login"
5. Should redirect to teacher dashboard

### Test Invalid Credentials:
1. Enter any invalid email/password combination
2. Should show error message
3. Form should remain on login page

### Test Role Protection:
1. Log in as student
2. Try to access teacher dashboard URL directly
3. Should redirect back to login page

### Test Session Persistence:
1. Log in successfully
2. Refresh the page
3. Should automatically redirect to dashboard

## User Experience Features

### 🎯 Intuitive Design
- Clear role selection with icons
- Contextual form labels and placeholders
- Demo credentials displayed for easy testing
- "Forgot Password" link (placeholder)

### 🔄 Navigation
- "Back to Role Selection" button
- Automatic redirect for authenticated users
- Clean logout functionality

### 📱 Responsive Design
- Works on desktop, tablet, and mobile
- TailwindCSS for consistent styling
- Modern gradient backgrounds

## Technical Implementation

### Authentication Storage
```javascript
localStorage.setItem('vschedule_auth_token', token);
localStorage.setItem('vschedule_username', email);
localStorage.setItem('vschedule_usertype', userType);
localStorage.setItem('vschedule_lastlogin', timestamp);
```

### Form Validation
- Real-time field validation
- Required field checking
- Email format validation
- Credential verification against predefined accounts

### Error Handling
- Clear error messages
- Loading states during authentication
- Graceful handling of invalid credentials

## Files Structure

- `index.html` - **Main login page** with role selection and authentication
- `login.html` - Legacy login page (still functional)
- `student-dashboard.html` - Student dashboard with authentication checks
- `teacher-dashboard.html` - Teacher dashboard with authentication checks
- `LOGIN_GUIDE.md` - This documentation

## Quick Start

1. **Open** `index.html` in your browser
2. **Choose** your role (Student or Teacher)
3. **Enter** demo credentials from the info box
4. **Login** and access your dashboard

The login system is now fully functional with a modern, user-friendly interface that properly handles both user types!
