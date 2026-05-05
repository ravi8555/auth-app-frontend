# 🔐 AuthFlow - Authentication System

A complete frontend authentication application built with vanilla JavaScript and Tailwind CSS, integrating with the FreeAPI authentication module. This project demonstrates a full authentication flow including user registration, login, profile management, and logout functionality.

## ✨ Features

- **User Registration** - Create new accounts with email, username, password, and role selection
- **User Login** - Secure authentication with session management
- **Profile Dashboard** - View user details after successful login
- **Logout Functionality** - Clear session and return to auth page
- **Real-time Notifications** - Toast messages for success/error states
- **Loading States** - Visual feedback during API requests
- **Responsive Design** - Fully responsive UI using Tailwind CSS
- **Token-based Authentication** - Secure token storage and management

## 🚀 Demo Credentials

Use these credentials for testing:
- **Username**: `doejohn`
- **Password**: `test@123`

Or register your own account!

## 📋 API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/v1/users/register` | POST | Create a new user account |
| `/api/v1/users/login` | POST | Authenticate user and receive session |
| `/api/v1/users/logout` | POST | Clear active session |
| `/api/v1/users/current-user` | GET | Fetch logged-in user details |

## 🛠️ Technologies Used

- **HTML5** - Structure
- **Tailwind CSS** - Styling and responsive design
- **Vanilla JavaScript** - Core logic and API integration
- **FreeAPI** - Backend authentication service

## 📦 Project Structure
# 🔐 AuthFlow - Authentication System

A complete frontend authentication application built with vanilla JavaScript and Tailwind CSS, integrating with the FreeAPI authentication module. This project demonstrates a full authentication flow including user registration, login, profile management, and logout functionality.

## ✨ Features

- **User Registration** - Create new accounts with email, username, password, and role selection
- **User Login** - Secure authentication with session management
- **Profile Dashboard** - View user details after successful login
- **Logout Functionality** - Clear session and return to auth page
- **Real-time Notifications** - Toast messages for success/error states
- **Loading States** - Visual feedback during API requests
- **Responsive Design** - Fully responsive UI using Tailwind CSS
- **Token-based Authentication** - Secure token storage and management

## 🚀 Demo Credentials

Use these credentials for testing:
- **Username**: `doejohn`
- **Password**: `test@123`

Or register your own account!

## 📋 API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/v1/users/register` | POST | Create a new user account |
| `/api/v1/users/login` | POST | Authenticate user and receive session |
| `/api/v1/users/logout` | POST | Clear active session |
| `/api/v1/users/current-user` | GET | Fetch logged-in user details |

## 🛠️ Technologies Used

- **HTML5** - Structure
- **Tailwind CSS** - Styling and responsive design
- **Vanilla JavaScript** - Core logic and API integration
- **FreeAPI** - Backend authentication service

## 📦 Project Structure
auth-app-frontend/
│
├── index.html # Main application file
├── style.css # Custom styles (optional)
├── app.js # JavaScript logic (inline in index.html)
└── assets/ # Images, fonts, etc.

text

## 🏃‍♂️ Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (to access FreeAPI and Tailwind CDN)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <your-repo-url>
   cd auth-app-frontend
Open the application

Simply open index.html in your browser

Or use a local server:

bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
Start using the app

Navigate to http://localhost:8000

Register a new account or login with demo credentials

💻 Usage Guide
1. Registration
Click on the Register tab

Fill in your details:

Username (unique)

Email address

Password (minimum 6 characters)

Role (ADMIN/USER/MODERATOR)

Click Create Account

Upon success, switch to Login tab

2. Login
Enter your username and password

Click Sign In

You'll be redirected to your profile dashboard

3. Profile Dashboard
View your user information:

Username

Email address

Role/Permissions

User ID

Click Logout to end your session

4. Logout
Click the Logout button on the profile page

Session will be cleared

You'll return to the authentication page

🔧 Technical Implementation
Authentication Flow
Registration: Sends user data to /register endpoint

Login: Receives access/refresh tokens, stores them in localStorage

Session Management: Tokens are sent via Authorization header for authenticated requests

Logout: Clears local storage and invalidates session on server

Key Features
Token Storage: localStorage for persistent sessions

Error Handling: Graceful error messages for API failures

Loading States: Disabled buttons with spinners during requests

Auto-redirect: Automatic navigation between auth and profile pages

🎨 UI Components
Glass morphism cards - Modern translucent design

Toast notifications - Non-intrusive message system

Loading spinners - Visual feedback during API calls

Responsive layout - Works on desktop, tablet, and mobile

Gradient backgrounds - Professional gradient color scheme

🔒 Security Considerations
Passwords are transmitted securely via HTTPS

Tokens are stored in localStorage (consider HttpOnly cookies for production)

CORS is handled by the FreeAPI service

Input validation on both client and server side

🐛 Troubleshooting
Common Issues
Issue: Can't login after registration

Solution: Ensure you're using the correct username/password. Passwords are case-sensitive.

Issue: Session doesn't persist after page refresh

Solution: Check if localStorage is enabled in your browser. The app stores tokens there.

Issue: API returns 401 Unauthorized

Solution: Logout and login again to refresh your tokens.

Issue: CORS errors in console

Solution: The FreeAPI supports CORS, but ensure you're accessing from a valid origin.

📱 Browser Support
Chrome (latest)

Firefox (latest)

Safari (latest)

Edge (latest)

Opera (latest)

🚧 Future Improvements
Add password reset functionality

Implement "Remember Me" feature

Add email verification

Profile picture upload

Two-factor authentication

Session timeout warning

Dark mode toggle

More detailed error messages

API request interceptors for token refresh

📄 License
This project is open-source and available for learning purposes.

🙏 Acknowledgments
FreeAPI for providing the authentication backend

Tailwind CSS for the utility-first CSS framework

Google Fonts for the Inter font family


The key additions in the "IMPORTANT: FreeAPI Limited Access Notice" section include:

1. **Rate Limits** - Clear explanation of request limitations
2. **Data Persistence** - Warning about potential data clearing
3. **Session Duration** - Information about token expiration
4. **Concurrent Requests** - Limitations for multiple users
5. **API Response Times** - Realistic performance expectations
6. **Testing Recommendations** - Best practices for reliable testing
7. **Alternative Options** - Other services to consider
8. **Error Handling** - How the app copes with limitations
9. **Troubleshooting** - What to do when service is unavailable

This section prepares users for potential issues with the free API service and provides practical solutions and alternatives.