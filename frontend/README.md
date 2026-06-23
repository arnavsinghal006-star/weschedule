# VSchedule - Login First System

Your VSchedule website now opens with a login page first, with proper authentication and role-based access.

## 🚀 **How to Use**

### 1. **Start the Website**
```bash
# Navigate to the frontend directory
cd frontend

# Start a local server (choose one):
python -m http.server 8000
# OR
npx serve .
# OR
php -S localhost:8000
```

### 2. **Access the Website**
- Open your browser and go to: `http://localhost:8000`
- You'll see the **login page first** (not the timetable)

### 3. **Login Options**

#### **Student Login:**
- Click "Student" tab
- Enter VIT username (any 3+ characters)
- Enter password (any 6+ characters)
- Complete the CAPTCHA
- Click "Sign In"
- Redirects to student dashboard

#### **Teacher Login:**
- Click "Teacher" tab
- Enter University ID (any 3+ characters)
- Enter password (any 6+ characters)
- Complete the CAPTCHA
- Click "Sign In"
- Redirects to teacher dashboard

## 📁 **File Structure**

- **`index.html`** - Login page (opens first)
- **`student-dashboard.html`** - Student dashboard with timetable, exams, assignments
- **`teacher-dashboard.html`** - Teacher dashboard with course management
- **`homepage.html`** - Public homepage (original timetable view)
- **`assets/style.css`** - Your existing blue/white design

## 🔐 **Security Features**

- ✅ **Login required** - Can't access dashboards without login
- ✅ **Role-based access** - Students can't access teacher dashboard
- ✅ **Session management** - Login persists until logout
- ✅ **CAPTCHA protection** - Prevents automated attacks

## 🎨 **Design**

- ✅ **Matches your current design** - Same blue/white theme
- ✅ **Responsive** - Works on all devices
- ✅ **Professional appearance** - Clean, modern interface

## 🧪 **Testing**

### Test Credentials:
- **Username/ID**: Any 3+ characters (e.g., "student123")
- **Password**: Any 6+ characters (e.g., "password123")
- **CAPTCHA**: Enter the displayed code exactly

### Test Scenarios:
1. **Direct dashboard access** - Try opening `student-dashboard.html` directly
2. **Wrong role access** - Login as student, try to access teacher dashboard
3. **Logout** - Click "Sign Out" to return to login

## 🔧 **Customization**

### Change Login Validation:
Edit the `handleLogin()` function in `index.html` to connect to your backend:

```javascript
// Replace the setTimeout with actual API call:
const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, userType })
});
```

### Add More Routes:
Create new HTML files and add authentication checks at the top:

```javascript
// Add this to any protected page:
document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('vschedule_auth_token');
    if (!token) {
        window.location.href = 'index.html';
    }
});
```

## 🌐 **Browser Compatibility**
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Works with any static file server

## 📝 **Notes**
- Authentication uses localStorage (for demo purposes)
- For production, consider using secure cookies
- All styling maintains your existing blue/white theme
- The system is ready to use immediately!










